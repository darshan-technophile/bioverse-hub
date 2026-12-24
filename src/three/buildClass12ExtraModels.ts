import * as THREE from 'three';
import type { BuiltBioModel } from './modelUtils';
import { modelKit, type V3 } from './buildHelpers';

/**
 * Extra Class 12 NCERT diagram models, built with the shared modelKit.
 * Each model roughly fits a 6 x 6 x 3 box centred at the origin, front
 * facing +z. Every labelled part has registered meshes plus an anchor
 * slightly in front (z ~ 0.6-1.0) so its label chip sits on the part.
 */

// Shared material-option presets (kept as variables so they pass cleanly
// through the kit's loosely-typed `opts` parameter).
const GLASS = { transparent: true, opacity: 0.35, depthWrite: false, side: THREE.DoubleSide };
const LIQUID = { transparent: true, opacity: 0.55, depthWrite: false };
const JACKET = { transparent: true, opacity: 0.48, depthWrite: false, side: THREE.DoubleSide };
const BUBBLE = { transparent: true, opacity: 0.85, depthWrite: false };
const SAC = { transparent: true, opacity: 0.45, depthWrite: false, side: THREE.DoubleSide };

// ============================================================
// 1. FEMALE REPRODUCTIVE SYSTEM (NCERT Fig 2.3b)
//    Pear-shaped uterus with visible endometrium, cervix and
//    vagina below, oviducts (isthmus -> ampulla -> infundibulum
//    with fimbriae) curving out to almond-shaped ovaries.
// ============================================================
export function buildFemaleRepro12(): BuiltBioModel {
  const k = modelKit();

  const OVARY = 0xe9c46a;
  const INFUNDIBULUM = 0xe07a5f;
  const AMPULLA = 0xd4a373;
  const ISTHMUS = 0xb56576;
  const UTERUS = 0xc85a53;
  const CERVIX = 0x8e4a5b;
  const VAGINA = 0xde8fa3;

  // --- Uterus: inverted pear (wide fundus, tapering body) ---
  k.ball('uterus', UTERUS, [0, 1.6, 0], [1.0, 0.75, 0.62]); // fundus
  k.ball('uterus', UTERUS, [0, 1.1, 0], [0.92, 1.05, 0.6]); // body / myometrium
  k.ball('uterus', UTERUS, [0, 0.12, 0], [0.56, 0.68, 0.5]); // lower narrowing
  // Endometrium shown as a front inset, with the triangular cavity inside it
  k.ball('uterus', 0xf2c4ce, [0, 1.07, 0.4], [0.56, 0.86, 0.3]);
  const cavity = k.cone('uterus', 0xa63d40, [0, 1.12, 0.58], 0.34, 0.95, [0, 0, Math.PI]);
  cavity.scale.set(1, 1, 0.38);
  const wallRing = k.torus('uterus', 0xa84a44, [0, 1.07, 0.5], 0.62, 0.07);
  wallRing.scale.set(1, 1.38, 1);
  // Cervical canal continuing down from the cavity
  k.tube('uterus', 0xa63d40, [[0, 0.68, 0.55], [0, 0.25, 0.45], [0, -0.35, 0.35]], 0.07);
  k.anchor('uterus', [-0.58, 1.72, 0.8]);

  // --- Cervix: short neck with a ring and external os ---
  const cervixBody = k.cyl('cervix', CERVIX, [0, -0.6, 0], 0.35, 0.31, 0.58);
  cervixBody.scale.set(1, 1, 0.8);
  const cervixRing = k.torus('cervix', 0x7c3e4f, [0, -0.86, 0], 0.33, 0.09, [Math.PI / 2, 0, 0]);
  cervixRing.scale.set(1, 0.8, 1);
  k.ball('cervix', 0x5e2b3a, [0, -0.86, 0.3], [0.1, 0.1, 0.08]);
  k.anchor('cervix', [0, -0.62, 0.72]);

  // --- Vagina: flattened tube with rugae rings, flaring at the opening ---
  const vaginaBody = k.cyl('vagina', VAGINA, [0, -1.6, 0], 0.36, 0.38, 1.3);
  vaginaBody.scale.set(1, 1, 0.72);
  const vaginaFlare = k.cyl('vagina', 0xd17f96, [0, -2.22, 0], 0.37, 0.46, 0.45);
  vaginaFlare.scale.set(1, 1, 0.72);
  [-1.28, -1.62, -1.96].forEach((y) => {
    const ruga = k.torus('vagina', 0xc9738c, [0, y, 0], 0.37, 0.045, [Math.PI / 2, 0, 0]);
    ruga.scale.set(1, 0.72, 1);
  });
  k.anchor('vagina', [0, -1.95, 0.72]);

  // --- Oviducts + ovaries, mirrored on both sides ---
  ([-1, 1] as const).forEach((s) => {
    // Isthmus: narrow segment leaving the uterus
    k.tube('isthmus', ISTHMUS, [
      [s * 0.78, 1.66, 0],
      [s * 1.24, 1.9, 0.05],
      [s * 1.6, 1.97, 0.05],
    ], 0.11);
    // Ampulla: wider middle segment curving down (site of fertilisation)
    k.tube('ampulla', AMPULLA, [
      [s * 1.56, 1.97, 0.05],
      [s * 1.96, 1.9, 0.08],
      [s * 2.2, 1.6, 0.08],
      [s * 2.28, 1.3, 0.08],
    ], 0.175);
    // Infundibulum: funnel opening over the ovary, fringed with fimbriae
    k.tube('infundibulum', INFUNDIBULUM, [
      [s * 2.26, 1.42, 0.09],
      [s * 2.32, 1.3, 0.1],
    ], 0.13);
    k.cone('infundibulum', INFUNDIBULUM, [s * 2.34, 1.16, 0.1], 0.35, 0.52, [0, 0, s * -0.18]);
    for (let i = 0; i < 7; i++) {
      const a = (i / 7) * Math.PI * 2;
      const cx = s * 2.4;
      k.rod(
        'infundibulum',
        0xe8927c,
        [cx + Math.cos(a) * 0.3, 0.94, 0.1 + Math.sin(a) * 0.3],
        [cx + Math.cos(a) * 0.5, 0.6, 0.1 + Math.sin(a) * 0.5],
        0.045
      );
    }
    // Ovary: almond with follicles showing on the front surface
    k.ball('ovary', OVARY, [s * 2.42, 0.38, 0], [0.42, 0.58, 0.34], [0, 0, s * -0.32]);
    k.ball('ovary', 0xf6e3b4, [s * 2.3, 0.68, 0.3], [0.17, 0.17, 0.12]); // mature Graafian follicle
    const follicles: V3[] = [
      [s * 2.58, 0.42, 0.3],
      [s * 2.34, 0.16, 0.32],
      [s * 2.6, 0.02, 0.26],
      [s * 2.22, 0.44, 0.3],
    ];
    follicles.forEach((p) => k.ball('ovary', 0xc85a53, p, [0.095, 0.095, 0.07]));
    // Ovarian ligament tying the ovary back to the uterus
    k.tube('ovary', 0xd9b45c, [
      [s * 2.14, 0.24, -0.16],
      [s * 1.5, 0.02, -0.22],
      [s * 0.74, 0.34, -0.16],
    ], 0.05);
  });

  k.anchor('ovary', [2.42, 0.38, 0.78]);
  k.anchor('infundibulum', [-2.36, 1.14, 0.82]);
  k.anchor('ampulla', [2.08, 1.82, 0.78]);
  k.anchor('isthmus', [-1.28, 1.92, 0.72]);

  return k.ctx.finish();
}

// ============================================================
// 2. MALE REPRODUCTIVE SYSTEM (NCERT Fig 2.1b)
//    Side-ish schematic: bladder landmark, prostate below it,
//    seminal vesicles behind, vas deferens looping up and over,
//    penis with the urethra line, scrotum holding the testis
//    with the epididymis crescent along its back.
// ============================================================
export function buildMaleRepro12(): BuiltBioModel {
  const k = modelKit();

  const TESTIS = 0xe8b4a0;
  const EPIDIDYMIS = 0x8e6ba8;
  const VAS = 0x5a8fbd;
  const SEMINAL = 0xe9c46a;
  const PROSTATE = 0xc97b5a;
  const BULBO = 0x6ba38a;
  const PENIS = 0xd4a373;
  const SCROTUM = 0xb07a5b;

  // --- Bladder landmark (decoration only, not a labelled part) ---
  k.deco(0xa8c3cf, [-0.55, 1.62, -0.32], [0.88, 0.95, 0.62]);
  k.deco(0x9db8c6, [-0.52, 0.82, -0.12], [0.36, 0.42, 0.36]);

  // --- Seminal vesicles: lobed sacs behind the bladder ---
  const vesicleLobes: Array<[number, number, number]> = [
    [0, 0, 0.2],
    [0.3, 0.2, -0.5],
    [-0.27, 0.24, 0.55],
    [0.16, -0.27, 0.35],
    [-0.2, -0.22, -0.3],
  ];
  vesicleLobes.forEach(([dx, dy, rz]) => {
    k.ball('seminal-vesicles', SEMINAL, [0.8 + dx, 1.3 + dy, -0.36], [0.31, 0.2, 0.2], [0, 0, rz]);
    k.ball('seminal-vesicles', 0xdbb354, [-1.66 + dx * 0.8, 1.3 + dy * 0.8, -0.44], [0.25, 0.16, 0.16], [0, 0, -rz]);
  });
  // Duct of the vesicle joining towards the prostate (ejaculatory duct)
  k.tube('seminal-vesicles', 0xd9ae4e, [
    [0.56, 1.06, -0.3],
    [0.04, 0.86, -0.26],
    [-0.3, 0.72, -0.2],
  ], 0.055);
  k.anchor('seminal-vesicles', [0.82, 1.32, 0.68]);

  // --- Prostate: chestnut gland below the bladder ---
  k.ball('prostate', PROSTATE, [-0.5, 0.42, 0.08], [0.55, 0.45, 0.47]);
  k.ball('prostate', 0xb96a4c, [-0.5, 0.3, 0.42], [0.4, 0.3, 0.2]);
  k.anchor('prostate', [-0.5, 0.44, 0.88]);

  // --- Bulbourethral (Cowper's) glands: pea-sized pair below prostate ---
  k.ball('bulbourethral', BULBO, [0.1, 0.0, 0.4], [0.18, 0.18, 0.16]);
  k.ball('bulbourethral', BULBO, [-1.1, 0.0, 0.4], [0.18, 0.18, 0.16]);
  k.rod('bulbourethral', 0x5c8f76, [0.02, 0.1, 0.44], [-0.18, 0.3, 0.46], 0.04);
  k.rod('bulbourethral', 0x5c8f76, [-1.02, 0.1, 0.44], [-0.72, 0.28, 0.46], 0.04);
  k.anchor('bulbourethral', [0.12, 0.0, 0.78]);

  // --- Penis with the urethra running through it ---
  k.tube('penis-urethra', PENIS, [
    [-0.18, 0.38, 0.12],
    [0.55, 0.14, 0.26],
    [1.45, -0.28, 0.4],
    [2.2, -0.72, 0.48],
  ], 0.34);
  k.ball('penis-urethra', 0xc85a53, [2.44, -0.86, 0.5], [0.45, 0.37, 0.37], [0, 0, -0.55]); // glans
  // Urethra: pale line on the front, from bladder neck through prostate
  k.tube('penis-urethra', 0xf2e3c6, [
    [-0.52, 0.98, 0.34],
    [-0.5, 0.46, 0.48],
    [-0.2, 0.34, 0.48],
    [0.55, 0.12, 0.58],
    [1.45, -0.3, 0.72],
    [2.3, -0.78, 0.8],
  ], 0.065);
  k.anchor('penis-urethra', [1.5, -0.34, 0.95]);

  // --- Scrotum: translucent sac so the testis shows through ---
  const sacMesh = k.ball('scrotum', SCROTUM, [-1.55, -1.72, -0.02], [0.8, 0.98, 0.58], [0, 0, 0], SAC);
  sacMesh.renderOrder = 4;
  k.tube('scrotum', 0x96644a, [
    [-1.55, -0.92, 0.46],
    [-1.55, -1.74, 0.56],
    [-1.55, -2.48, 0.42],
  ], 0.035); // raphe seam
  k.anchor('scrotum', [-2.24, -2.32, 0.72]);

  // --- Testis: ellipsoid with coiled seminiferous tubules on the front ---
  k.ball('testis', TESTIS, [-1.55, -1.72, 0.14], [0.47, 0.66, 0.4], [0, 0, 0.14]);
  const coils: Array<[number, number, number, number]> = [
    [-1.72, -1.28, 0.17, 0.4],
    [-1.36, -1.44, 0.2, -0.5],
    [-1.66, -1.76, 0.21, 0.9],
    [-1.34, -1.98, 0.16, 0.2],
    [-1.62, -2.16, 0.14, -0.8],
  ];
  coils.forEach(([x, y, r, rz]) => {
    k.torus('testis', 0xc85a53, [x, y, 0.5], r, 0.042, [0.25, 0.15, rz]);
  });
  k.anchor('testis', [-1.55, -1.72, 0.95]);

  // --- Epididymis: crescent tube hugging the back of the testis ---
  k.ball('epididymis', EPIDIDYMIS, [-1.7, -0.98, 0.04], [0.25, 0.22, 0.2]); // head
  k.tube('epididymis', EPIDIDYMIS, [
    [-1.74, -1.04, 0.02],
    [-2.06, -1.32, 0.02],
    [-2.13, -1.86, 0.02],
    [-1.94, -2.34, 0.02],
  ], 0.155);
  k.anchor('epididymis', [-2.14, -1.6, 0.75]);

  // --- Vas deferens: rises from the epididymis tail, loops up and
  //     over, then dives behind the bladder to the prostate ---
  k.tube('vas-deferens', VAS, [
    [-1.92, -2.34, -0.14],
    [-2.18, -1.62, -0.2],
    [-1.98, -0.78, -0.08],
    [-1.48, 0.14, 0],
    [-1.06, 0.86, -0.1],
    [-0.38, 1.28, -0.26],
    [0.02, 0.98, -0.3],
    [-0.3, 0.72, -0.22],
  ], 0.09);
  k.anchor('vas-deferens', [-1.48, 0.16, 0.72]);

  return k.ctx.finish();
}

// ============================================================
// 3. ANTHER TRANSVERSE SECTION (NCERT Fig 1.3)
//    Four pollen sacs in two thecae joined by the connective
//    (with vascular strand). The front-right sac is cut open:
//    concentric wall-layer arcs — epidermis, endothecium,
//    middle layers, tapetum — around the pollen grains.
// ============================================================
export function buildAntherTS(): BuiltBioModel {
  const k = modelKit();

  const EPIDERMIS = 0x6ba38a;
  const ENDOTHECIUM = 0xc98a5a;
  const MIDDLE = 0xe07a5f;
  const TAPETUM = 0xb56576;
  const POLLEN = 0xe9c46a;
  const CONNECTIVE = 0xead9b0;

  // --- Connective: central column, vascular strand, bridges, filament ---
  const column = k.cyl('connective', CONNECTIVE, [0, 0.25, -0.12], 0.36, 0.36, 2.75);
  column.scale.set(1, 1, 0.78);
  k.ball('connective', CONNECTIVE, [0, 1.62, -0.12], [0.36, 0.3, 0.28]);
  k.tube('connective', 0x5c8f76, [
    [0, 1.58, 0.16],
    [0, 0.25, 0.2],
    [0, -1.08, 0.16],
  ], 0.105); // vascular strand
  ([-1, 1] as const).forEach((s) => {
    k.rod('connective', 0xe0c892, [0, 0.98, -0.14], [s * 1.08, 0.98, -0.2], 0.13);
    k.rod('connective', 0xe0c892, [0, -0.48, -0.14], [s * 1.08, -0.48, -0.2], 0.13);
  });
  k.cyl('connective', 0xdcc493, [0, -1.86, -0.12], 0.2, 0.13, 1.0); // filament
  k.ball('connective', 0xdcc493, [0, -2.38, -0.12], [0.2, 0.14, 0.18]);
  k.anchor('connective', [0, 1.34, 0.8]);

  // --- Three closed pollen sacs (front-left, back-left, back-right) ---
  const closedSacs: Array<[number, number]> = [
    [-1.85, 0.35],
    [-1.05, -0.42],
    [1.05, -0.42],
  ];
  closedSacs.forEach(([x, z]) => {
    const body = k.cyl('epidermis', EPIDERMIS, [x, 0.25, z], 0.42, 0.42, 2.3);
    body.scale.set(1, 1, 0.82);
    k.ball('epidermis', EPIDERMIS, [x, 1.4, z], [0.42, 0.4, 0.35]);
    k.ball('epidermis', EPIDERMIS, [x, -0.9, z], [0.42, 0.4, 0.35]);
    // Endothecium bands hinting at the wall layers under the epidermis
    [0.98, -0.48].forEach((y) => {
      const band = k.torus('endothecium', ENDOTHECIUM, [x, y, z], 0.43, 0.045, [Math.PI / 2, 0, 0]);
      band.scale.set(1, 0.82, 1);
    });
    // Dehiscence slit with pollen grains spilling along it
    k.box('epidermis', 0x4f7d66, [x, 0.25, z + 0.34], [0.07, 1.7, 0.06]);
    for (let i = 0; i < 5; i++) {
      const side = i % 2 === 0 ? 1 : -1;
      k.ball('pollen', POLLEN, [x + side * 0.13, -0.55 + i * 0.4, z + 0.36], [0.085, 0.085, 0.07]);
    }
  });

  // --- Front-right sac cut open: layered wall arcs around pollen ---
  const cx = 1.85;
  const cy = 0.25;
  const backWall = k.cyl('epidermis', 0x59876f, [cx, cy, 0.0], 0.56, 0.56, 2.3);
  backWall.scale.set(1, 1, 0.55);
  k.ball('epidermis', 0x59876f, [cx, cy + 1.15, 0.0], [0.56, 0.4, 0.31]);
  k.ball('epidermis', 0x59876f, [cx, cy - 1.15, 0.0], [0.56, 0.4, 0.31]);

  // Concentric arcs, opening towards the viewer-right. Elongated in y
  // so they read as the wall of a vertical sac, cut away at the front.
  const layers: Array<[string, number, number, number]> = [
    // part, colour, radius, tube radius
    ['epidermis', EPIDERMIS, 0.62, 0.075],
    ['endothecium', ENDOTHECIUM, 0.5, 0.07],
    ['middle-layers', MIDDLE, 0.39, 0.06],
    ['tapetum', TAPETUM, 0.28, 0.06],
  ];
  layers.forEach(([part, color, r, tubeR]) => {
    const arc = k.torus(part, color, [cx, cy, 0.42], r, tubeR, [0, 0, Math.PI / 3], (Math.PI * 4) / 3);
    arc.scale.set(1, 2.1, 1);
  });

  // Pollen grains packed inside the open sac
  const grainRows = [-0.78, -0.4, -0.02, 0.36, 0.74, 1.1];
  grainRows.forEach((dy, i) => {
    const wobble = i % 2 === 0 ? 0.05 : -0.05;
    k.ball('pollen', POLLEN, [cx - 0.17 + wobble, cy + dy, 0.36], [0.15, 0.15, 0.13]);
    k.ball('pollen', 0xf2d184, [cx + 0.16 - wobble, cy + dy + 0.14, 0.4], [0.14, 0.14, 0.12]);
    k.ball('pollen', 0xdbb354, [cx + wobble, cy + dy - 0.16, 0.3], [0.12, 0.12, 0.1]);
  });

  // Anchors land on each wall-layer arc (spread up the left flank)
  k.anchor('epidermis', [1.49, 1.32, 0.95]);
  k.anchor('endothecium', [1.42, 0.78, 0.95]);
  k.anchor('middle-layers', [1.46, 0.32, 0.95]);
  k.anchor('tapetum', [1.6, 0.0, 0.95]);
  k.anchor('pollen', [2.0, -0.55, 0.9]);

  return k.ctx.finish();
}

// ============================================================
// 4. LAC OPERON (NCERT Fig 5.14)
//    DNA with i | promoter | operator | z | y | a in order.
//    Repressor (from the i gene) sits on the operator, RNA
//    polymerase hovers over the promoter, lactose inducer
//    drifts nearby, mRNA runs under the structural genes.
// ============================================================
export function buildLacOperon(): BuiltBioModel {
  const k = modelKit();

  const I_GENE = 0x8e6ba8;
  const PROMOTER = 0xe9c46a;
  const OPERATOR = 0xc85a53;
  const Z_GENE = 0x5a8fbd;
  const Y_GENE = 0x6ba38a;
  const A_GENE = 0xe07a5f;
  const POLYMERASE = 0xd4a373;
  const INDUCER = 0xde8fa3;

  const dnaY = 0.35;

  // --- DNA backbone: two beaded strands with rungs (decoration) ---
  for (let x = -2.95; x <= 2.66; x += 0.235) {
    k.deco(0xcbb59a, [x, dnaY, -0.08], [0.13, 0.085, 0.085]);
    k.deco(0xbfa888, [x + 0.11, dnaY - 0.22, -0.08], [0.11, 0.07, 0.07]);
  }
  for (let x = -2.84; x <= 2.6; x += 0.47) {
    k.deco(0xdcc9a8, [x, dnaY - 0.11, -0.08], [0.035, 0.11, 0.035]);
  }

  // --- Gene blocks in operon order: i | p | o | z | y | a ---
  const genes: Array<[string, number, number, number]> = [
    // part, colour, centre x, width
    ['i-gene', I_GENE, -2.18, 0.85],
    ['promoter', PROMOTER, -1.4, 0.55],
    ['operator', OPERATOR, -0.77, 0.55],
    ['z-gene', Z_GENE, 0.07, 0.95],
    ['y-gene', Y_GENE, 1.05, 0.85],
    ['a-gene', A_GENE, 1.93, 0.75],
  ];
  genes.forEach(([part, color, x, w]) => {
    k.box(part, color, [x, dnaY, 0.05], [w, 0.64, 0.52]);
    k.box(part, 0xf5e9d3, [x, dnaY + 0.12, 0.33], [w * 0.68, 0.1, 0.04]); // label stripe
    k.anchor(part, [x, dnaY, 0.78]);
  });

  // --- Repressor protein (product of the i gene) bound to the operator ---
  k.ball('i-gene', 0x7d5c99, [-0.77, 1.04, 0.16], [0.37, 0.34, 0.34]);
  k.ball('i-gene', I_GENE, [-1.04, 0.88, 0.04], [0.27, 0.25, 0.25]);
  k.ball('i-gene', I_GENE, [-0.5, 0.88, 0.04], [0.27, 0.25, 0.25]);
  k.rod('i-gene', 0x6d4f88, [-0.9, 0.82, 0.2], [-0.88, 0.64, 0.24], 0.06);
  k.rod('i-gene', 0x6d4f88, [-0.64, 0.82, 0.2], [-0.66, 0.64, 0.24], 0.06);

  // --- RNA polymerase: big subunit cluster above the promoter ---
  const polymerase: THREE.Mesh[] = [];
  polymerase.push(k.ball('rna-polymerase', POLYMERASE, [-1.62, 1.6, 0.12], [0.57, 0.48, 0.48]));
  polymerase.push(k.ball('rna-polymerase', 0xc4935e, [-2.08, 1.42, 0.02], [0.32, 0.3, 0.3]));
  polymerase.push(k.ball('rna-polymerase', 0xe0b98a, [-1.2, 1.86, 0.2], [0.3, 0.28, 0.28]));
  polymerase.push(k.ball('rna-polymerase', 0xc4935e, [-1.66, 2.02, 0.04], [0.26, 0.24, 0.24]));
  // Clamp arc reaching down towards the promoter
  polymerase.push(k.torus('rna-polymerase', 0xb98a56, [-1.62, 1.08, 0.12], 0.4, 0.11, [0, 0, Math.PI], Math.PI));
  k.anchor('rna-polymerase', [-1.62, 1.74, 0.92]);

  // --- Lactose inducer molecules drifting near the repressor ---
  const inducers: Array<{ meshes: THREE.Mesh[]; phase: number }> = [];
  const inducerSpots: V3[] = [
    [-0.08, 1.62, 0.45],
    [0.34, 1.95, 0.34],
    [-0.42, 2.06, 0.3],
  ];
  inducerSpots.forEach((p, i) => {
    const meshes = [
      k.ball('inducer', INDUCER, p, [0.18, 0.18, 0.11]),
      k.torus('inducer', 0xf0b8c6, [p[0], p[1], p[2] + 0.1], 0.105, 0.035),
      k.ball('inducer', 0xf5e9d3, [p[0], p[1], p[2] + 0.12], [0.05, 0.05, 0.04]),
    ];
    inducers.push({ meshes, phase: i * 2.1 });
  });
  k.anchor('inducer', [0.02, 1.7, 0.92]);

  // --- mRNA transcript waving under the structural genes ---
  const mrnaY = (x: number) => -0.54 + Math.sin((x + 0.35) * 3.1) * 0.13;
  const mrnaPts: V3[] = [];
  for (let x = -0.35; x <= 2.36; x += 0.24) mrnaPts.push([x, mrnaY(x), 0.28]);
  k.tube('z-gene', 0x89b4d6, mrnaPts, 0.065);
  // Codon beads coloured by the gene they were transcribed from
  const codonRuns: Array<[string, number, number, number]> = [
    ['z-gene', Z_GENE, -0.3, 0.45],
    ['y-gene', Y_GENE, 0.66, 1.42],
    ['a-gene', A_GENE, 1.62, 2.28],
  ];
  codonRuns.forEach(([part, color, x0, x1]) => {
    for (let x = x0; x <= x1; x += 0.24) {
      k.ball(part, color, [x, mrnaY(x), 0.38], [0.09, 0.09, 0.07]);
    }
  });
  // Ribosome riding the transcript (decoration)
  k.deco(0xf0e0c0, [0.58, mrnaY(0.58) - 0.05, 0.3], [0.27, 0.2, 0.23]);
  k.deco(0xe4d0a8, [0.58, mrnaY(0.58) + 0.18, 0.3], [0.19, 0.14, 0.17]);

  // --- Enzyme products below each structural gene ---
  const products: Array<[string, number, number]> = [
    ['z-gene', Z_GENE, 0.07],
    ['y-gene', Y_GENE, 1.05],
    ['a-gene', A_GENE, 1.93],
  ];
  products.forEach(([part, color, x]) => {
    k.rod(part, color, [x, -0.62, 0.14], [x, -1.34, 0.1], 0.04);
    k.ball(part, color, [x, -1.72, 0.1], [0.37, 0.33, 0.33]);
    k.ball(part, 0xf5e9d3, [x + 0.2, -1.52, 0.34], [0.13, 0.13, 0.1]);
  });

  // Gentle idle animation: polymerase bobs, inducer drifts.
  // Deltas are applied so the exploded view offset is preserved.
  let prevBob = 0;
  const prevDrift = inducers.map(() => ({ x: 0, y: 0 }));
  return k.ctx.finish((elapsed) => {
    const bob = Math.sin(elapsed * 1.4) * 0.07;
    polymerase.forEach((m) => {
      m.position.y += bob - prevBob;
    });
    prevBob = bob;
    inducers.forEach((ind, i) => {
      const dx = Math.sin(elapsed * 0.9 + ind.phase) * 0.09;
      const dy = Math.cos(elapsed * 1.15 + ind.phase) * 0.07;
      ind.meshes.forEach((m) => {
        m.position.x += dx - prevDrift[i].x;
        m.position.y += dy - prevDrift[i].y;
      });
      prevDrift[i] = { x: dx, y: dy };
    });
  });
}

// ============================================================
// 5. NUCLEOSOME & CHROMATIN PACKING (NCERT Fig 5.4)
//    Beads-on-string: DNA wrapped ~1.75 turns around each
//    histone octamer, linker DNA between beads, H1 sealing
//    one bead. Loose euchromatin coil on the left, dense
//    heterochromatin coil on the right.
// ============================================================
export function buildNucleosome(): BuiltBioModel {
  const k = modelKit();

  const DNA = 0x5a8fbd;
  const HISTONE = 0xc85a53;
  const H1 = 0xe9c46a;
  const LINKER = 0x89b4d6;
  const EUCHROMATIN = 0x6ba38a;
  const HETEROCHROMATIN = 0x8e6ba8;

  /** Helix points along the x axis, for the chromatin coils. */
  const coilPts = (cx: number, cy: number, len: number, rad: number, turns: number, phase: number): V3[] => {
    const pts: V3[] = [];
    const steps = 64;
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const a = phase + t * turns * Math.PI * 2;
      pts.push([cx - len / 2 + t * len, cy + Math.sin(a) * rad, Math.cos(a) * rad * 0.72]);
    }
    return pts;
  };

  // --- Euchromatin: loose, open coil (left, transcriptionally active) ---
  k.tube('euchromatin', EUCHROMATIN, coilPts(-2.32, 1.42, 1.15, 0.58, 1.6, 0.6), 0.07);
  ([[-2.72, 1.86], [-2.3, 0.98], [-1.92, 1.78]] as Array<[number, number]>).forEach(([x, y]) => {
    k.ball('euchromatin', 0xd98a7a, [x, y, 0.3], [0.2, 0.2, 0.18]); // sparse nucleosome beads
  });
  k.anchor('euchromatin', [-2.32, 2.04, 0.82]);

  // --- Heterochromatin: dense, tight coil (right, tightly packed) ---
  k.tube('heterochromatin', HETEROCHROMATIN, coilPts(2.32, -0.92, 1.15, 0.5, 4.2, 0.2), 0.095);
  for (let i = 0; i < 9; i++) {
    const a = 0.2 + (i / 8) * 4.2 * Math.PI * 2;
    k.ball(
      'heterochromatin',
      0x7a5a96,
      [2.32 - 0.575 + (i / 8) * 1.15, -0.92 + Math.sin(a) * 0.5, Math.cos(a) * 0.36 + 0.12],
      [0.13, 0.13, 0.12]
    );
  }
  k.anchor('heterochromatin', [2.32, -0.4, 0.82]);

  // --- Three beads-on-string nucleosomes, zig-zagging centre ---
  const beadCentres: Array<[number, number]> = [
    [-1.18, 0.82],
    [0, 0.22],
    [1.18, -0.38],
  ];
  const wrapR = 0.52;
  beadCentres.forEach(([cx, cy]) => {
    // Histone octamer: 8 small spheres in two layers of four
    k.ball('histone-octamer', 0xa84a44, [cx, cy, 0], [0.19, 0.19, 0.17]);
    for (let layer = 0; layer < 2; layer++) {
      for (let i = 0; i < 4; i++) {
        const a = (i / 4) * Math.PI * 2 + layer * (Math.PI / 4) + 0.4;
        k.ball(
          'histone-octamer',
          (i + layer) % 2 === 0 ? HISTONE : 0xe07a5f,
          [cx + Math.cos(a) * 0.21, cy + Math.sin(a) * 0.21, layer === 0 ? -0.15 : 0.15],
          [0.165, 0.165, 0.15]
        );
      }
    }
    // DNA wrapped ~1.75 turns around the octamer (spool facing viewer)
    const wrapPts: V3[] = [];
    const steps = 48;
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const a = Math.PI - t * 1.75 * Math.PI * 2;
      wrapPts.push([cx + Math.cos(a) * wrapR, cy + Math.sin(a) * wrapR, -0.2 + t * 0.4]);
    }
    k.tube('dna', DNA, wrapPts, 0.075);
  });
  k.anchor('dna', [-1.18, 1.36, 0.82]);
  k.anchor('histone-octamer', [0, 0.22, 0.86]);

  // --- Linker DNA: straight runs joining bead to bead (and to coils) ---
  // DNA enters each bead on its left, exits at the bottom of the wrap.
  k.rod('linker-dna', LINKER, [-1.82, 1.12, -0.05], [-1.7, 0.82, -0.18], 0.07); // from euchromatin
  k.rod('linker-dna', LINKER, [-1.18, 0.3, 0.2], [-0.52, 0.22, -0.18], 0.07); // bead 1 -> 2
  k.rod('linker-dna', LINKER, [0, -0.3, 0.2], [0.66, -0.38, -0.18], 0.07); // bead 2 -> 3
  k.rod('linker-dna', LINKER, [1.18, -0.9, 0.2], [1.78, -0.92, 0.05], 0.07); // into heterochromatin
  k.anchor('linker-dna', [0.33, -0.34, 0.78]);

  // --- H1 linker histone sealing the DNA at the middle bead ---
  k.ball('h1-histone', H1, [-0.44, -0.06, 0.34], [0.24, 0.22, 0.2]);
  k.tube('h1-histone', 0xdbb354, [
    [-0.44, -0.06, 0.34],
    [-0.2, -0.24, 0.4],
    [0.08, -0.3, 0.34],
  ], 0.055); // H1 tail along the linker
  k.anchor('h1-histone', [-0.44, -0.06, 0.9]);

  return k.ctx.finish();
}

// ============================================================
// 6. STIRRED-TANK BIOREACTOR (NCERT Fig 9.7)
//    Transparent vessel with culture liquid, agitator with
//    impeller blades, sparger ring blowing rising bubbles,
//    foam control, temperature jacket, pH probe, sampling port.
// ============================================================
export function buildBioreactor(): BuiltBioModel {
  const k = modelKit();

  const VESSEL = 0xa8c3cf;
  const STEEL = 0x8fa6b3;
  const AGITATOR = 0x5a8fbd;
  const SPARGER = 0x6ba38a;
  const FOAM = 0xead9b0;
  const TEMPERATURE = 0xe07a5f;
  const PH = 0x8e6ba8;
  const SAMPLING = 0x4ea8a0;

  // --- Vessel: transparent cylindrical wall, curved base, lid, legs ---
  const wall = k.cyl('vessel', VESSEL, [0, -0.15, 0], 1.55, 1.55, 3.6, [0, 0, 0], GLASS);
  wall.renderOrder = 6;
  const base = k.ball('vessel', VESSEL, [0, -1.95, 0], [1.55, 0.55, 1.55], [0, 0, 0], GLASS);
  base.renderOrder = 6;
  k.cyl('vessel', STEEL, [0, 1.78, 0], 1.62, 1.62, 0.22); // lid
  const rim = k.torus('vessel', STEEL, [0, 1.64, 0], 1.56, 0.07, [Math.PI / 2, 0, 0]);
  rim.scale.set(1, 1, 1);
  [Math.PI / 6, (Math.PI * 5) / 6, (Math.PI * 3) / 2].forEach((a) => {
    k.rod(
      'vessel',
      0x7d95a3,
      [Math.cos(a) * 1.02, -2.08, Math.sin(a) * 1.02],
      [Math.cos(a) * 1.24, -2.66, Math.sin(a) * 1.24],
      0.09
    );
  });
  // Culture liquid filling the lower two-thirds
  const liquid = k.cyl('vessel', 0xd9a441, [0, -0.85, 0], 1.42, 1.42, 2.2, [0, 0, 0], LIQUID);
  liquid.renderOrder = 2;
  const surface = k.cyl('vessel', 0xe6b95c, [0, 0.27, 0], 1.42, 1.42, 0.06, [0, 0, 0], {
    transparent: true,
    opacity: 0.8,
    depthWrite: false,
  });
  surface.renderOrder = 3;
  k.anchor('vessel', [-1.52, 1.18, 0.92]);

  // --- Agitator: lid motor, central shaft, two impellers ---
  k.box('agitator', AGITATOR, [0, 2.16, 0], [0.64, 0.52, 0.64]);
  k.box('agitator', 0x4a7ca6, [0, 2.48, 0], [0.44, 0.14, 0.44]);
  [-0.36, 0, 0.36].forEach((x) => k.box('agitator', 0x4a7ca6, [x, 2.16, 0.34], [0.1, 0.4, 0.06]));
  k.cyl('agitator', 0x6d94b8, [0, 0.32, 0], 0.09, 0.09, 3.05); // shaft
  const blades: Array<{ mesh: THREE.Mesh; angle: number; radius: number; prevX: number; prevZ: number }> = [];
  [-0.5, -1.22].forEach((y, level) => {
    k.cyl('agitator', AGITATOR, [0, y, 0], 0.19, 0.19, 0.24); // hub
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2 + level * 0.5;
      const radius = 0.62;
      const mesh = k.box(
        'agitator',
        AGITATOR,
        [Math.cos(a) * radius, y, Math.sin(a) * radius],
        [1.0, 0.17, 0.05],
        [0, -a, 0.42]
      );
      blades.push({ mesh, angle: a, radius, prevX: Math.cos(a) * radius, prevZ: Math.sin(a) * radius });
    }
  });
  k.anchor('agitator', [0, 2.2, 0.85]);

  // --- Sparger: air ring at the base with rising bubbles ---
  k.torus('sparger', SPARGER, [0, -1.72, 0], 0.95, 0.08, [Math.PI / 2, 0, 0]);
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2;
    k.ball('sparger', 0x4f7d66, [Math.cos(a) * 0.95, -1.62, Math.sin(a) * 0.95], [0.055, 0.055, 0.055]);
  }
  k.tube('sparger', 0x5c8f76, [
    [0.95, -1.72, 0],
    [1.34, -1.15, 0.18],
    [1.34, 1.92, 0.18],
  ], 0.06); // sterile-air inlet pipe
  const bubbles: Array<{ mesh: THREE.Mesh; phase: number; speed: number; prevY: number }> = [];
  for (let i = 0; i < 18; i++) {
    const frac = (n: number) => n - Math.floor(n);
    const ringR = 0.25 + frac(i * 0.37) * 0.85;
    const a = i * 2.4;
    const size = 0.05 + frac(i * 0.61) * 0.06;
    const mesh = k.ball(
      'sparger',
      0xdff2f7,
      [Math.cos(a) * ringR, -1.6, Math.sin(a) * ringR * 0.82],
      [size, size, size],
      [0, 0, 0],
      BUBBLE
    );
    mesh.renderOrder = 1;
    bubbles.push({ mesh, phase: frac(i * 0.71), speed: 0.32 + frac(i * 0.53) * 0.3, prevY: -1.6 });
  }
  k.anchor('sparger', [0, -1.72, 0.95]);

  // --- Foam control: foam cap on the surface, breaker disc, sensor ---
  const foamSpots: Array<[number, number, number]> = [
    [-0.72, 0.3, 0.34],
    [-0.25, 0.62, 0.28],
    [0.35, 0.55, 0.3],
    [0.78, 0.18, 0.26],
    [-0.5, -0.35, 0.3],
    [0.15, -0.55, 0.34],
    [0.7, -0.5, 0.24],
  ];
  foamSpots.forEach(([x, z, r]) => {
    k.ball('foam-control', FOAM, [x, 0.38, z], [r, 0.11, r]);
  });
  k.cyl('foam-control', 0xdcc493, [0, 0.84, 0], 0.54, 0.54, 0.07); // foam breaker on shaft
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 + 0.4;
    k.box('foam-control', 0xdcc493, [Math.cos(a) * 0.42, 0.74, Math.sin(a) * 0.42], [0.3, 0.14, 0.05], [0, -a, 0]);
  }
  k.rod('foam-control', 0xc9ae72, [-0.88, 1.9, 0.34], [-0.88, 0.58, 0.34], 0.045); // foam sensor
  k.ball('foam-control', 0xc9ae72, [-0.88, 0.52, 0.34], [0.09, 0.09, 0.09]);
  k.anchor('foam-control', [-0.72, 0.44, 0.92]);

  // --- Temperature control: jacket band around the lower tank ---
  const jacket = k.cyl('temperature-control', TEMPERATURE, [0, -1.32, 0], 1.68, 1.68, 1.2, [0, 0, 0], JACKET);
  jacket.renderOrder = 5;
  [-0.72, -1.92].forEach((y) => {
    k.torus('temperature-control', 0xc9644a, [0, y, 0], 1.68, 0.06, [Math.PI / 2, 0, 0]);
  });
  k.rod('temperature-control', 0xc9644a, [1.6, -1.78, 0.4], [2.2, -1.78, 0.56], 0.09); // coolant in
  k.rod('temperature-control', 0xc9644a, [1.6, -0.88, 0.4], [2.2, -0.88, 0.56], 0.09); // coolant out
  k.ball('temperature-control', TEMPERATURE, [2.24, -1.78, 0.58], [0.13, 0.13, 0.13]);
  k.ball('temperature-control', TEMPERATURE, [2.24, -0.88, 0.58], [0.13, 0.13, 0.13]);
  // Temperature gauge on the jacket front-left
  k.cyl('temperature-control', 0xf5e9d3, [-1.16, -1.02, 1.2], 0.21, 0.21, 0.1, [Math.PI / 2, 0.6, 0]);
  k.rod('temperature-control', 0xa84a44, [-1.16, -1.02, 1.32], [-1.04, -0.9, 1.36], 0.025);
  k.anchor('temperature-control', [-1.44, -1.4, 0.95]);

  // --- pH control: probe entering through the lid, control box ---
  k.rod('ph-control', PH, [1.06, 2.04, 0.42], [0.78, 0.02, 0.34], 0.055);
  k.ball('ph-control', 0x7a5a96, [0.77, -0.04, 0.34], [0.11, 0.13, 0.11]); // probe tip in culture
  k.box('ph-control', PH, [1.3, 2.04, 0.42], [0.52, 0.38, 0.42], [0, 0, -0.08]);
  k.box('ph-control', 0xd9c8ec, [1.3, 2.06, 0.65], [0.34, 0.2, 0.04], [0, 0, -0.08]); // display
  k.tube('ph-control', 0x7a5a96, [
    [1.18, 2.22, 0.42],
    [0.98, 2.38, 0.42],
    [1.06, 2.08, 0.42],
  ], 0.035); // cable
  k.anchor('ph-control', [0.96, 1.24, 0.9]);

  // --- Sampling port: side tube, valve wheel, sample bottle ---
  k.tube('sampling-port', SAMPLING, [
    [1.48, -0.58, 0.55],
    [2.0, -0.58, 0.72],
    [2.16, -1.02, 0.78],
  ], 0.09);
  k.torus('sampling-port', 0x3d8a82, [2.04, -0.36, 0.8], 0.18, 0.045); // valve wheel
  k.rod('sampling-port', 0x3d8a82, [1.88, -0.36, 0.8], [2.2, -0.36, 0.8], 0.03);
  k.rod('sampling-port', 0x3d8a82, [2.04, -0.52, 0.8], [2.04, -0.2, 0.8], 0.03);
  const bottle = k.cyl('sampling-port', 0x9fd4cc, [2.18, -1.58, 0.78], 0.21, 0.21, 0.52, [0, 0, 0], {
    transparent: true,
    opacity: 0.55,
    depthWrite: false,
  });
  bottle.renderOrder = 4;
  k.cyl('sampling-port', 0xd9a441, [2.18, -1.68, 0.78], 0.17, 0.17, 0.3);
  k.cyl('sampling-port', 0x3d8a82, [2.18, -1.27, 0.78], 0.12, 0.12, 0.13);
  k.anchor('sampling-port', [2.16, -1.0, 0.98]);

  // Animation: bubbles rise and recycle, impellers turn.
  // Position deltas preserve any exploded-view offset.
  return k.ctx.finish((elapsed) => {
    bubbles.forEach((b) => {
      const t = b.phase + (elapsed * b.speed) / 1.85;
      const y = -1.62 + (t - Math.floor(t)) * 1.85;
      b.mesh.position.y += y - b.prevY;
      b.prevY = y;
    });
    blades.forEach((bl) => {
      const a = bl.angle + elapsed * 1.5;
      const x = Math.cos(a) * bl.radius;
      const z = Math.sin(a) * bl.radius;
      bl.mesh.position.x += x - bl.prevX;
      bl.mesh.position.z += z - bl.prevZ;
      bl.mesh.rotation.y = -a;
      bl.prevX = x;
      bl.prevZ = z;
    });
  });
}
