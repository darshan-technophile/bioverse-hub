import { BuiltBioModel } from './modelUtils';
import { modelKit } from './buildHelpers';

// ============================================================
// NCERT Class 10 Science, biology chapters. Figure references
// are to the rationalised NCERT textbook diagrams.
// ============================================================

// Ch.7 How do Organisms Reproduce, Fig. 7.11
export function buildFemaleRepro10(): BuiltBioModel {
  const k = modelKit();
  // Uterus: inverted pear, wide fundus tapering to the cervix
  k.ball('uterus', 0xc85a53, [0, 0.55, 0], [1.05, 1.25, 0.72]);
  k.ball('uterus', 0xe07a5f, [0, 0.5, 0.42], [0.62, 0.85, 0.34]); // inner lining inset
  k.anchor('uterus', [0, 0.75, 0.85]);
  // Cervix: narrow neck
  k.cyl('cervix', 0xa84a44, [0, -0.85, 0], 0.34, 0.4, 0.62);
  k.anchor('cervix', [0.45, -0.85, 0.55]);
  // Vagina: passage below
  k.cyl('vagina', 0xd98a7a, [0, -1.85, 0], 0.42, 0.5, 1.5);
  k.anchor('vagina', [0, -2.0, 0.65]);
  for (const s of [-1, 1]) {
    // Oviduct / Fallopian tube curving out from the fundus
    k.tube('oviduct', 0xe9a08a, [
      [s * 0.75, 1.45, 0],
      [s * 1.7, 1.85, 0.05],
      [s * 2.55, 1.55, 0.1],
      [s * 2.85, 0.95, 0.15]
    ], 0.17);
    // Funnel end near the ovary
    k.cone('oviduct', 0xe9a08a, [s * 2.9, 0.72, 0.15], 0.34, 0.5, [Math.PI, 0, s * 0.3]);
    // Ovary: almond with maturing egg dots
    k.ball('ovary', 0xe9c46a, [s * 2.95, 0.05, 0.1], [0.52, 0.72, 0.45], [0, 0, s * 0.25]);
    k.ball('ovary', 0xf4e3b2, [s * 2.82, 0.28, 0.48], [0.16, 0.16, 0.12]);
    k.ball('ovary', 0xf4e3b2, [s * 3.08, -0.18, 0.46], [0.13, 0.13, 0.1]);
  }
  k.anchor('oviduct', [-2.1, 1.95, 0.55]);
  k.anchor('ovary', [3.0, 0.1, 0.75]);
  return k.ctx.finish();
}

// Ch.7 How do Organisms Reproduce, Fig. 7.10
export function buildMaleRepro10(): BuiltBioModel {
  const k = modelKit();
  // Urinary bladder (landmark in the NCERT figure)
  k.ball('bladder', 0xe9c46a, [-0.55, 1.55, -0.1], [0.95, 0.85, 0.7]);
  k.anchor('bladder', [-0.7, 1.85, 0.75]);
  // Seminal vesicle behind the bladder
  k.ball('seminal-vesicle', 0x6ba38a, [0.85, 1.75, -0.25], [0.55, 0.38, 0.4], [0, 0, -0.5]);
  k.ball('seminal-vesicle', 0x84b09a, [1.15, 1.45, -0.2], [0.42, 0.32, 0.34], [0, 0, -0.9]);
  k.anchor('seminal-vesicle', [1.35, 1.8, 0.45]);
  // Prostate gland below the bladder
  k.ball('prostate', 0x8d7bb8, [-0.35, 0.55, 0.05], [0.62, 0.45, 0.5]);
  k.anchor('prostate', [-1.05, 0.5, 0.7]);
  // Vas deferens looping from testis up over the bladder
  k.tube('vas-deferens', 0x5a8fbd, [
    [-1.9, -1.15, 0.15],
    [-2.15, 0.1, 0.1],
    [-1.7, 1.35, 0],
    [-0.7, 1.95, -0.15],
    [0.35, 1.55, -0.2],
    [0.15, 0.85, -0.1]
  ], 0.13);
  k.anchor('vas-deferens', [-2.25, 0.45, 0.6]);
  // Scrotum sac + testis inside
  k.ball('scrotum', 0xd98a7a, [-1.95, -1.85, -0.05], [0.85, 1.0, 0.65]);
  k.ball('testis', 0xe07a5f, [-1.9, -1.7, 0.35], [0.55, 0.78, 0.42], [0, 0, 0.15]);
  k.anchor('scrotum', [-2.75, -2.25, 0.6]);
  k.anchor('testis', [-1.85, -1.55, 0.95]);
  // Penis with urethra running through it (common passage)
  k.cyl('penis', 0xe0a184, [1.15, -0.75, 0.25], 0.34, 0.4, 2.3, [0.5, 0, -0.95]);
  k.ball('penis', 0xc85a53, [2.05, -1.55, 0.72], [0.42, 0.42, 0.4]);
  k.tube('urethra', 0x46749e, [
    [-0.45, 0.95, 0.35],
    [-0.1, 0.35, 0.55],
    [0.75, -0.45, 0.75],
    [1.65, -1.2, 0.9],
    [2.1, -1.6, 0.95]
  ], 0.1);
  k.anchor('penis', [1.75, -0.95, 0.95]);
  k.anchor('urethra', [0.55, -0.15, 1.0]);
  return k.ctx.finish();
}

// Ch.6 Control and Coordination, Fig. 6.2
export function buildReflexArc(): BuiltBioModel {
  const k = modelKit();
  // Hand / skin with receptor endings, near a flame
  k.ball('receptor', 0xe0a184, [-2.7, -1.5, 0.1], [0.85, 0.55, 0.5], [0, 0, 0.4]);
  for (const [x, y] of [[-3.15, -1.15], [-2.85, -0.98], [-2.5, -1.05]] as const) {
    k.ball('receptor', 0xd96b52, [x, y, 0.55], [0.13, 0.13, 0.1]);
  }
  k.cone('receptor', 0xe9c46a, [-3.35, -2.35, 0.1], 0.34, 0.95, [0, 0, 0.25]); // flame
  k.anchor('receptor', [-2.8, -0.95, 0.85]);
  // Arm muscle (effector)
  k.ball('effector', 0xc85a53, [-1.55, -0.55, 0], [1.0, 0.5, 0.55], [0, 0, 0.55]);
  k.ball('effector', 0xe07a5f, [-1.35, -0.4, 0.4], [0.7, 0.34, 0.3], [0, 0, 0.55]);
  k.anchor('effector', [-1.5, -0.15, 0.85]);
  // Spinal cord segment with grey-matter butterfly
  k.cyl('spinal-cord', 0xf2e8d5, [2.15, 0.1, -0.15], 0.95, 0.95, 3.6);
  k.ball('spinal-cord', 0xd4a373, [2.15, 0.1, 0.62], [0.55, 1.35, 0.3]);
  k.anchor('spinal-cord', [2.95, 1.35, 0.7]);
  // Relay neuron inside the cord
  k.ball('relay-neuron', 0x8d7bb8, [2.0, 0.25, 0.95], [0.3, 0.3, 0.24]);
  k.tube('relay-neuron', 0x8d7bb8, [[1.75, 0.45, 0.9], [2.0, 0.3, 0.95], [2.3, 0.05, 0.9]], 0.07);
  k.anchor('relay-neuron', [2.05, 0.35, 1.35]);
  // Sensory neuron: receptor to cord (dorsal root ganglion bump)
  k.tube('sensory-neuron', 0x5a8fbd, [
    [-2.55, -1.05, 0.45],
    [-1.2, -0.15, 0.55],
    [0.3, 0.55, 0.6],
    [1.35, 0.75, 0.55],
    [1.85, 0.5, 0.7]
  ], 0.11);
  k.ball('sensory-neuron', 0x46749e, [1.15, 0.85, 0.6], [0.3, 0.24, 0.22]);
  k.anchor('sensory-neuron', [-0.4, 0.75, 1.0]);
  // Motor neuron: cord back to muscle
  k.tube('motor-neuron', 0xe9a13b, [
    [1.95, -0.15, 0.75],
    [0.9, -0.75, 0.7],
    [-0.35, -0.95, 0.6],
    [-1.25, -0.75, 0.5]
  ], 0.11);
  k.anchor('motor-neuron', [0.35, -1.15, 1.05]);
  // Message to brain: cord continues up to a small brain
  k.ball('brain-message', 0xd98a7a, [2.15, 2.75, -0.1], [0.95, 0.7, 0.75]);
  k.tube('brain-message', 0xd98a7a, [[2.15, 1.85, 0.35], [2.15, 2.25, 0.45]], 0.16);
  k.anchor('brain-message', [2.2, 2.85, 0.85]);
  // Travelling impulse pulse along the arc
  const pulse = k.deco(0xffe9a8, [-2.55, -1.05, 0.75], [0.17, 0.17, 0.17]);
  const path: Array<[number, number, number]> = [
    [-2.55, -1.05, 0.75], [-1.2, 0.05, 0.85], [0.3, 0.75, 0.9], [1.7, 0.65, 0.95],
    [2.0, 0.25, 1.05], [1.2, -0.6, 0.95], [-0.2, -0.85, 0.9], [-1.35, -0.6, 0.8]
  ];
  const update = (t: number) => {
    const seg = (t * 0.55) % 1;
    const f = seg * (path.length - 1);
    const i = Math.min(path.length - 2, Math.floor(f));
    const u = f - i;
    pulse.position.set(
      path[i][0] + (path[i + 1][0] - path[i][0]) * u,
      path[i][1] + (path[i + 1][1] - path[i][1]) * u,
      path[i][2] + (path[i + 1][2] - path[i][2]) * u
    );
  };
  return k.ctx.finish(update);
}

// Ch.5 Life Processes, Fig. 5.13
export function buildExcretorySystem(): BuiltBioModel {
  const k = modelKit();
  // Aorta (red, left of midline) and vena cava (blue)
  k.cyl('aorta', 0xd96b52, [-0.32, 0.75, -0.1], 0.24, 0.24, 3.4);
  k.anchor('aorta', [-0.4, 2.35, 0.55]);
  k.cyl('vena-cava', 0x46749e, [0.38, 0.75, -0.1], 0.26, 0.26, 3.4);
  k.anchor('vena-cava', [0.5, 2.35, 0.55]);
  for (const s of [-1, 1]) {
    // Kidney bean with a pale pelvis notch facing the midline
    k.ball('kidney', 0xa84a44, [s * 1.85, 1.15, 0], [0.78, 1.15, 0.55], [0, 0, s * -0.12]);
    k.ball('kidney', 0xc85a53, [s * 1.95, 1.3, 0.38], [0.55, 0.85, 0.3], [0, 0, s * -0.12]);
    k.ball('kidney', 0xf2e8d5, [s * 1.18, 1.1, 0.3], [0.26, 0.42, 0.26]);
    // Renal artery in, renal vein out
    k.rod('renal-vessels', 0xd96b52, [s * 0.35, 1.45, 0.15], [s * 1.25, 1.35, 0.2], 0.11);
    k.rod('renal-vessels', 0x5a8fbd, [s * 0.45, 1.05, 0.15], [s * 1.25, 0.95, 0.2], 0.12);
    // Ureter down to the bladder
    k.tube('ureter', 0xe9c46a, [
      [s * 1.25, 0.75, 0.25],
      [s * 1.05, -0.35, 0.3],
      [s * 0.72, -1.35, 0.3],
      [s * 0.45, -1.85, 0.25]
    ], 0.11);
  }
  k.anchor('kidney', [-2.05, 1.45, 0.85]);
  k.anchor('renal-vessels', [1.0, 1.55, 0.7]);
  k.anchor('ureter', [-1.15, -0.55, 0.75]);
  // Urinary bladder + urethra
  k.ball('bladder', 0xe9a08a, [0, -2.15, 0.1], [0.95, 0.8, 0.68]);
  k.anchor('bladder', [0, -2.05, 0.95]);
  k.cyl('urethra', 0xd98a7a, [0, -3.15, 0.1], 0.2, 0.24, 0.85);
  k.anchor('urethra', [0.35, -3.15, 0.6]);
  return k.ctx.finish();
}

// Ch.5 Life Processes, Figs. 5.1 (leaf section) + 5.3 (stomatal pore)
export function buildLeafSection(): BuiltBioModel {
  const k = modelKit();
  const W = 5.6;
  const D = 1.7;
  // Upper epidermis
  k.box('upper-epidermis', 0xa9c8a4, [0, 1.62, 0], [W, 0.34, D]);
  k.anchor('upper-epidermis', [-1.9, 1.75, 1.05]);
  // Mesophyll packed with chloroplasts
  k.box('mesophyll', 0x4e8a5a, [0, 0.72, 0], [W, 1.45, D]);
  for (let i = 0; i < 26; i++) {
    const x = -2.55 + (i % 9) * 0.62 + ((i * 37) % 10) / 40;
    const y = 0.25 + Math.floor(i / 9) * 0.45;
    k.ball('mesophyll', 0x2d6a4f, [x, y, 0.88], [0.2, 0.11, 0.07], [0, 0, (i % 5) * 0.5]);
  }
  k.anchor('mesophyll', [1.85, 1.05, 1.1]);
  // Air spaces between mesophyll cells
  k.box('air-spaces', 0xdcead8, [0, -0.32, 0], [W, 0.62, D]);
  for (const x of [-2.2, -1.1, 0.15, 1.35, 2.4]) {
    k.ball('air-spaces', 0xf4f8f0, [x, -0.32, 0.8], [0.42, 0.24, 0.16]);
  }
  k.anchor('air-spaces', [-2.15, -0.3, 1.1]);
  // Vascular bundle: xylem above, phloem below, running into the leaf
  k.cyl('vascular-bundle', 0x5a8fbd, [0.55, 0.5, 0.72], 0.21, 0.21, 2.7, [0, 0, Math.PI / 2]);
  k.cyl('vascular-bundle', 0xe9a13b, [0.55, 0.14, 0.72], 0.17, 0.17, 2.7, [0, 0, Math.PI / 2]);
  k.anchor('vascular-bundle', [1.6, 0.35, 1.45]);
  // Lower epidermis
  k.box('lower-epidermis', 0xa9c8a4, [0, -0.82, 0], [W, 0.34, D]);
  k.anchor('lower-epidermis', [2.15, -0.8, 1.05]);
  // Guard cells + stomatal pore, enlarged at the front-left
  k.ball('guard-cells', 0x2d6a4f, [-1.95, -1.55, 0.55], [0.42, 0.85, 0.4], [0, 0, 0.35]);
  k.ball('guard-cells', 0x2d6a4f, [-0.95, -1.55, 0.55], [0.42, 0.85, 0.4], [0, 0, -0.35]);
  for (const [x, y] of [[-2.05, -1.3], [-1.9, -1.8], [-0.85, -1.35], [-1.0, -1.85]] as const) {
    k.ball('guard-cells', 0x74b06a, [x, y, 0.92], [0.13, 0.09, 0.06]);
  }
  k.ball('stomatal-pore', 0x10281e, [-1.45, -1.55, 0.62], [0.2, 0.62, 0.3]);
  k.anchor('guard-cells', [-2.35, -1.5, 1.15]);
  k.anchor('stomatal-pore', [-1.45, -1.5, 1.2]);
  // Water vapour escaping through the pore
  const vapour = [0, 1, 2].map((i) => k.deco(0xcfe4f2, [-1.45, -2.3 - i * 0.35, 0.62], [0.13, 0.13, 0.13]));
  const update = (t: number) => {
    vapour.forEach((v, i) => {
      const u = (t * 0.35 + i / 3) % 1;
      v.position.y = -2.15 - u * 1.1;
      const s = 0.1 + u * 0.14;
      v.scale.set(s, s, s);
    });
  };
  return k.ctx.finish(update);
}

// Ch.13 Our Environment, Figs. 13.2 + 13.4
export function buildTrophicPyramid(): BuiltBioModel {
  const k = modelKit();
  // Sunlight
  k.ball('sunlight', 0xf2c94c, [-2.9, 2.55, 0.2], [0.55, 0.55, 0.55]);
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    k.rod('sunlight', 0xe9a13b,
      [-2.9 + Math.cos(a) * 0.68, 2.55 + Math.sin(a) * 0.68, 0.2],
      [-2.9 + Math.cos(a) * 0.95, 2.55 + Math.sin(a) * 0.95, 0.2], 0.045);
  }
  k.anchor('sunlight', [-2.9, 2.6, 0.95]);
  // Four trophic tiers, widest at the base
  const tiers: Array<[string, number, number, number]> = [
    ['producers', 0x4e8a5a, 5.4, -1.95],
    ['primary-consumers', 0xe9c46a, 4.1, -0.95],
    ['secondary-consumers', 0xe07a5f, 2.9, 0.05],
    ['tertiary-consumers', 0xa84a44, 1.75, 1.05]
  ];
  for (const [part, color, w, y] of tiers) {
    k.box(part, color, [0.35, y, 0], [w, 0.92, 1.9]);
    k.anchor(part, [0.35, y, 1.15]);
  }
  // Producer leaves + a herbivore silhouette dot row on tier 2
  for (const x of [-1.9, -0.9, 0.3, 1.5, 2.4]) {
    k.ball('producers', 0x2d6a4f, [x, -1.32, 0.75], [0.3, 0.16, 0.14], [0, 0, 0.6]);
  }
  // Decomposers at the base: fungi / microbes breaking down dead matter
  for (const [x, z] of [[-2.75, 0.7], [-2.3, 1.05], [2.95, 0.8]] as const) {
    k.cyl('decomposers', 0xf2e8d5, [x, -2.62, z], 0.09, 0.12, 0.42);
    k.ball('decomposers', 0x8d7bb8, [x, -2.36, z], [0.3, 0.16, 0.3]);
  }
  k.box('decomposers', 0x6b543a, [0.35, -2.72, 0.55], [5.9, 0.28, 1.5]);
  k.anchor('decomposers', [-2.55, -2.35, 1.35]);
  return k.ctx.finish();
}
