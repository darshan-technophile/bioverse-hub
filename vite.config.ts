import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import {transform as transformCss} from 'lightningcss';
import path from 'path';
import postcss, {type AtRule, type Declaration} from 'postcss';
import {defineConfig, type Plugin} from 'vite';

/**
 * Smartboard compatibility pass.
 *
 * School smartboards often run an old Chromium/WebView behind a filtering
 * proxy. Tailwind v4 emits cascade layers (@layer), oklch() colours and
 * color-mix(); a browser without @layer support drops every utility rule,
 * which renders the page colourless with overlapping elements. A proxy can
 * also block the separate stylesheet request while letting the JS through.
 *
 * So the production CSS is downlevelled (oklch -> hex, @layer unwrapped in
 * source order, color-mix given rgba fallbacks, @property defaults inlined,
 * dvh/svh given vh fallbacks) and inlined into index.html. There is then no
 * stylesheet request to block and nothing a ~Chrome 80 browser can't parse.
 */
function hexToRgba(hex: string, alpha: number): string | null {
  const m = hex.trim().match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/i);
  if (!m) return null;
  let h = m[1];
  if (h.length === 3) h = h.split('').map((c) => c + c).join('');
  const r = parseInt(h.slice(0, 2), 16);
  const g = parseInt(h.slice(2, 4), 16);
  const b = parseInt(h.slice(4, 6), 16);
  return `rgba(${r},${g},${b},${alpha})`;
}

function smartboardCompatCss(css: string): string {
  // Downlevel oklch/lab colours and modern syntax for old Chromium.
  const downlevelled = transformCss({
    filename: 'index.css',
    code: Buffer.from(css),
    minify: true,
    targets: {chrome: 80 << 16},
  }).code.toString();

  const root = postcss.parse(downlevelled);

  // Colour tokens (hex after downlevelling) for color-mix fallbacks.
  const tokens = new Map<string, string>();
  root.walkRules(':root', (rule) => {
    rule.walkDecls((decl) => {
      if (decl.prop.startsWith('--color-') && decl.value.trim().startsWith('#') && !tokens.has(decl.prop)) {
        tokens.set(decl.prop, decl.value.trim());
      }
    });
  });

  // @property is ignored by old browsers; collect Tailwind's defaults and
  // re-emit them as a universal rule placed before every utility.
  const propertyDefaults: string[] = [];
  const propertyRules: AtRule[] = [];
  root.walkAtRules('property', (at) => { propertyRules.push(at); });
  for (const at of propertyRules) {
    let initial: string | null = null;
    at.walkDecls('initial-value', (decl) => {
      initial = decl.value;
    });
    if (initial !== null) propertyDefaults.push(`${at.params.trim()}:${initial}`);
    at.remove();
  }

  // Unwrap cascade layers, preserving source order (base, components,
  // utilities), so later rules still win the way layers intended.
  const layerRules: AtRule[] = [];
  root.walkAtRules('layer', (at) => { layerRules.push(at); });
  for (const at of layerRules) {
    if (at.nodes && at.nodes.length > 0) at.replaceWith(...at.nodes);
    else at.remove();
  }

  // @supports lab() blocks only restate the hex tokens in lab(); drop them
  // (unwrapping would poison the custom properties on old browsers).
  // @supports color-mix() blocks hold the real translucent colours: unwrap
  // them so the rgba fallback added below applies on old browsers while
  // modern browsers still use the color-mix declaration after it.
  const supportsRules: AtRule[] = [];
  root.walkAtRules('supports', (at) => {
    if (/color:\s*(lab|color-mix)/.test(at.params)) supportsRules.push(at);
  });
  for (const at of supportsRules) {
    if (/color:\s*lab/.test(at.params) || !at.nodes) at.remove();
    else at.replaceWith(...at.nodes);
  }

  const declarations: Declaration[] = [];
  root.walkDecls((decl) => { declarations.push(decl); });
  for (const decl of declarations) {
    const fallbacks: Declaration[] = [];
    const cloneWith = (prop: string, value: string) => {
      const clone = decl.clone();
      clone.prop = prop;
      clone.value = value;
      fallbacks.push(clone);
    };

    if (decl.value.includes('color-mix(')) {
      const varMix = decl.value.match(
        /color-mix\(in oklab, var\((--[\w-]+)\) ([\d.]+)%, transparent\)/,
      );
      const token = varMix ? tokens.get(varMix[1]) : undefined;
      if (varMix && token) {
        const rgba = hexToRgba(token, Number(varMix[2]) / 100);
        if (rgba) cloneWith(decl.prop, decl.value.replace(varMix[0], rgba));
      } else if (/color-mix\(in oklab, currentcolor [\d.]+%, transparent\)/i.test(decl.value)) {
        cloneWith(decl.prop, decl.prop === 'color' ? 'inherit' : 'transparent');
      } else {
        console.warn(`[smartboard-compat] no fallback for: ${decl.prop}: ${decl.value}`);
      }
    }
    if (/\d[ds]vh\b/.test(decl.value)) {
      cloneWith(decl.prop, decl.value.replace(/(\d)[ds]vh\b/g, '$1vh'));
    }
    if (decl.prop === 'inset') {
      const parts = decl.value.trim().split(/\s+/);
      const [top, right = top, bottom = top, left = right] = parts;
      cloneWith('top', top);
      cloneWith('right', right);
      cloneWith('bottom', bottom);
      cloneWith('left', left);
    }
    if ((decl.prop === 'overflow-x' || decl.prop === 'overflow-y') && decl.value === 'clip') {
      cloneWith(decl.prop, 'hidden');
    }
    fallbacks.forEach((fallback) => decl.before(fallback));
  }

  if (propertyDefaults.length > 0) {
    const defaults = postcss.rule({selector: '*,::before,::after'});
    for (const entry of propertyDefaults) {
      const idx = entry.indexOf(':');
      defaults.append(postcss.decl({prop: entry.slice(0, idx), value: entry.slice(idx + 1)}));
    }
    // After the :root token rule, before base/utilities.
    root.insertAfter(root.first!, defaults);
  }

  return root.toString();
}

function smartboardCompatPlugin(): Plugin {
  return {
    name: 'smartboard-compat-css',
    apply: 'build',
    enforce: 'post',
    transformIndexHtml: {
      order: 'post',
      handler(html, ctx) {
        if (!ctx.bundle) return html;
        const cssAsset = Object.values(ctx.bundle).find(
          (item) => item.type === 'asset' && item.fileName.endsWith('.css'),
        );
        if (!cssAsset || cssAsset.type !== 'asset') return html;
        const css =
          typeof cssAsset.source === 'string'
            ? cssAsset.source
            : Buffer.from(cssAsset.source).toString('utf8');
        const compat = smartboardCompatCss(css);
        return html.replace(
          /<link[^>]+rel="stylesheet"[^>]*>/,
          () => `<style data-smartboard-compat>${compat}</style>`,
        );
      },
    },
    generateBundle(_options, bundle) {
      // CSS now lives inline in index.html; don't emit the separate file.
      for (const fileName of Object.keys(bundle)) {
        if (fileName.endsWith('.css')) delete bundle[fileName];
      }
    },
  };
}

export default defineConfig(() => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      smartboardCompatPlugin(),
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds. Do not remove.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
        },
      },
    ],
    build: {
      // Old smartboard WebViews: transpile JS syntax down, same for CSS.
      target: 'es2018',
      cssTarget: 'chrome80',
    },
    // Pre-bundle pre-installed React hook libraries at boot so lazy discovery
    // with HMR disabled cannot split React across mismatched .vite/deps hashes.
    optimizeDeps: {
      include: ['react', 'react-dom', 'react-dom/client', 'lucide-react'],
    },
    resolve: {
      dedupe: ['react', 'react-dom'],
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
