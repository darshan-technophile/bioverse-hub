import * as THREE from 'three';
import { BuiltBioModel, createModelContext, physMat, stdMat } from './modelUtils';

// ============================================================
// CLASS 11 — UNIT I (Ch. 3): FERN / ALGAE THALLUS & PROTHALLUS
// ============================================================
export function buildFernThallus(): BuiltBioModel {
  const ctx = createModelContext();
  const { group, trackGeo, trackMat, registerPart, anchorPositions } = ctx;

  const prothallusMat = trackMat(physMat(0x529463, { roughness: 0.42, clearcoat: 0.25, emissive: 0x0f2d18, emissiveIntensity: 0.16 }));
  const rhizoidMat = trackMat(stdMat(0x8d6e4e, { roughness: 0.72, emissive: 0x1a120a, emissiveIntensity: 0.1 }));
  const rachisMat = trackMat(stdMat(0x3a6b48, { roughness: 0.5, emissive: 0x0b2112, emissiveIntensity: 0.14 }));
  const pinnaMat = trackMat(physMat(0x69b375, { roughness: 0.36, clearcoat: 0.22, emissive: 0x123218, emissiveIntensity: 0.15 }));
  const sorusMat = trackMat(physMat(0xd4a373, { roughness: 0.32, clearcoat: 0.35, emissive: 0x301e0c, emissiveIntensity: 0.22 }));
  const fiddleMat = trackMat(physMat(0x84c789, { roughness: 0.34, clearcoat: 0.3, emissive: 0x14331a, emissiveIntensity: 0.18 }));

  // Heart-shaped flat Gametophyte Prothallus base
  const heartShape = new THREE.Shape();
  heartShape.moveTo(0, -1.4);
  heartShape.bezierCurveTo(-1.35, -1.1, -1.9, 0.35, -1.05, 1.08);
  heartShape.bezierCurveTo(-0.55, 1.48, -0.15, 1.15, 0, 0.72);
  heartShape.bezierCurveTo(0.15, 1.15, 0.55, 1.48, 1.05, 1.08);
  heartShape.bezierCurveTo(1.9, 0.35, 1.35, -1.1, 0, -1.4);

  const thallusGeo = trackGeo(
    new THREE.ExtrudeGeometry(heartShape, {
      depth: 0.18,
      bevelEnabled: true,
      bevelThickness: 0.06,
      bevelSize: 0.05,
      bevelSegments: 3,
    })
  );
  thallusGeo.center();
  const thallus = new THREE.Mesh(thallusGeo, prothallusMat);
  thallus.rotation.x = -Math.PI / 2 + 0.28;
  thallus.position.set(0, -0.85, 0.2);
  thallus.castShadow = true;
  thallus.receiveShadow = true;
  group.add(thallus);
  registerPart(thallus, 'prothallus');
  anchorPositions.set('prothallus', new THREE.Vector3(-1.25, -0.78, 0.85));

  // Delicate ventral Rhizoids anchoring underside of thallus
  for (let i = 0; i < 12; i++) {
    const x = (i - 5.5) * 0.18 + Math.sin(i * 1.9) * 0.08;
    const z = (Math.cos(i * 1.7) * 0.42) + 0.15;
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(x, -0.95, z),
      new THREE.Vector3(x + Math.sin(i) * 0.16, -1.45, z + 0.12),
      new THREE.Vector3(x + Math.cos(i) * 0.28, -1.95, z - 0.08),
    ]);
    const rh = new THREE.Mesh(trackGeo(new THREE.TubeGeometry(curve, 14, 0.025, 6, false)), rhizoidMat);
    group.add(rh);
    registerPart(rh, 'rhizoids');
  }
  anchorPositions.set('rhizoids', new THREE.Vector3(0.0, -1.68, 0.55));

  // Sporophyte main stem / rachis rising from apical notch
  const rachisCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0.0, -0.75, -0.25),
    new THREE.Vector3(0.05, 0.25, -0.3),
    new THREE.Vector3(0.02, 1.35, -0.15),
    new THREE.Vector3(-0.08, 2.38, 0.12),
    new THREE.Vector3(-0.22, 2.95, 0.35),
  ]);
  const rachis = new THREE.Mesh(
    trackGeo(new THREE.TubeGeometry(rachisCurve, 36, 0.075, 10, false)),
    rachisMat
  );
  rachis.castShadow = true;
  group.add(rachis);
  registerPart(rachis, 'frond');

  // Paired pinnate leaflets (Pinnae) with golden Sori spots underneath/edge
  const levels = 7;
  for (let i = 0; i < levels; i++) {
    const t = 0.24 + (i / (levels - 1)) * 0.68;
    const pt = rachisCurve.getPoint(t);
    const scaleLen = 1.0 - Math.abs(t - 0.52) * 1.15;
    for (const side of [-1, 1]) {
      const leafGeo = trackGeo(new THREE.SphereGeometry(0.42, 18, 12));
      const leaf = new THREE.Mesh(leafGeo, pinnaMat);
      leaf.scale.set(1.42 * scaleLen, 0.11, 0.42 * Math.max(0.65, scaleLen));
      leaf.position.set(pt.x + side * (0.52 * scaleLen + 0.06), pt.y, pt.z + 0.04);
      leaf.rotation.z = side * (0.18 - t * 0.12);
      leaf.rotation.y = -side * 0.22;
      leaf.castShadow = true;
      group.add(leaf);
      registerPart(leaf, 'frond');

      // Golden Sori clusters (spore sacs) along fertile middle pinnae
      if (i >= 1 && i <= 5) {
        for (let s = 0; s < 3; s++) {
          const sorus = new THREE.Mesh(trackGeo(new THREE.SphereGeometry(0.062, 12, 10)), sorusMat);
          sorus.position.set(
            pt.x + side * (0.28 + s * 0.22) * scaleLen,
            pt.y + 0.06,
            pt.z + 0.04 + (s % 2 === 0 ? 0.05 : -0.04)
          );
          group.add(sorus);
          registerPart(sorus, 'sori');
        }
      }
    }
  }
  anchorPositions.set('frond', new THREE.Vector3(-0.98, 1.48, 0.18));
  anchorPositions.set('sori', new THREE.Vector3(0.82, 1.02, 0.26));

  // Coiled young Fiddlehead (circinate vernation) emerging beside main frond
  const spiralPts: THREE.Vector3[] = [];
  for (let i = 0; i <= 40; i++) {
    const u = i / 40;
    if (u < 0.45) {
      const k = u / 0.45;
      spiralPts.push(new THREE.Vector3(0.45 + k * 0.28, -0.72 + k * 1.35, -0.15 + k * 0.2));
    } else {
      const a = (u - 0.45) / 0.55 * Math.PI * 2.65;
      const r = 0.34 * (1 - (u - 0.45) * 1.3);
      spiralPts.push(new THREE.Vector3(0.73 + Math.sin(a) * r, 0.85 + Math.cos(a) * r, 0.08 + (u - 0.45) * 0.1));
    }
  }
  const fiddle = new THREE.Mesh(
    trackGeo(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(spiralPts), 48, 0.055, 10, false)),
    fiddleMat
  );
  fiddle.castShadow = true;
  group.add(fiddle);
  registerPart(fiddle, 'fiddlehead');
  anchorPositions.set('fiddlehead', new THREE.Vector3(1.06, 0.86, 0.28));

  return ctx.finish(undefined, { explodeStrength: 0.95 });
}

// ============================================================
// CLASS 11 — UNIT II (Ch. 6): DICOT STEM VASCULAR BUNDLE (T.S.)
// ============================================================
export function buildVascularBundle(): BuiltBioModel {
  const ctx = createModelContext();
  const { group, trackGeo, trackMat, registerPart, anchorPositions } = ctx;

  const epiMat = trackMat(physMat(0x3a6e4c, { roughness: 0.42, emissive: 0x0b2214, emissiveIntensity: 0.14 }));
  const cortexMat = trackMat(stdMat(0x7fb88a, { roughness: 0.55, emissive: 0x16301b, emissiveIntensity: 0.12 }));
  const endoMat = trackMat(stdMat(0xd4a373, { roughness: 0.48, emissive: 0x2b1c0e, emissiveIntensity: 0.14 }));
  const phloemMat = trackMat(physMat(0x5a8fbd, { roughness: 0.36, clearcoat: 0.25, emissive: 0x102436, emissiveIntensity: 0.18 }));
  const cambiumMat = trackMat(physMat(0xe9c46a, { roughness: 0.3, clearcoat: 0.38, emissive: 0x382b0c, emissiveIntensity: 0.24 }));
  const xylemMat = trackMat(physMat(0xc86452, { roughness: 0.32, clearcoat: 0.32, emissive: 0x30140f, emissiveIntensity: 0.2 }));
  const pithMat = trackMat(stdMat(0xe9e1cf, { roughness: 0.68, emissive: 0x211e18, emissiveIntensity: 0.1 }));

  // Outer Epidermis cylinder shell
  const epiRing = new THREE.Mesh(
    trackGeo(new THREE.CylinderGeometry(2.48, 2.48, 0.72, 48, 1, false)),
    epiMat
  );
  epiRing.rotation.x = Math.PI / 2;
  epiRing.position.set(0, 0, -0.18);
  epiRing.receiveShadow = true;
  group.add(epiRing);
  registerPart(epiRing, 'epidermis');
  anchorPositions.set('epidermis', new THREE.Vector3(-1.95, 1.55, 0.36));

  // Green Cortex disc slightly raised forward
  const cortex = new THREE.Mesh(
    trackGeo(new THREE.CylinderGeometry(2.26, 2.26, 0.64, 48)),
    cortexMat
  );
  cortex.rotation.x = Math.PI / 2;
  cortex.position.set(0, 0, -0.02);
  group.add(cortex);
  registerPart(cortex, 'cortex');
  anchorPositions.set('cortex', new THREE.Vector3(1.65, 1.38, 0.45));

  // Endodermis / Starch Sheath golden ring
  const endo = new THREE.Mesh(
    trackGeo(new THREE.TorusGeometry(1.78, 0.085, 14, 56)),
    endoMat
  );
  endo.position.set(0, 0, 0.3);
  group.add(endo);
  registerPart(endo, 'endodermis');
  anchorPositions.set('endodermis', new THREE.Vector3(0.0, 1.82, 0.48));

  // Central Pith core
  const pith = new THREE.Mesh(
    trackGeo(new THREE.CylinderGeometry(0.82, 0.82, 0.62, 32)),
    pithMat
  );
  pith.rotation.x = Math.PI / 2;
  pith.position.set(0, 0, 0.08);
  group.add(pith);
  registerPart(pith, 'pith');
  anchorPositions.set('pith', new THREE.Vector3(0.0, 0.0, 0.56));

  // Ring of 8 wedge-shaped Conjoint, Collateral, Open Vascular Bundles
  const bundleCount = 8;
  for (let i = 0; i < bundleCount; i++) {
    const angle = (i / bundleCount) * Math.PI * 2;
    const bx = Math.cos(angle);
    const by = Math.sin(angle);

    // Outer Phloem patch
    const phloem = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.36, 0.52, 0.46)),
      phloemMat
    );
    phloem.position.set(bx * 1.48, by * 1.48, 0.25);
    phloem.rotation.z = angle;
    phloem.castShadow = true;
    group.add(phloem);
    registerPart(phloem, 'phloem');

    // Intrafascicular Cambium bright gold strip
    const cambium = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.11, 0.48, 0.52)),
      cambiumMat
    );
    cambium.position.set(bx * 1.24, by * 1.24, 0.28);
    cambium.rotation.z = angle;
    group.add(cambium);
    registerPart(cambium, 'cambium');

    // Inner Xylem vessels (2 large metaxylem + 1 protoxylem pore toward center)
    const meta1 = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.13, 0.13, 0.56, 16)), xylemMat);
    meta1.rotation.x = Math.PI / 2;
    meta1.position.set(bx * 1.04 - by * 0.13, by * 1.04 + bx * 0.13, 0.28);
    group.add(meta1);
    registerPart(meta1, 'xylem');

    const meta2 = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.13, 0.13, 0.56, 16)), xylemMat);
    meta2.rotation.x = Math.PI / 2;
    meta2.position.set(bx * 1.04 + by * 0.13, by * 1.04 - bx * 0.13, 0.28);
    group.add(meta2);
    registerPart(meta2, 'xylem');

    const proto = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.085, 0.085, 0.56, 14)), xylemMat);
    proto.rotation.x = Math.PI / 2;
    proto.position.set(bx * 0.85, by * 0.85, 0.28);
    group.add(proto);
    registerPart(proto, 'xylem');
  }

  anchorPositions.set('phloem', new THREE.Vector3(1.52, -0.1, 0.65));
  anchorPositions.set('cambium', new THREE.Vector3(0.88, -0.9, 0.66));
  anchorPositions.set('xylem', new THREE.Vector3(-0.78, -0.78, 0.66));

  return ctx.finish(undefined, { explodeStrength: 0.72 });
}

// ============================================================
// CLASS 11 — UNIT III (Ch. 9): PROTEIN & ENZYME BIOMOLECULE
// ============================================================
export function buildBiomolecule(): BuiltBioModel {
  const ctx = createModelContext();
  const { group, trackGeo, trackMat, registerPart, anchorPositions } = ctx;

  const helixMat = trackMat(physMat(0x4b9b88, { roughness: 0.26, clearcoat: 0.55, emissive: 0x0e2c26, emissiveIntensity: 0.2 }));
  const sheetMat = trackMat(physMat(0x5a8fbd, { roughness: 0.3, clearcoat: 0.45, emissive: 0x102234, emissiveIntensity: 0.18 }));
  const rGroupMat = trackMat(physMat(0xd4a373, { roughness: 0.34, clearcoat: 0.35, emissive: 0x2e1f0e, emissiveIntensity: 0.2 }));
  const activeMat = trackMat(physMat(0xe07a5f, { roughness: 0.28, clearcoat: 0.5, emissive: 0x33160f, emissiveIntensity: 0.24 }));
  const ligandMat = trackMat(physMat(0xe9c46a, { roughness: 0.22, metalness: 0.2, clearcoat: 0.6, emissive: 0x42310b, emissiveIntensity: 0.3 }));
  const bondMat = trackMat(stdMat(0xcbd5ce, { roughness: 0.4, metalness: 0.25 }));

  // Primary Alpha-Helix ribbon coil (left–center)
  const helixPts: THREE.Vector3[] = [];
  for (let i = 0; i <= 72; i++) {
    const t = i / 72;
    const angle = t * Math.PI * 6.5;
    helixPts.push(new THREE.Vector3(-0.75 + Math.cos(angle) * 0.68, -2.0 + t * 4.0, Math.sin(angle) * 0.68));
  }
  const helixCurve = new THREE.CatmullRomCurve3(helixPts);
  const alphaHelix = new THREE.Mesh(
    trackGeo(new THREE.TubeGeometry(helixCurve, 120, 0.135, 16, false)),
    helixMat
  );
  alphaHelix.castShadow = true;
  group.add(alphaHelix);
  registerPart(alphaHelix, 'alpha-helix');
  anchorPositions.set('alpha-helix', new THREE.Vector3(-1.55, 0.95, 0.35));

  // Amino acid R-group side chains radiating off alpha helix
  for (let i = 0; i < 10; i++) {
    const t = 0.08 + (i / 9) * 0.84;
    const pt = helixCurve.getPoint(t);
    const outDir = new THREE.Vector3(pt.x + 0.75, 0, pt.z).normalize();
    const tip = pt.clone().addScaledVector(outDir, 0.42);
    const stick = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.032, 0.032, 0.42, 10)), bondMat);
    stick.position.copy(pt).lerp(tip, 0.5);
    stick.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), outDir);
    group.add(stick);

    const sphere = new THREE.Mesh(trackGeo(new THREE.SphereGeometry(0.115, 16, 14)), rGroupMat);
    sphere.position.copy(tip);
    group.add(sphere);
    registerPart(sphere, 'r-groups');
  }
  anchorPositions.set('r-groups', new THREE.Vector3(-0.08, 1.55, 0.95));

  // Paired Beta-Pleated Sheet ribbons (right side)
  for (let s = 0; s < 3; s++) {
    const xBase = 0.92 + s * 0.46;
    const dir = s % 2 === 0 ? 1 : -1;
    const pts: THREE.Vector3[] = [];
    for (let k = 0; k <= 12; k++) {
      const u = k / 12;
      const y = (u - 0.5) * 3.1 * dir;
      const z = Math.sin(u * Math.PI * 3.5) * 0.22;
      pts.push(new THREE.Vector3(xBase, y, z));
    }
    const strand = new THREE.Mesh(
      trackGeo(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 32, 0.095, 12, false)),
      sheetMat
    );
    strand.scale.set(1.35, 1, 0.45);
    strand.castShadow = true;
    group.add(strand);
    registerPart(strand, 'beta-sheet');
  }
  anchorPositions.set('beta-sheet', new THREE.Vector3(1.52, -0.75, 0.48));

  // Flexible Loop / Active Site Pocket bridging alpha-helix and beta-sheet
  const loopCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.18, 0.25, 0.52),
    new THREE.Vector3(0.32, 0.55, 0.65),
    new THREE.Vector3(0.75, 0.25, 0.45),
    new THREE.Vector3(0.55, -0.45, 0.35),
    new THREE.Vector3(-0.08, -0.35, 0.42),
  ]);
  const activeLoop = new THREE.Mesh(
    trackGeo(new THREE.TubeGeometry(loopCurve, 36, 0.11, 14, false)),
    activeMat
  );
  group.add(activeLoop);
  registerPart(activeLoop, 'active-site');
  anchorPositions.set('active-site', new THREE.Vector3(0.42, 0.68, 0.78));

  // Substrate / Cofactor Ligand nestled inside Active Site
  const ligand = new THREE.Mesh(trackGeo(new THREE.IcosahedronGeometry(0.28, 1)), ligandMat);
  ligand.position.set(0.35, -0.02, 0.52);
  ligand.castShadow = true;
  group.add(ligand);
  registerPart(ligand, 'substrate');
  anchorPositions.set('substrate', new THREE.Vector3(0.35, -0.05, 0.92));

  // Disulfide bond bridge (-S-S-) joining domains
  const sBridge = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.05, 0.05, 1.3, 12)), ligandMat);
  sBridge.rotation.z = Math.PI / 2 - 0.18;
  sBridge.position.set(0.18, -1.25, 0.12);
  group.add(sBridge);
  registerPart(sBridge, 'disulfide');
  anchorPositions.set('disulfide', new THREE.Vector3(0.18, -1.45, 0.36));

  return ctx.finish(
    (elapsed) => {
      ligand.rotation.y = elapsed * 0.9;
      ligand.position.y = -0.02 + Math.sin(elapsed * 2.2) * 0.06;
    },
    { explodeStrength: 0.9 }
  );
}

// ============================================================
// CLASS 11 — UNIT IV (Ch. 11–13): STOMATAL APPARATUS (ANIMATED)
// ============================================================
export function buildStomata(): BuiltBioModel {
  const ctx = createModelContext();
  const { group, trackGeo, trackMat, registerPart, anchorPositions } = ctx;

  const epiMat = trackMat(physMat(0x9fc4a2, { roughness: 0.48, clearcoat: 0.2, emissive: 0x162b19, emissiveIntensity: 0.14 }));
  const guardMat = trackMat(physMat(0x3f8a4f, { roughness: 0.32, clearcoat: 0.4, emissive: 0x0e2b15, emissiveIntensity: 0.2 }));
  const innerWallMat = trackMat(physMat(0xd4a373, { roughness: 0.36, emissive: 0x2b1d0f, emissiveIntensity: 0.2 }));
  const chloroMat = trackMat(physMat(0x1f5c2d, { roughness: 0.3, emissive: 0x0a2611, emissiveIntensity: 0.25 }));
  const nucleusMat = trackMat(physMat(0x6c6ea0, { roughness: 0.32, clearcoat: 0.35, emissive: 0x1b1c30, emissiveIntensity: 0.22 }));
  const poreGlowMat = trackMat(stdMat(0x10281e, { roughness: 0.9, emissive: 0x081711, emissiveIntensity: 0.15 }));

  // Surrounding epidermal subsidiary cells framing the stoma
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2 + 0.25;
    const sub = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(1.12, 1.04, 0.48, 6)), epiMat);
    sub.rotation.x = Math.PI / 2;
    sub.position.set(Math.cos(a) * 2.15, Math.sin(a) * 1.92, -0.18);
    sub.scale.set(1.12, 1, 0.88);
    sub.receiveShadow = true;
    group.add(sub);
    registerPart(sub, 'subsidiary');
  }
  anchorPositions.set('subsidiary', new THREE.Vector3(-2.15, 1.48, 0.35));

  // Dark stomatal pore backing pad
  const poreBack = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.92, 0.92, 0.18, 28)), poreGlowMat);
  poreBack.rotation.x = Math.PI / 2;
  poreBack.scale.set(0.75, 1, 1.38);
  poreBack.position.set(0, 0, -0.15);
  group.add(poreBack);
  registerPart(poreBack, 'pore');
  anchorPositions.set('pore', new THREE.Vector3(0, 0, 0.42));

  // Animated Guard Cell pivots (left & right kidney-bean cells)
  const leftGuardPivot = new THREE.Group();
  const rightGuardPivot = new THREE.Group();
  group.add(leftGuardPivot, rightGuardPivot);

  const makeGuardCell = (side: -1 | 1, pivot: THREE.Group) => {
    const beanPts = [
      new THREE.Vector3(0, -1.35, 0),
      new THREE.Vector3(side * 0.62, -0.92, 0.08),
      new THREE.Vector3(side * 0.82, 0, 0.12),
      new THREE.Vector3(side * 0.62, 0.92, 0.08),
      new THREE.Vector3(0, 1.35, 0),
    ];
    const body = new THREE.Mesh(
      trackGeo(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(beanPts), 32, 0.42, 18, false)),
      guardMat
    );
    body.scale.set(1, 1, 0.72);
    body.castShadow = true;
    pivot.add(body);
    registerPart(body, 'guard-cells');

    // Thickened inelastic inner wall facing the pore
    const innerPts = [
      new THREE.Vector3(side * 0.06, -1.08, 0.18),
      new THREE.Vector3(side * 0.28, -0.55, 0.22),
      new THREE.Vector3(side * 0.36, 0, 0.24),
      new THREE.Vector3(side * 0.28, 0.55, 0.22),
      new THREE.Vector3(side * 0.06, 1.08, 0.18),
    ];
    const wall = new THREE.Mesh(
      trackGeo(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(innerPts), 24, 0.095, 10, false)),
      innerWallMat
    );
    pivot.add(wall);
    registerPart(wall, 'inner-wall');

    // Chloroplasts inside guard cell cytoplasm
    for (let c = 0; c < 6; c++) {
      const cy = -0.82 + c * 0.33;
      const cx = side * (0.64 + Math.sin(c * 1.4) * 0.12 - Math.abs(cy) * 0.18);
      const cp = new THREE.Mesh(trackGeo(new THREE.SphereGeometry(0.11, 14, 12)), chloroMat);
      cp.scale.set(1.2, 0.85, 0.7);
      cp.position.set(cx, cy, 0.34);
      pivot.add(cp);
      registerPart(cp, 'chloroplasts');
    }

    // Prominent nucleus
    const nuc = new THREE.Mesh(trackGeo(new THREE.SphereGeometry(0.18, 18, 16)), nucleusMat);
    nuc.position.set(side * 0.72, 0.18, 0.26);
    pivot.add(nuc);
    registerPart(nuc, 'nucleus');
  };

  makeGuardCell(-1, leftGuardPivot);
  makeGuardCell(1, rightGuardPivot);

  anchorPositions.set('guard-cells', new THREE.Vector3(-1.05, -0.45, 0.45));
  anchorPositions.set('inner-wall', new THREE.Vector3(0.42, 0.55, 0.45));
  anchorPositions.set('chloroplasts', new THREE.Vector3(1.05, -0.58, 0.52));
  anchorPositions.set('nucleus', new THREE.Vector3(-0.92, 0.25, 0.5));

  let manualPhase: number | null = null;
  const applyStomaState = (openFactor: number) => {
    const spread = 0.06 + openFactor * 0.32;
    leftGuardPivot.position.x = -spread;
    rightGuardPivot.position.x = spread;
    leftGuardPivot.rotation.z = openFactor * 0.08;
    rightGuardPivot.rotation.z = -openFactor * 0.08;
  };
  applyStomaState(0.65);

  return ctx.finish(
    (elapsed) => {
      const openFactor = manualPhase !== null ? manualPhase : 0.5 + 0.5 * Math.sin(elapsed * 1.15);
      applyStomaState(openFactor);
    },
    {
      setPhase: (p) => {
        manualPhase = p;
        if (p !== null) applyStomaState(p);
      },
      explodeStrength: 0.78,
    }
  );
}

// ============================================================
// CLASS 11 — UNIT V (Ch. 17): SYNOVIAL JOINT (ARTICULATED CUTAWAY)
// ============================================================
export function buildSynovialJoint(): BuiltBioModel {
  const ctx = createModelContext();
  const { group, trackGeo, trackMat, registerPart, anchorPositions } = ctx;

  const boneMat = trackMat(physMat(0xefe6d5, { roughness: 0.52, clearcoat: 0.14, emissive: 0x242018, emissiveIntensity: 0.12 }));
  const marrowMat = trackMat(physMat(0xc4604f, { roughness: 0.58, emissive: 0x2e120d, emissiveIntensity: 0.16 }));
  const cartilageMat = trackMat(physMat(0x7cc0d8, { roughness: 0.22, clearcoat: 0.65, emissive: 0x102833, emissiveIntensity: 0.18 }));
  const fluidMat = trackMat(physMat(0xf0d68a, { transparent: true, opacity: 0.44, roughness: 0.22, depthWrite: false, emissive: 0x3b2f0e, emissiveIntensity: 0.18 }));
  const capsuleMat = trackMat(physMat(0xb87664, { transparent: true, opacity: 0.42, roughness: 0.46, depthWrite: false, side: THREE.DoubleSide }));
  const ligamentMat = trackMat(physMat(0xd4a373, { roughness: 0.42, emissive: 0x291c0e, emissiveIntensity: 0.15 }));

  // Upper Bone Shaft & Flared Epiphysis
  const upperShaft = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.68, 0.76, 1.55, 28)), boneMat);
  upperShaft.position.set(0, 1.95, 0);
  upperShaft.castShadow = true;
  group.add(upperShaft);
  registerPart(upperShaft, 'bones');

  const upperHead = new THREE.Mesh(trackGeo(new THREE.SphereGeometry(1.08, 32, 24)), boneMat);
  upperHead.scale.set(1.18, 0.78, 0.92);
  upperHead.position.set(0, 0.88, 0);
  upperHead.castShadow = true;
  group.add(upperHead);
  registerPart(upperHead, 'bones');

  // Red bone marrow window inside upper bone top
  const upperMarrow = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.36, 0.36, 0.12, 20)), marrowMat);
  upperMarrow.position.set(0, 2.71, 0);
  group.add(upperMarrow);
  registerPart(upperMarrow, 'bones');
  anchorPositions.set('bones', new THREE.Vector3(0.0, 2.1, 0.78));

  // Lower Bone Shaft & Flared Condyle
  const lowerShaft = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.76, 0.66, 1.55, 28)), boneMat);
  lowerShaft.position.set(0, -1.95, 0);
  lowerShaft.castShadow = true;
  group.add(lowerShaft);
  registerPart(lowerShaft, 'bones');

  const lowerHead = new THREE.Mesh(trackGeo(new THREE.SphereGeometry(1.08, 32, 24)), boneMat);
  lowerHead.scale.set(1.22, 0.74, 0.92);
  lowerHead.position.set(0, -0.92, 0);
  group.add(lowerHead);
  registerPart(lowerHead, 'bones');

  // Hyaline Articular Cartilage smooth blue caps facing cavity
  const topCart = new THREE.Mesh(trackGeo(new THREE.SphereGeometry(1.06, 32, 20, 0, Math.PI * 2, Math.PI * 0.52, Math.PI * 0.48)), cartilageMat);
  topCart.scale.set(1.18, 0.46, 0.92);
  topCart.position.set(0, 0.52, 0);
  group.add(topCart);
  registerPart(topCart, 'cartilage');

  const botCart = new THREE.Mesh(trackGeo(new THREE.SphereGeometry(1.08, 32, 20, 0, Math.PI * 2, 0, Math.PI * 0.45)), cartilageMat);
  botCart.scale.set(1.2, 0.42, 0.92);
  botCart.position.set(0, -0.56, 0);
  group.add(botCart);
  registerPart(botCart, 'cartilage');
  anchorPositions.set('cartilage', new THREE.Vector3(0.95, 0.35, 0.78));

  // Fluid-filled Synovial Cavity cushion
  const cavity = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(1.04, 1.08, 0.56, 32)), fluidMat);
  cavity.scale.set(1.12, 1, 0.85);
  cavity.position.set(0, -0.02, 0);
  group.add(cavity);
  registerPart(cavity, 'synovial-fluid');
  anchorPositions.set('synovial-fluid', new THREE.Vector3(0.0, 0.0, 0.98));

  // Cutaway Outer Fibrous Joint Capsule (rear 210° shell)
  const capsule = new THREE.Mesh(
    trackGeo(new THREE.CylinderGeometry(1.38, 1.38, 1.98, 36, 1, true, Math.PI * 0.36, Math.PI * 1.28)),
    capsuleMat
  );
  capsule.position.set(0, -0.02, 0);
  group.add(capsule);
  registerPart(capsule, 'capsule');
  anchorPositions.set('capsule', new THREE.Vector3(-1.12, 0.72, -0.78));

  // Paired Collateral Ligament bands stabilizing both sides
  for (const side of [-1, 1]) {
    const ligCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(side * 1.12, 1.28, 0.14),
      new THREE.Vector3(side * 1.46, 0.0, 0.16),
      new THREE.Vector3(side * 1.14, -1.28, 0.14),
    ]);
    const lig = new THREE.Mesh(trackGeo(new THREE.TubeGeometry(ligCurve, 24, 0.12, 12, false)), ligamentMat);
    lig.scale.set(0.65, 1, 1.55);
    group.add(lig);
    registerPart(lig, 'ligaments');
  }
  anchorPositions.set('ligaments', new THREE.Vector3(-1.46, -0.05, 0.48));

  return ctx.finish(undefined, { explodeStrength: 0.92 });
}

// ============================================================
// CLASS 11 — UNIT V (Ch. 19): HUMAN ENDOCRINE GLAND SYSTEM
// ============================================================
export function buildEndocrineSystem(): BuiltBioModel {
  const ctx = createModelContext();
  const { group, trackGeo, trackMat, registerPart, anchorPositions } = ctx;

  const bodyGlassMat = trackMat(
    physMat(0x7fb09d, {
      transparent: true,
      opacity: 0.2,
      roughness: 0.24,
      metalness: 0.05,
      depthWrite: false,
      side: THREE.FrontSide,
    })
  );
  const pituitaryMat = trackMat(physMat(0xe07a5f, { roughness: 0.28, clearcoat: 0.5, emissive: 0x3b1810, emissiveIntensity: 0.35 }));
  const thyroidMat = trackMat(physMat(0xd4a373, { roughness: 0.3, clearcoat: 0.45, emissive: 0x33220f, emissiveIntensity: 0.28 }));
  const thymusMat = trackMat(physMat(0x7ec4b0, { roughness: 0.34, emissive: 0x11332a, emissiveIntensity: 0.24 }));
  const adrenalMat = trackMat(physMat(0xe9c46a, { roughness: 0.28, clearcoat: 0.5, emissive: 0x3b2d0b, emissiveIntensity: 0.3 }));
  const pancreasMat = trackMat(physMat(0x9b86c7, { roughness: 0.32, emissive: 0x201933, emissiveIntensity: 0.24 }));
  const gonadMat = trackMat(physMat(0x5a8fbd, { roughness: 0.32, emissive: 0x102436, emissiveIntensity: 0.24 }));
  const kidneyMat = trackMat(stdMat(0x6e3a34, { roughness: 0.55, transparent: true, opacity: 0.55 }));

  // Translucent stylized human head + neck + torso silhouette
  const head = new THREE.Mesh(trackGeo(new THREE.SphereGeometry(0.68, 28, 22)), bodyGlassMat);
  head.scale.set(0.88, 1.05, 0.92);
  head.position.set(0, 2.35, 0);
  group.add(head);

  const neck = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.28, 0.34, 0.62, 20)), bodyGlassMat);
  neck.position.set(0, 1.52, 0);
  group.add(neck);

  const torso = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(1.18, 0.92, 2.95, 32)), bodyGlassMat);
  torso.scale.set(1.0, 1.0, 0.56);
  torso.position.set(0, -0.15, 0);
  group.add(torso);

  // Pineal & Pituitary glands inside cranial cavity
  const pituitary = new THREE.Mesh(trackGeo(new THREE.SphereGeometry(0.145, 20, 16)), pituitaryMat);
  pituitary.position.set(0, 2.25, 0.14);
  group.add(pituitary);
  registerPart(pituitary, 'pituitary');

  const pineal = new THREE.Mesh(trackGeo(new THREE.SphereGeometry(0.1, 16, 14)), pituitaryMat);
  pineal.position.set(0, 2.56, -0.12);
  group.add(pineal);
  registerPart(pineal, 'pituitary');
  anchorPositions.set('pituitary', new THREE.Vector3(0.45, 2.38, 0.32));

  // Butterfly-shaped Thyroid Gland in neck
  for (const side of [-1, 1]) {
    const lobe = new THREE.Mesh(trackGeo(new THREE.SphereGeometry(0.22, 20, 16)), thyroidMat);
    lobe.scale.set(0.75, 1.3, 0.72);
    lobe.position.set(side * 0.22, 1.48, 0.14);
    lobe.rotation.z = side * -0.18;
    group.add(lobe);
    registerPart(lobe, 'thyroid');
  }
  const isthmus = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.32, 0.1, 0.14)), thyroidMat);
  isthmus.position.set(0, 1.42, 0.18);
  group.add(isthmus);
  registerPart(isthmus, 'thyroid');
  anchorPositions.set('thyroid', new THREE.Vector3(-0.62, 1.48, 0.35));

  // Thymus gland behind upper sternum
  const thymus = new THREE.Mesh(trackGeo(new THREE.SphereGeometry(0.26, 20, 16)), thymusMat);
  thymus.scale.set(1.18, 0.85, 0.56);
  thymus.position.set(0, 0.85, 0.18);
  group.add(thymus);
  registerPart(thymus, 'thymus');
  anchorPositions.set('thymus', new THREE.Vector3(0.55, 0.85, 0.38));

  // Paired Kidneys + triangular golden Adrenal Gland caps
  for (const side of [-1, 1]) {
    const k = new THREE.Mesh(trackGeo(new THREE.SphereGeometry(0.26, 18, 14)), kidneyMat);
    k.scale.set(0.76, 1.18, 0.65);
    k.position.set(side * 0.44, -0.35, -0.06);
    group.add(k);

    const adr = new THREE.Mesh(trackGeo(new THREE.ConeGeometry(0.18, 0.22, 16)), adrenalMat);
    adr.position.set(side * 0.44, 0.02, 0.02);
    group.add(adr);
    registerPart(adr, 'adrenal');
  }
  anchorPositions.set('adrenal', new THREE.Vector3(-0.78, 0.04, 0.34));

  // Pancreas (Islets of Langerhans) positioned centrally
  const panc = new THREE.Mesh(trackGeo(new THREE.SphereGeometry(0.24, 20, 14)), pancreasMat);
  panc.scale.set(1.85, 0.48, 0.52);
  panc.position.set(0.14, -0.58, 0.18);
  panc.rotation.z = 0.16;
  group.add(panc);
  registerPart(panc, 'pancreas');
  anchorPositions.set('pancreas', new THREE.Vector3(0.84, -0.58, 0.36));

  // Gonads (Testes / Ovaries symbolic paired placement)
  for (const side of [-1, 1]) {
    const gonad = new THREE.Mesh(trackGeo(new THREE.SphereGeometry(0.17, 18, 14)), gonadMat);
    gonad.scale.set(1.05, 0.9, 0.78);
    gonad.position.set(side * 0.36, -1.32, 0.16);
    group.add(gonad);
    registerPart(gonad, 'gonads');
  }
  anchorPositions.set('gonads', new THREE.Vector3(0.68, -1.32, 0.36));

  return ctx.finish(undefined, { explodeStrength: 0.85 });
}
