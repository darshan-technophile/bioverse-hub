import * as THREE from 'three';
import {
  BuiltBioModel,
  createModelContext,
  createPentagonGeometry,
  physMat,
  stdMat
} from './modelUtils';

// ============================================================
// 1. DNA DOUBLE HELIX (B-form, Antiparallel Strands, A-T & G-C)
// ============================================================
export function buildDNA(): BuiltBioModel {
  const ctx = createModelContext();
  const { group, trackGeo, trackMat, registerPart, anchorPositions } = ctx;

  const baseCount = 14;
  const height = 6.2;
  const radius = 1.18;
  const turns = 1.42;
  const strandOffset = Math.PI * 0.88;

  const curvePtsA: THREE.Vector3[] = [];
  const curvePtsB: THREE.Vector3[] = [];
  for (let i = 0; i <= 90; i++) {
    const t = i / 90;
    const y = (t - 0.5) * height;
    const angle = t * turns * Math.PI * 2;
    curvePtsA.push(new THREE.Vector3(Math.cos(angle) * radius, y, Math.sin(angle) * radius));
    curvePtsB.push(new THREE.Vector3(Math.cos(angle + strandOffset) * radius, y, Math.sin(angle + strandOffset) * radius));
  }

  const backboneMatA = trackMat(physMat(0xd4a373, { roughness: 0.28, metalness: 0.32, clearcoat: 0.45, emissive: 0x3b2612, emissiveIntensity: 0.12 }));
  const backboneMatB = trackMat(physMat(0x6ba38a, { roughness: 0.32, metalness: 0.22, clearcoat: 0.4, emissive: 0x102e21, emissiveIntensity: 0.12 }));

  const backboneA = new THREE.Mesh(trackGeo(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(curvePtsA), 120, 0.085, 16, false)), backboneMatA);
  const backboneB = new THREE.Mesh(trackGeo(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(curvePtsB), 120, 0.085, 16, false)), backboneMatB);
  backboneA.castShadow = true;
  backboneB.castShadow = true;
  group.add(backboneA, backboneB);
  registerPart(backboneA, 'backbone');
  registerPart(backboneB, 'backbone');

  const phosphateGeo = trackGeo(new THREE.SphereGeometry(0.145, 20, 20));
  const phosphateMat = trackMat(stdMat(0x89c4ab, { roughness: 0.22, metalness: 0.38, emissive: 0x123026, emissiveIntensity: 0.18 }));
  const sugarGeo = trackGeo(createPentagonGeometry(0.155, 0.075));
  const sugarMat = trackMat(stdMat(0xd9a772, { roughness: 0.55, metalness: 0.1, emissive: 0x3b220c, emissiveIntensity: 0.1 }));

  const adenineMat = trackMat(physMat(0xe07a5f, { roughness: 0.34, emissive: 0x3b180e, emissiveIntensity: 0.14 }));
  const thymineMat = trackMat(physMat(0x4ea8a0, { roughness: 0.34, emissive: 0x0f2e2b, emissiveIntensity: 0.14 }));
  const guanineMat = trackMat(physMat(0xe9c46a, { roughness: 0.32, metalness: 0.12, emissive: 0x3b2c0d, emissiveIntensity: 0.14 }));
  const cytosineMat = trackMat(physMat(0x5a8fbd, { roughness: 0.34, emissive: 0x112538, emissiveIntensity: 0.14 }));
  const hBondMat = trackMat(stdMat(0xd7f2e8, { roughness: 0.25, emissive: 0x9de0c8, emissiveIntensity: 0.35, transparent: true, opacity: 0.88 }));

  const baseCylGeo = trackGeo(new THREE.CylinderGeometry(0.068, 0.068, 1.0, 14).rotateZ(Math.PI / 2));
  const hBondGeo = trackGeo(new THREE.CylinderGeometry(0.022, 0.022, 1.0, 10).rotateZ(Math.PI / 2));

  const sequence: Array<'AT' | 'TA' | 'GC' | 'CG'> = ['AT', 'GC', 'CG', 'TA', 'GC', 'AT', 'TA', 'GC', 'AT', 'CG', 'GC', 'TA', 'AT', 'CG'];
  const upAxis = new THREE.Vector3(0, 1, 0);
  const xAxis = new THREE.Vector3(1, 0, 0);
  const dirVec = new THREE.Vector3();
  const rungQuat = new THREE.Quaternion();

  for (let i = 0; i < baseCount; i++) {
    const t = (i + 0.5) / baseCount;
    const y = (t - 0.5) * height;
    const angle = t * turns * Math.PI * 2;
    const pA = new THREE.Vector3(Math.cos(angle) * radius, y, Math.sin(angle) * radius);
    const pB = new THREE.Vector3(Math.cos(angle + strandOffset) * radius, y, Math.sin(angle + strandOffset) * radius);

    const span = pA.distanceTo(pB);
    dirVec.subVectors(pB, pA).normalize();
    rungQuat.setFromUnitVectors(xAxis, dirVec);

    const phosA = new THREE.Mesh(phosphateGeo, phosphateMat);
    phosA.position.set(Math.cos(angle + 0.14) * (radius + 0.03), y + 0.17, Math.sin(angle + 0.14) * (radius + 0.03));
    const phosB = new THREE.Mesh(phosphateGeo, phosphateMat);
    phosB.position.set(Math.cos(angle + strandOffset + 0.14) * (radius + 0.03), y - 0.17, Math.sin(angle + strandOffset + 0.14) * (radius + 0.03));
    group.add(phosA, phosB);
    registerPart(phosA, 'phosphate');
    registerPart(phosB, 'phosphate');

    const sugarA = new THREE.Mesh(sugarGeo, sugarMat);
    sugarA.position.copy(pA).lerp(pB, 0.09);
    sugarA.lookAt(pB);
    const sugarB = new THREE.Mesh(sugarGeo, sugarMat);
    sugarB.position.copy(pB).lerp(pA, 0.09);
    sugarB.lookAt(pA);
    group.add(sugarA, sugarB);
    registerPart(sugarA, 'sugar');
    registerPart(sugarB, 'sugar');

    const code = sequence[i % sequence.length];
    const isAT = code === 'AT' || code === 'TA';
    const partId = isAT ? 'at-pair' : 'gc-pair';
    const leftPurine = code === 'AT' || code === 'GC';
    const leftMat = code === 'AT' ? adenineMat : code === 'TA' ? thymineMat : code === 'GC' ? guanineMat : cytosineMat;
    const rightMat = code === 'AT' ? thymineMat : code === 'TA' ? adenineMat : code === 'GC' ? cytosineMat : guanineMat;

    const innerLen = span * 0.74;
    const leftLen = leftPurine ? innerLen * 0.51 : innerLen * 0.34;
    const rightLen = leftPurine ? innerLen * 0.34 : innerLen * 0.51;

    const baseL = new THREE.Mesh(baseCylGeo, leftMat);
    baseL.position.copy(pA).lerp(pB, 0.13 + (leftLen / span) * 0.5);
    baseL.quaternion.copy(rungQuat);
    baseL.scale.set(leftLen, 1, 1);

    const baseR = new THREE.Mesh(baseCylGeo, rightMat);
    baseR.position.copy(pA).lerp(pB, 0.87 - (rightLen / span) * 0.5);
    baseR.quaternion.copy(rungQuat);
    baseR.scale.set(rightLen, 1, 1);

    group.add(baseL, baseR);
    registerPart(baseL, partId);
    registerPart(baseR, partId);

    const gapStartT = 0.13 + leftLen / span;
    const gapEndT = 0.87 - rightLen / span;
    const bondMid = new THREE.Vector3().lerpVectors(pA, pB, (gapStartT + gapEndT) * 0.5);
    const gapLen = Math.max(0.18, (gapEndT - gapStartT) * span);
    const perp = new THREE.Vector3().crossVectors(dirVec, upAxis).normalize();
    (isAT ? [-0.048, 0.048] : [-0.075, 0, 0.075]).forEach((off) => {
      const bond = new THREE.Mesh(hBondGeo, hBondMat);
      bond.position.copy(bondMid).addScaledVector(perp, off);
      bond.quaternion.copy(rungQuat);
      bond.scale.set(gapLen + 0.04, 1, 1);
      group.add(bond);
      registerPart(bond, 'hbonds');
    });

    if (i === 9) {
      anchorPositions.set('backbone', pA.clone());
      anchorPositions.set('phosphate', phosA.position.clone());
    }
    if (i === 8) {
      anchorPositions.set('at-pair', bondMid.clone().addScaledVector(dirVec, -0.35));
      anchorPositions.set('hbonds', bondMid.clone());
    }
    if (i === 4) anchorPositions.set('gc-pair', bondMid.clone().addScaledVector(dirVec, 0.32));
    if (i === 2) anchorPositions.set('sugar', sugarB.position.clone());
  }

  group.rotation.z = -0.1;
  return ctx.finish();
}

// ============================================================
// 2. BACTERIOPHAGE T4 (Icosahedral Head, Collar, Sheath, Baseplate, Tail Fibers)
// ============================================================
export function buildBacteriophage(): BuiltBioModel {
  const ctx = createModelContext();
  const { group, trackGeo, trackMat, registerPart, anchorPositions } = ctx;

  const capsidMat = trackMat(
    physMat(0x6ba38a, {
      roughness: 0.25,
      metalness: 0.28,
      transparent: true,
      opacity: 0.56,
      flatShading: true,
      side: THREE.DoubleSide,
      emissive: 0x0f2e21,
      emissiveIntensity: 0.18
    })
  );
  const wireMat = trackMat(stdMat(0x9be0c1, { wireframe: true, transparent: true, opacity: 0.35 }));
  const dnaMat = trackMat(physMat(0xe07a5f, { roughness: 0.32, emissive: 0x3b150c, emissiveIntensity: 0.28 }));
  const collarMat = trackMat(physMat(0xd4a373, { roughness: 0.3, metalness: 0.45, emissive: 0x362410, emissiveIntensity: 0.18 }));
  const sheathMat = trackMat(physMat(0x5a8fbd, { roughness: 0.32, metalness: 0.28, emissive: 0x0f2030, emissiveIntensity: 0.18 }));
  const baseMat = trackMat(physMat(0xe9c46a, { roughness: 0.3, metalness: 0.42, emissive: 0x36280a, emissiveIntensity: 0.2 }));
  const fiberMat = trackMat(stdMat(0xc78e56, { roughness: 0.4, metalness: 0.25, emissive: 0x2e1e0f, emissiveIntensity: 0.15 }));

  // Elongated Icosahedral Capsid Head
  const head = new THREE.Mesh(trackGeo(new THREE.IcosahedronGeometry(1.18, 0)), capsidMat);
  head.scale.set(0.95, 1.24, 0.95);
  head.position.y = 1.65;
  head.renderOrder = 4;
  group.add(head);
  registerPart(head, 'capsid');

  const headWire = new THREE.Mesh(trackGeo(new THREE.IcosahedronGeometry(1.195, 0)), wireMat);
  headWire.scale.set(0.95, 1.24, 0.95);
  headWire.position.y = 1.65;
  group.add(headWire);
  anchorPositions.set('capsid', new THREE.Vector3(0.98, 2.35, 0.45));

  // Coiled Viral DNA clearly visible inside translucent head
  const dna = new THREE.Mesh(trackGeo(new THREE.TorusKnotGeometry(0.48, 0.068, 84, 10, 3, 5)), dnaMat);
  dna.scale.set(1.0, 1.38, 1.0);
  dna.position.y = 1.65;
  group.add(dna);
  registerPart(dna, 'viral-dna');
  anchorPositions.set('viral-dna', new THREE.Vector3(0.0, 1.68, 0.72));

  // Neck & flanged Collar
  const neck = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.26, 0.26, 0.42, 16)), collarMat);
  neck.position.y = 0.22;
  const collar = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.55, 0.55, 0.12, 6)), collarMat);
  collar.position.y = 0.15;
  group.add(neck, collar);
  registerPart(neck, 'collar');
  registerPart(collar, 'collar');
  anchorPositions.set('collar', new THREE.Vector3(0.56, 0.18, 0.25));

  // Stacked contractile helical Tail Sheath rings
  const ringGeo = trackGeo(new THREE.TorusGeometry(0.32, 0.072, 10, 24));
  for (let i = 0; i < 10; i++) {
    const r = new THREE.Mesh(ringGeo, sheathMat);
    r.rotation.x = Math.PI / 2;
    r.position.y = -0.04 - i * 0.16;
    group.add(r);
    registerPart(r, 'sheath');
  }
  const innerTube = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.14, 0.14, 1.7, 14)), collarMat);
  innerTube.position.y = -0.8;
  group.add(innerTube);
  anchorPositions.set('sheath', new THREE.Vector3(0.45, -0.78, 0.35));

  // Hexagonal Base Plate & 6 short landing pins
  const plate = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.68, 0.68, 0.18, 6)), baseMat);
  plate.position.y = -1.68;
  group.add(plate);
  registerPart(plate, 'baseplate');

  const pinGeo = trackGeo(new THREE.ConeGeometry(0.06, 0.28, 8));
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const pin = new THREE.Mesh(pinGeo, baseMat);
    pin.position.set(Math.cos(a) * 0.56, -1.9, Math.sin(a) * 0.56);
    pin.rotation.x = Math.PI;
    group.add(pin);
    registerPart(pin, 'baseplate');
  }
  anchorPositions.set('baseplate', new THREE.Vector3(0.68, -1.72, 0.32));

  // 6 Jointed Spider-like Tail Fibers
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2 + 0.25;
    const p0 = new THREE.Vector3(Math.cos(a) * 0.58, -1.68, Math.sin(a) * 0.58);
    const knee = new THREE.Vector3(Math.cos(a) * 1.48, -1.12, Math.sin(a) * 1.48);
    const foot = new THREE.Vector3(Math.cos(a) * 1.98, -2.52, Math.sin(a) * 1.98);
    const f = new THREE.Mesh(
      trackGeo(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([p0, knee, foot]), 24, 0.048, 8, false)),
      fiberMat
    );
    f.castShadow = true;
    group.add(f);
    registerPart(f, 'fibers');

    const pad = new THREE.Mesh(trackGeo(new THREE.SphereGeometry(0.08, 10, 10)), fiberMat);
    pad.position.copy(foot);
    group.add(pad);
    registerPart(pad, 'fibers');
  }
  anchorPositions.set('fibers', new THREE.Vector3(1.55, -1.18, 0.65));

  return ctx.finish();
}

// ============================================================
// 3. ANTIBODY MOLECULE / IMMUNOGLOBULIN (Y-Shaped H2L2)
// ============================================================
export function buildAntibody(): BuiltBioModel {
  const ctx = createModelContext();
  const { group, trackGeo, trackMat, registerPart, anchorPositions } = ctx;

  const heavyMat = trackMat(physMat(0x4e8f85, { roughness: 0.32, clearcoat: 0.45, emissive: 0x0f2d28, emissiveIntensity: 0.16 }));
  const fcMat = trackMat(physMat(0x6ba38a, { roughness: 0.35, clearcoat: 0.4, emissive: 0x102e20, emissiveIntensity: 0.16 }));
  const lightMat = trackMat(physMat(0xd4a373, { roughness: 0.32, clearcoat: 0.45, emissive: 0x36220c, emissiveIntensity: 0.18 }));
  const bondMat = trackMat(physMat(0xe9c46a, { roughness: 0.25, metalness: 0.55, emissive: 0x3b2c0d, emissiveIntensity: 0.25 }));
  const tipMat = trackMat(physMat(0xe07a5f, { roughness: 0.3, clearcoat: 0.5, emissive: 0x3b150c, emissiveIntensity: 0.24 }));

  const segGeo = trackGeo(new THREE.CapsuleGeometry(0.24, 0.62, 10, 18));

  // Two symmetric Heavy Chains (stem Fc region + diverging upper Fab arms)
  [-1, 1].forEach((dir) => {
    // Constant Fc stem domains (bottom two segments)
    const fc1 = new THREE.Mesh(segGeo, fcMat);
    fc1.position.set(dir * 0.36, -1.65, 0);
    const fc2 = new THREE.Mesh(segGeo, fcMat);
    fc2.position.set(dir * 0.36, -0.58, 0);
    group.add(fc1, fc2);
    registerPart(fc1, 'fc-stem');
    registerPart(fc2, 'fc-stem');

    // Upper diverging Heavy arm domains
    const arm1 = new THREE.Mesh(segGeo, heavyMat);
    arm1.position.set(dir * 0.72, 0.48, 0);
    arm1.rotation.z = dir * -0.58;
    const arm2 = new THREE.Mesh(segGeo, heavyMat);
    arm2.position.set(dir * 1.28, 1.38, 0);
    arm2.rotation.z = dir * -0.58;
    group.add(arm1, arm2);
    registerPart(arm1, 'heavy');
    registerPart(arm2, 'heavy');

    // Light chain paired neatly on the outer flank of each Fab arm
    const lc1 = new THREE.Mesh(segGeo, lightMat);
    lc1.position.set(dir * 1.26, 0.14, 0);
    lc1.rotation.z = dir * -0.58;
    const lc2 = new THREE.Mesh(segGeo, lightMat);
    lc2.position.set(dir * 1.82, 1.04, 0);
    lc2.rotation.z = dir * -0.58;
    group.add(lc1, lc2);
    registerPart(lc1, 'light');
    registerPart(lc2, 'light');

    // Disulfide bond linking Light & Heavy chain
    const sBond = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.055, 0.055, 0.45, 10).rotateZ(Math.PI / 2)), bondMat);
    sBond.position.set(dir * 1.02, 0.32, 0);
    sBond.rotation.z = dir * -0.58;
    group.add(sBond);
    registerPart(sBond, 'disulfide');

    // Antigen-binding paratope cap + small docked foreign antigen sphere
    const paratope = new THREE.Mesh(trackGeo(new THREE.TorusGeometry(0.28, 0.1, 10, 20, Math.PI)), tipMat);
    paratope.position.set(dir * 1.88, 1.72, 0);
    paratope.rotation.z = dir * -0.58 + Math.PI;
    group.add(paratope);
    registerPart(paratope, 'paratope');

    const antigen = new THREE.Mesh(trackGeo(new THREE.IcosahedronGeometry(0.24, 1)), tipMat);
    antigen.position.set(dir * 2.08, 2.05, 0);
    group.add(antigen);
    registerPart(antigen, 'paratope');
  });

  // Central Hinge Disulfide Bridges connecting both Heavy chains
  [0.08, -0.14].forEach((hy) => {
    const bridge = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.055, 0.055, 0.72, 10).rotateZ(Math.PI / 2)), bondMat);
    bridge.position.set(0, hy, 0);
    group.add(bridge);
    registerPart(bridge, 'disulfide');
  });

  anchorPositions.set('fc-stem', new THREE.Vector3(0.42, -1.52, 0.35));
  anchorPositions.set('heavy', new THREE.Vector3(0.76, 0.85, 0.35));
  anchorPositions.set('light', new THREE.Vector3(-1.85, 1.05, 0.35));
  anchorPositions.set('disulfide', new THREE.Vector3(0.0, 0.12, 0.32));
  anchorPositions.set('paratope', new THREE.Vector3(2.08, 2.18, 0.32));

  return ctx.finish();
}

// ============================================================
// 4. ANATROPOUS OVULE & 7-CELLED, 8-NUCLEATE EMBRYO SAC
// ============================================================
export function buildAnatropousOvule(): BuiltBioModel {
  const ctx = createModelContext();
  const { group, trackGeo, trackMat, registerPart, anchorPositions } = ctx;

  const funicleMat = trackMat(stdMat(0x73a892, { roughness: 0.45, emissive: 0x132b20, emissiveIntensity: 0.16 }));
  const outerIntMat = trackMat(physMat(0xd4a373, { roughness: 0.4, side: THREE.DoubleSide, emissive: 0x33200f, emissiveIntensity: 0.14 }));
  const innerIntMat = trackMat(physMat(0xc08a58, { roughness: 0.42, side: THREE.DoubleSide, emissive: 0x2b1a0c, emissiveIntensity: 0.14 }));
  const sacMat = trackMat(physMat(0xf5e9d3, { roughness: 0.25, transparent: true, opacity: 0.34, depthWrite: false, side: THREE.DoubleSide }));
  const antiMat = trackMat(physMat(0x5a8fbd, { roughness: 0.32, emissive: 0x0e1f30, emissiveIntensity: 0.22 }));
  const polarMat = trackMat(physMat(0x8d7bb8, { roughness: 0.32, emissive: 0x1f1733, emissiveIntensity: 0.24 }));
  const eggMat = trackMat(physMat(0xe07a5f, { roughness: 0.3, emissive: 0x38150c, emissiveIntensity: 0.26 }));
  const nucMat = trackMat(stdMat(0x284d3b, { roughness: 0.5, transparent: true, opacity: 0.4 }));

  // Curved Funicle stalk inverted 180 degrees along left flank
  const funPts = [
    new THREE.Vector3(-1.82, -2.35, 0),
    new THREE.Vector3(-1.62, -0.85, 0),
    new THREE.Vector3(-1.52, 0.95, 0),
    new THREE.Vector3(-0.75, 1.92, 0),
    new THREE.Vector3(0.0, 2.02, 0)
  ];
  const funicle = new THREE.Mesh(trackGeo(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(funPts), 48, 0.26, 14, false)), funicleMat);
  group.add(funicle);
  registerPart(funicle, 'funicle');
  anchorPositions.set('funicle', new THREE.Vector3(-1.72, -1.02, 0.38));

  // Cutaway Outer & Inner Integuments leaving open Micropyle at bottom!
  const outerShell = new THREE.Mesh(
    trackGeo(new THREE.SphereGeometry(1.52, 36, 26, Math.PI * 0.92, Math.PI * 1.16, 0, Math.PI * 0.88)),
    outerIntMat
  );
  outerShell.scale.set(0.95, 1.32, 0.9);
  outerShell.rotation.y = Math.PI * 0.5;
  group.add(outerShell);
  registerPart(outerShell, 'integuments');

  const innerShell = new THREE.Mesh(
    trackGeo(new THREE.SphereGeometry(1.28, 32, 24, Math.PI * 0.95, Math.PI * 1.1, 0, Math.PI * 0.88)),
    innerIntMat
  );
  innerShell.scale.set(0.95, 1.32, 0.9);
  innerShell.rotation.y = Math.PI * 0.5;
  group.add(innerShell);
  registerPart(innerShell, 'integuments');
  anchorPositions.set('integuments', new THREE.Vector3(1.5, 0.72, 0.2));

  // Micropyle opening ring at bottom apex
  const microRing = new THREE.Mesh(trackGeo(new THREE.TorusGeometry(0.28, 0.08, 10, 24)), trackMat(stdMat(0xe9c46a, { roughness: 0.35 })));
  microRing.rotation.x = Math.PI / 2;
  microRing.position.set(0, -1.86, 0.05);
  group.add(microRing);
  registerPart(microRing, 'micropyle');
  anchorPositions.set('micropyle', new THREE.Vector3(0.0, -1.96, 0.4));

  // Embryo Sac oval cavity
  const sac = new THREE.Mesh(trackGeo(new THREE.SphereGeometry(0.86, 28, 22)), sacMat);
  sac.scale.set(0.88, 1.55, 0.65);
  sac.renderOrder = 6;
  group.add(sac);

  // Subtle nucellus cushion layer
  const nuc = new THREE.Mesh(trackGeo(new THREE.SphereGeometry(1.06, 24, 20, Math.PI, Math.PI)), nucMat);
  nuc.scale.set(0.9, 1.4, 0.75);
  group.add(nuc);

  // 3 Antipodal Cells at upper Chalazal end
  const cellGeo = trackGeo(new THREE.SphereGeometry(0.21, 18, 16));
  [[-0.28, 0.92, 0.06], [0, 1.04, 0.06], [0.28, 0.92, 0.06]].forEach(([x, y, z]) => {
    const a = new THREE.Mesh(cellGeo, antiMat);
    a.position.set(x, y, z);
    group.add(a);
    registerPart(a, 'antipodals');
  });
  anchorPositions.set('antipodals', new THREE.Vector3(0.0, 1.18, 0.36));

  // Central Cell with 2 Polar Nuclei
  [[-0.18, 0.05, 0.06], [0.18, 0.05, 0.06]].forEach(([x, y, z]) => {
    const p = new THREE.Mesh(trackGeo(new THREE.SphereGeometry(0.2, 18, 16)), polarMat);
    p.position.set(x, y, z);
    group.add(p);
    registerPart(p, 'polar');
  });
  anchorPositions.set('polar', new THREE.Vector3(0.0, 0.12, 0.42));

  // Egg Apparatus at lower Micropylar end (1 larger Egg + 2 Synergids)
  const egg = new THREE.Mesh(trackGeo(new THREE.SphereGeometry(0.26, 20, 18)), eggMat);
  egg.position.set(0, -0.78, 0.1);
  group.add(egg);
  registerPart(egg, 'egg-apparatus');

  const synGeo = trackGeo(new THREE.SphereGeometry(0.19, 16, 14));
  const synMat = trackMat(physMat(0xe8a87c, { roughness: 0.34, emissive: 0x331f11, emissiveIntensity: 0.22 }));
  [-0.28, 0.28].forEach((sx) => {
    const syn = new THREE.Mesh(synGeo, synMat);
    syn.position.set(sx, -0.96, 0.05);
    group.add(syn);
    registerPart(syn, 'egg-apparatus');
  });
  anchorPositions.set('egg-apparatus', new THREE.Vector3(0.0, -0.96, 0.42));

  return ctx.finish();
}

// ============================================================
// 5. HUMAN SPERM (Acrosome, Head/Nucleus, Neck, Middle Piece, Tail)
// ============================================================
export function buildHumanSperm(): BuiltBioModel {
  const ctx = createModelContext();
  const { group, trackGeo, trackMat, registerPart, anchorPositions } = ctx;

  const acrosomeMat = trackMat(physMat(0xe07a5f, { roughness: 0.28, clearcoat: 0.58, emissive: 0x3b150c, emissiveIntensity: 0.22 }));
  const headMat = trackMat(physMat(0x6c6ea0, { roughness: 0.32, clearcoat: 0.45, emissive: 0x1a1a38, emissiveIntensity: 0.22 }));
  const neckMat = trackMat(stdMat(0xd4a373, { roughness: 0.4, emissive: 0x33200f, emissiveIntensity: 0.18 }));
  const midMat = trackMat(physMat(0xe9c46a, { roughness: 0.3, metalness: 0.2, emissive: 0x3b2c0d, emissiveIntensity: 0.22 }));
  const tailMat = trackMat(physMat(0x7fb8a0, { roughness: 0.35, clearcoat: 0.3, emissive: 0x123026, emissiveIntensity: 0.18 }));

  // Flattened oval head + haploid nucleus
  const head = new THREE.Mesh(trackGeo(new THREE.SphereGeometry(0.68, 28, 22)), headMat);
  head.scale.set(1.28, 0.78, 0.52);
  head.position.set(-2.15, 0, 0);
  head.castShadow = true;
  group.add(head);
  registerPart(head, 'nucleus');
  anchorPositions.set('nucleus', new THREE.Vector3(-2.1, 0.62, 0.25));

  // Anterior helmet-like Acrosome cap covering front tip
  const acrosome = new THREE.Mesh(
    trackGeo(new THREE.SphereGeometry(0.71, 24, 20, Math.PI * 0.5, Math.PI, Math.PI * 0.08, Math.PI * 0.84)),
    acrosomeMat
  );
  acrosome.scale.set(1.32, 0.81, 0.55);
  acrosome.position.set(-2.22, 0, 0);
  group.add(acrosome);
  registerPart(acrosome, 'acrosome');
  anchorPositions.set('acrosome', new THREE.Vector3(-2.95, 0.32, 0.25));

  // Short Neck & Centriole collar
  const neck = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.18, 0.21, 0.36, 16).rotateZ(Math.PI / 2)), neckMat);
  neck.position.set(-1.18, 0, 0);
  group.add(neck);
  registerPart(neck, 'neck');
  anchorPositions.set('neck', new THREE.Vector3(-1.18, 0.35, 0.22));

  // Middle Piece packed with spiral coiled mitochondria
  const core = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.16, 0.12, 1.38, 16).rotateZ(Math.PI / 2)), neckMat);
  core.position.set(-0.34, 0, 0);
  group.add(core);

  const spiralPts: THREE.Vector3[] = [];
  for (let i = 0; i <= 72; i++) {
    const t = i / 72;
    const x = -0.96 + t * 1.24;
    const r = 0.24 - t * 0.04;
    const ang = t * Math.PI * 10;
    spiralPts.push(new THREE.Vector3(x, Math.sin(ang) * r, Math.cos(ang) * r));
  }
  const spiral = new THREE.Mesh(
    trackGeo(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(spiralPts), 96, 0.068, 10, false)),
    midMat
  );
  group.add(spiral);
  registerPart(spiral, 'middle-piece');
  anchorPositions.set('middle-piece', new THREE.Vector3(-0.32, 0.38, 0.28));

  // Gently undulating flagellum Tail segments
  const tailSegments = 16;
  const tailMeshes: THREE.Mesh[] = [];
  const segLen = 0.24;
  for (let i = 0; i < tailSegments; i++) {
    const r = Math.max(0.025, 0.095 - i * 0.0046);
    const geo = trackGeo(new THREE.CapsuleGeometry(r, segLen, 6, 10).rotateZ(Math.PI / 2));
    const m = new THREE.Mesh(geo, tailMat);
    m.position.set(0.4 + i * segLen * 0.92, 0, 0);
    group.add(m);
    registerPart(m, 'tail');
    tailMeshes.push(m);
  }
  anchorPositions.set('tail', new THREE.Vector3(2.45, 0.35, 0.2));

  return ctx.finish((elapsed) => {
    tailMeshes.forEach((m, i) => {
      const f = (i + 1) / tailSegments;
      const amp = 0.06 + f * 0.44;
      const phase = elapsed * 4.5 - i * 0.48;
      m.position.y = Math.sin(phase) * amp;
      m.rotation.z = Math.cos(phase) * amp * 0.65;
    });
  });
}

// ============================================================
// 6. pBR322 PLASMID CLONING VECTOR (ori, ampR, tetR, rop, restriction sites)
// ============================================================
export function buildPlasmidVector(): BuiltBioModel {
  const ctx = createModelContext();
  const { group, trackGeo, trackMat, registerPart, anchorPositions } = ctx;

  const ringR = 2.05;
  const tubeR = 0.145;

  const backboneMat = trackMat(physMat(0xd4a373, { roughness: 0.32, metalness: 0.3, emissive: 0x2e1e0f, emissiveIntensity: 0.14 }));
  const ampMat = trackMat(physMat(0xe07a5f, { roughness: 0.28, clearcoat: 0.45, emissive: 0x3b150c, emissiveIntensity: 0.24 }));
  const tetMat = trackMat(physMat(0x5a8fbd, { roughness: 0.28, clearcoat: 0.45, emissive: 0x0e1f30, emissiveIntensity: 0.24 }));
  const oriMat = trackMat(physMat(0xe9c46a, { roughness: 0.26, metalness: 0.35, emissive: 0x3b2c0d, emissiveIntensity: 0.26 }));
  const ropMat = trackMat(physMat(0x84b09a, { roughness: 0.3, emissive: 0x132b20, emissiveIntensity: 0.22 }));
  const siteMat = trackMat(physMat(0xf5e9d3, { roughness: 0.24, metalness: 0.45, emissive: 0x45351e, emissiveIntensity: 0.28 }));

  // Main double-ring circular DNA backbone
  const mainRing = new THREE.Mesh(trackGeo(new THREE.TorusGeometry(ringR, tubeR * 0.68, 16, 84)), backboneMat);
  group.add(mainRing);
  registerPart(mainRing, 'restriction');

  // Subtle concentric inner complementary strand ring
  const innerRing = new THREE.Mesh(trackGeo(new THREE.TorusGeometry(ringR - 0.18, tubeR * 0.24, 10, 72)), backboneMat);
  group.add(innerRing);

  const addArc = (startAngle: number, arcLen: number, mat: THREE.Material, partId: string) => {
    const arc = new THREE.Mesh(trackGeo(new THREE.TorusGeometry(ringR, tubeR * 1.18, 16, 42, arcLen)), mat);
    arc.rotation.z = startAngle;
    group.add(arc);
    registerPart(arc, partId);
  };

  // Classic pBR322 colored functional gene arcs
  addArc(Math.PI * 0.62, Math.PI * 0.46, ampMat, 'ampr'); // Left-upper: ampR
  addArc(-Math.PI * 0.08, Math.PI * 0.44, tetMat, 'tetr'); // Right-upper: tetR
  addArc(Math.PI * 1.24, Math.PI * 0.24, oriMat, 'ori'); // Bottom-left: ori
  addArc(Math.PI * 1.56, Math.PI * 0.28, ropMat, 'rop'); // Bottom-right: rop

  // Restriction enzyme site markers protruding radially
  const markerGeo = trackGeo(new THREE.BoxGeometry(0.14, 0.56, 0.22));
  const capGeo = trackGeo(new THREE.SphereGeometry(0.13, 14, 14));
  const siteAngles = [
    Math.PI * 0.52, // EcoRI
    Math.PI * 0.42, // ClaI / HindIII
    Math.PI * 0.28, // BamHI (inside tetR)
    Math.PI * 0.1,  // SalI (inside tetR)
    Math.PI * 0.88, // PstI (inside ampR)
    Math.PI * 0.72, // PvuI (inside ampR)
    Math.PI * 1.72  // PvuII (inside rop)
  ];
  siteAngles.forEach((a) => {
    const m = new THREE.Mesh(markerGeo, siteMat);
    m.position.set(Math.cos(a) * (ringR + 0.18), Math.sin(a) * (ringR + 0.18), 0);
    m.rotation.z = a - Math.PI / 2;
    group.add(m);
    registerPart(m, 'restriction');

    const tip = new THREE.Mesh(capGeo, siteMat);
    tip.position.set(Math.cos(a) * (ringR + 0.48), Math.sin(a) * (ringR + 0.48), 0);
    group.add(tip);
    registerPart(tip, 'restriction');
  });

  // Slight editorial tilt
  group.rotation.x = -0.35;

  anchorPositions.set('ampr', new THREE.Vector3(-1.95, 0.85, 0.25));
  anchorPositions.set('tetr', new THREE.Vector3(1.92, 0.82, 0.25));
  anchorPositions.set('ori', new THREE.Vector3(-1.05, -1.78, 0.25));
  anchorPositions.set('rop', new THREE.Vector3(1.08, -1.75, 0.25));
  anchorPositions.set('restriction', new THREE.Vector3(0.05, 2.48, 0.25));

  return ctx.finish();
}
