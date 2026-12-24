import * as THREE from 'three';
import {
  BuiltBioModel,
  createHexagonRingGeometry,
  createModelContext,
  physMat,
  stdMat
} from './modelUtils';

// ============================================================
// 1. EUKARYOTIC ANIMAL CELL (Cutaway Membrane + Organelles)
// ============================================================
export function buildAnimalCell(): BuiltBioModel {
  const ctx = createModelContext();
  const { group, trackGeo, trackMat, registerPart, anchorPositions, clickableMeshes, highlightMap } = ctx;

  const cellRadius = 2.6;
  const membraneMat = trackMat(
    physMat(0x7fb8a0, {
      roughness: 0.25,
      metalness: 0.04,
      transparent: true,
      opacity: 0.28,
      clearcoat: 0.85,
      side: THREE.DoubleSide,
      depthWrite: false,
      emissive: 0x16382b,
      emissiveIntensity: 0.15
    })
  );

  const membraneShell = new THREE.Mesh(
    trackGeo(new THREE.SphereGeometry(cellRadius, 48, 36, 0, Math.PI * 2, Math.PI * 0.36, Math.PI * 0.64)),
    membraneMat
  );
  membraneShell.renderOrder = 2;
  group.add(membraneShell);
  registerPart(membraneShell, 'membrane');

  const rimY = Math.cos(Math.PI * 0.36) * cellRadius;
  const rimR = Math.sin(Math.PI * 0.36) * cellRadius;
  const rimGeo = trackGeo(new THREE.TorusGeometry(rimR, 0.075, 16, 72));
  rimGeo.rotateX(Math.PI / 2);
  const rimMat = trackMat(stdMat(0xa6d8c3, { roughness: 0.38, metalness: 0.12, emissive: 0x1d4736, emissiveIntensity: 0.2 }));
  const membraneRim = new THREE.Mesh(rimGeo, rimMat);
  membraneRim.position.y = rimY;
  group.add(membraneRim);
  registerPart(membraneRim, 'membrane');

  const domeCap = new THREE.Mesh(
    trackGeo(new THREE.SphereGeometry(cellRadius, 40, 24, 0, Math.PI * 2, 0, Math.PI * 0.36)),
    trackMat(physMat(0x9ad1b9, { roughness: 0.18, transparent: true, opacity: 0.09, depthWrite: false }))
  );
  domeCap.renderOrder = 10;
  group.add(domeCap);

  const cytosolDisk = new THREE.Mesh(
    trackGeo(new THREE.CircleGeometry(rimR - 0.04, 48).rotateX(-Math.PI / 2)),
    trackMat(stdMat(0x204d3b, { roughness: 0.85, transparent: true, opacity: 0.42, depthWrite: false }))
  );
  cytosolDisk.position.y = rimY - 0.06;
  cytosolDisk.renderOrder = 0;
  group.add(cytosolDisk);

  const channelGeo = trackGeo(new THREE.CylinderGeometry(0.055, 0.055, 0.24, 12));
  const channelMat = trackMat(stdMat(0xd4a373, { roughness: 0.4, metalness: 0.25 }));
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + 0.3;
    const ch = new THREE.Mesh(channelGeo, channelMat);
    ch.position.set(Math.cos(a) * rimR, rimY, Math.sin(a) * rimR);
    ch.lookAt(0, 0, 0);
    ch.rotateX(Math.PI / 2);
    group.add(ch);
    registerPart(ch, 'membrane');
  }
  anchorPositions.set('membrane', new THREE.Vector3(rimR * 0.85, rimY + 0.12, rimR * 0.5));

  // Cutaway Nucleus + Pores + Nucleolus
  const nucleusGroup = new THREE.Group();
  nucleusGroup.position.set(-0.28, 0.08, -0.35);
  group.add(nucleusGroup);

  const nucRadius = 0.84;
  const nucMat = trackMat(physMat(0x6c6ea0, { roughness: 0.42, side: THREE.DoubleSide, emissive: 0x1c1c38, emissiveIntensity: 0.18 }));
  const nucShell = new THREE.Mesh(
    trackGeo(new THREE.SphereGeometry(nucRadius, 36, 28, Math.PI * 0.42, Math.PI * 1.56, 0, Math.PI)),
    nucMat
  );
  nucShell.rotation.y = -Math.PI * 0.15;
  nucShell.castShadow = true;
  nucleusGroup.add(nucShell);
  registerPart(nucShell, 'nucleus');

  const poreInst = new THREE.InstancedMesh(
    trackGeo(new THREE.TorusGeometry(0.052, 0.018, 8, 14)),
    trackMat(stdMat(0xb1b4e0, { roughness: 0.35, metalness: 0.2 })),
    26
  );
  const dummy = new THREE.Object3D();
  let placed = 0;
  for (let i = 0; i < 40 && placed < 26; i++) {
    const phi = Math.acos(1 - (2 * (i + 0.5)) / 40);
    const theta = Math.PI * (1 + Math.sqrt(5)) * i;
    const x = Math.sin(phi) * Math.cos(theta);
    const y = Math.cos(phi);
    const z = Math.sin(phi) * Math.sin(theta);
    if (z > 0.35 && x > -0.25 && y > -0.15) continue;
    dummy.position.set(x * (nucRadius + 0.012), y * (nucRadius + 0.012), z * (nucRadius + 0.012));
    dummy.lookAt(x * 3, y * 3, z * 3);
    dummy.updateMatrix();
    poreInst.setMatrixAt(placed++, dummy.matrix);
  }
  poreInst.count = placed;
  poreInst.instanceMatrix.needsUpdate = true;
  poreInst.computeBoundingSphere();
  nucleusGroup.add(poreInst);
  anchorPositions.set('nucleus', nucleusGroup.position.clone().add(new THREE.Vector3(-0.25, 0.92, 0.1)));

  const nucleolus = new THREE.Mesh(
    trackGeo(new THREE.SphereGeometry(0.32, 28, 28)),
    trackMat(physMat(0xe07a5f, { roughness: 0.3, clearcoat: 0.5, emissive: 0x4f1e10, emissiveIntensity: 0.28 }))
  );
  nucleolus.position.set(0.02, 0.06, 0.04);
  nucleusGroup.add(nucleolus);
  registerPart(nucleolus, 'nucleolus');
  anchorPositions.set('nucleolus', nucleusGroup.position.clone().add(new THREE.Vector3(0.24, 0.22, 0.35)));

  // Rough ER + bound ribosome collection
  const rerMat = trackMat(stdMat(0x4e8f85, { roughness: 0.52, side: THREE.DoubleSide, emissive: 0x0f2d28, emissiveIntensity: 0.15 }));
  const rerGroup = new THREE.Group();
  rerGroup.position.set(-0.28, -0.02, -0.35);
  group.add(rerGroup);

  const boundRiboPts: THREE.Vector3[] = [];
  [1.06, 1.24, 1.42].forEach((r, idx) => {
    const startAng = Math.PI * 0.55 + idx * 0.08;
    const arcLen = Math.PI * 0.95 - idx * 0.08;
    const tubePts: THREE.Vector3[] = [];
    for (let s = 0; s <= 20; s++) {
      const a = startAng + (s / 20) * arcLen;
      const yWave = Math.sin(s * 0.65 + idx * 1.1) * 0.14 + (idx - 1) * 0.2;
      tubePts.push(new THREE.Vector3(Math.cos(a) * r, yWave, Math.sin(a) * r));
    }
    const erMesh = new THREE.Mesh(
      trackGeo(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(tubePts), 42, 0.095, 14, false)),
      rerMat
    );
    erMesh.scale.y = 1.65;
    rerGroup.add(erMesh);
    registerPart(erMesh, 'rough-er');
    for (let s = 1; s < 20; s += 2) {
      const pt = tubePts[s];
      boundRiboPts.push(new THREE.Vector3(pt.x * 1.045, pt.y * 1.65 + 0.09, pt.z * 1.045));
    }
  });
  anchorPositions.set('rough-er', new THREE.Vector3(-1.32, 0.35, 0.58));

  // Smooth ER
  const serMat = trackMat(stdMat(0x84b09a, { roughness: 0.42, emissive: 0x152b20, emissiveIntensity: 0.14 }));
  [
    [new THREE.Vector3(-1.25, -0.32, 0.65), new THREE.Vector3(-1.55, -0.25, 0.92), new THREE.Vector3(-1.42, -0.58, 1.15), new THREE.Vector3(-1.12, -0.72, 1.32)],
    [new THREE.Vector3(-1.5, -0.28, 0.9), new THREE.Vector3(-1.72, -0.55, 0.72), new THREE.Vector3(-1.62, -0.82, 0.95)]
  ].forEach((pts) => {
    const m = new THREE.Mesh(trackGeo(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 28, 0.068, 12, false)), serMat);
    group.add(m);
    registerPart(m, 'smooth-er');
  });
  anchorPositions.set('smooth-er', new THREE.Vector3(-1.55, -0.45, 1.02));

  // Golgi Apparatus
  const golgiGroup = new THREE.Group();
  golgiGroup.position.set(1.02, 0.34, 0.62);
  golgiGroup.rotation.set(0.28, -0.65, -0.35);
  group.add(golgiGroup);
  const golgiMat = trackMat(physMat(0xe9c46a, { roughness: 0.36, metalness: 0.14, emissive: 0x3b2c0d, emissiveIntensity: 0.16 }));
  for (let i = 0; i < 5; i++) {
    const offset = (i - 2) * 0.14;
    const widthScale = 1 - Math.abs(i - 2) * 0.14;
    const arcPts: THREE.Vector3[] = [];
    for (let s = 0; s <= 12; s++) {
      const u = s / 12 - 0.5;
      arcPts.push(new THREE.Vector3(u * 0.92 * widthScale, Math.cos(u * Math.PI) * 0.16 + offset, u * u * 0.25));
    }
    const sac = new THREE.Mesh(trackGeo(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(arcPts), 24, 0.056, 12, false)), golgiMat);
    sac.scale.z = 2.4;
    golgiGroup.add(sac);
    registerPart(sac, 'golgi');
  }
  const vesGeo = trackGeo(new THREE.SphereGeometry(0.085, 14, 14));
  [[0.52, 0.22, 0.18], [0.64, -0.05, 0.28], [-0.5, 0.18, 0.22]].forEach(([vx, vy, vz]) => {
    const ves = new THREE.Mesh(vesGeo, golgiMat);
    ves.position.set(vx, vy, vz);
    golgiGroup.add(ves);
    registerPart(ves, 'golgi');
  });
  anchorPositions.set('golgi', new THREE.Vector3(1.18, 0.65, 0.65));

  // Mitochondria (3)
  const mitoOuterMat = trackMat(physMat(0xd97b48, { roughness: 0.36, emissive: 0x3b180a, emissiveIntensity: 0.16 }));
  const mitoInnerMat = trackMat(stdMat(0xf4c27f, { roughness: 0.45, emissive: 0x4f2c09, emissiveIntensity: 0.22 }));
  const bodyGeo = trackGeo(new THREE.CapsuleGeometry(0.24, 0.52, 12, 22).rotateZ(Math.PI / 2));
  const cPts: THREE.Vector3[] = [];
  for (let k = 0; k <= 8; k++) cPts.push(new THREE.Vector3(-0.34 + (k / 8) * 0.68, 0.168, (k % 2 === 0 ? 1 : -1) * 0.115));
  const cristaeGeo = trackGeo(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(cPts), 36, 0.036, 8, false));
  [
    [new THREE.Vector3(1.15, -0.58, 0.85), new THREE.Euler(0.22, -0.45, 0.18), 1.05],
    [new THREE.Vector3(-0.98, 0.68, -1.2), new THREE.Euler(-0.18, 0.72, -0.15), 0.92],
    [new THREE.Vector3(0.45, -1.22, -0.92), new THREE.Euler(0.32, 0.25, -0.3), 0.88]
  ].forEach(([pos, rot, sc]) => {
    const m = new THREE.Group();
    m.position.copy(pos as THREE.Vector3);
    m.rotation.copy(rot as THREE.Euler);
    m.scale.setScalar(sc as number);
    const o = new THREE.Mesh(bodyGeo, mitoOuterMat);
    o.scale.set(1, 0.66, 0.92);
    const cr = new THREE.Mesh(cristaeGeo, mitoInnerMat);
    m.add(o, cr);
    group.add(m);
    registerPart(o, 'mitochondria');
    registerPart(cr, 'mitochondria');
  });
  anchorPositions.set('mitochondria', new THREE.Vector3(1.18, -0.25, 0.92));

  // Ribosomes (InstancedMesh)
  const riboMat = trackMat(stdMat(0xf1d6ad, { roughness: 0.42, emissive: 0x3b2c12, emissiveIntensity: 0.18 }));
  const totalR = boundRiboPts.length + 34;
  const riboInst = new THREE.InstancedMesh(trackGeo(new THREE.SphereGeometry(0.036, 10, 10)), riboMat, totalR);
  let rIdx = 0;
  for (const p of boundRiboPts) {
    dummy.position.set(p.x + rerGroup.position.x, p.y + rerGroup.position.y, p.z + rerGroup.position.z);
    dummy.scale.setScalar(0.95);
    dummy.updateMatrix();
    riboInst.setMatrixAt(rIdx++, dummy.matrix);
  }
  for (let i = 0; i < 34; i++) {
    const ang = ((i * 1.618) % 1) * Math.PI * 2;
    const rad = 1.05 + ((i * 3.14) % 1) * 0.95;
    const y = (((i * 2.71) % 1) * 2 - 1) * 0.85 - 0.35;
    dummy.position.set(Math.cos(ang) * rad, y, Math.sin(ang) * rad);
    dummy.scale.setScalar(1.0);
    dummy.updateMatrix();
    riboInst.setMatrixAt(rIdx++, dummy.matrix);
  }
  riboInst.instanceMatrix.needsUpdate = true;
  riboInst.computeBoundingSphere();
  riboInst.userData.partId = 'ribosomes';
  group.add(riboInst);
  clickableMeshes.push(riboInst);
  highlightMap.set('ribosomes', [{ material: riboMat, baseEmissive: riboMat.emissive.clone(), baseEmissiveIntensity: riboMat.emissiveIntensity }]);
  anchorPositions.set('ribosomes', new THREE.Vector3(0.32, -0.78, 1.48));

  // Lysosomes & Centrioles
  const lysoMat = trackMat(physMat(0x5a8fbd, { roughness: 0.25, clearcoat: 0.65, emissive: 0x10283d, emissiveIntensity: 0.22 }));
  [[-0.55, -0.92, 1.05, 0.2], [0.12, -0.88, 1.32, 0.17], [1.38, -0.18, -0.45, 0.21]].forEach(([lx, ly, lz, lr]) => {
    const lyso = new THREE.Mesh(trackGeo(new THREE.SphereGeometry(lr, 20, 20)), lysoMat);
    lyso.position.set(lx, ly, lz);
    group.add(lyso);
    registerPart(lyso, 'lysosomes');
  });
  anchorPositions.set('lysosomes', new THREE.Vector3(-0.55, -0.64, 1.05));

  return ctx.finish();
}

// ============================================================
// 2. EUKARYOTIC PLANT CELL (Hexagonal Cell Wall + Large Vacuole + Chloroplasts)
// ============================================================
export function buildPlantCell(): BuiltBioModel {
  const ctx = createModelContext();
  const { group, trackGeo, trackMat, registerPart, anchorPositions } = ctx;

  const wallMat = trackMat(stdMat(0x4f7a5b, { roughness: 0.62, metalness: 0.04, emissive: 0x112416, emissiveIntensity: 0.15 }));
  const floorMat = trackMat(stdMat(0x2a543c, { roughness: 0.78, emissive: 0x0b1c12, emissiveIntensity: 0.1 }));
  const vacMat = trackMat(
    physMat(0x73b4c2, {
      roughness: 0.18,
      transparent: true,
      opacity: 0.56,
      clearcoat: 0.85,
      emissive: 0x15353d,
      emissiveIntensity: 0.2
    })
  );
  const chloroMat = trackMat(physMat(0x4b9b60, { roughness: 0.34, clearcoat: 0.45, emissive: 0x0e2e16, emissiveIntensity: 0.2 }));
  const nucMat = trackMat(physMat(0x6c6ea0, { roughness: 0.4, emissive: 0x1a1a38, emissiveIntensity: 0.2 }));
  const mitoMat = trackMat(physMat(0xd97b48, { roughness: 0.36, emissive: 0x3b180a, emissiveIntensity: 0.18 }));
  const golgiMat = trackMat(physMat(0xe9c46a, { roughness: 0.36, emissive: 0x3b2c0d, emissiveIntensity: 0.16 }));

  // Rigid hexagonal cellulose wall ring (cut open at top so students look inside!)
  const wallRing = new THREE.Mesh(trackGeo(createHexagonRingGeometry(2.72, 2.38, 1.55)), wallMat);
  wallRing.rotation.x = Math.PI / 2;
  wallRing.castShadow = true;
  group.add(wallRing);
  registerPart(wallRing, 'cell-wall');

  const floorPlate = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(2.48, 2.48, 0.2, 6)), floorMat);
  floorPlate.position.y = -0.78;
  group.add(floorPlate);
  registerPart(floorPlate, 'cell-wall');
  anchorPositions.set('cell-wall', new THREE.Vector3(2.48, 0.72, 0.4));

  // Large Central Vacuole dominating interior
  const vac = new THREE.Mesh(trackGeo(new THREE.CapsuleGeometry(0.92, 1.25, 16, 28).rotateZ(Math.PI / 2)), vacMat);
  vac.scale.set(1.0, 0.85, 1.15);
  vac.position.set(-0.22, -0.05, -0.08);
  group.add(vac);
  registerPart(vac, 'vacuole');
  anchorPositions.set('vacuole', new THREE.Vector3(-0.35, 0.85, 0.15));

  // Green Chloroplasts tucked along peripheral cytoplasm
  const chGeo = trackGeo(new THREE.SphereGeometry(0.42, 20, 16));
  [
    [1.48, 0.05, 0.65],
    [1.55, 0.18, -0.68],
    [0.62, 0.08, 1.48],
    [-0.95, 0.12, 1.42],
    [0.45, 0.1, -1.48]
  ].forEach(([cx, cy, cz], i) => {
    const ch = new THREE.Mesh(chGeo, chloroMat);
    ch.scale.set(1.22, 0.68, 0.88);
    ch.position.set(cx, cy, cz);
    ch.rotation.y = i * 0.85;
    ch.castShadow = true;
    group.add(ch);
    registerPart(ch, 'chloroplasts');
  });
  anchorPositions.set('chloroplasts', new THREE.Vector3(1.52, 0.48, 0.72));

  // Peripheral Nucleus pushed against cell wall by central vacuole
  const nuc = new THREE.Mesh(trackGeo(new THREE.SphereGeometry(0.62, 28, 22)), nucMat);
  nuc.position.set(-1.58, 0.25, -0.58);
  nuc.castShadow = true;
  group.add(nuc);
  registerPart(nuc, 'nucleus');
  anchorPositions.set('nucleus', new THREE.Vector3(-1.58, 0.92, -0.45));

  // Mitochondria
  const mitoGeo = trackGeo(new THREE.CapsuleGeometry(0.18, 0.36, 8, 16).rotateZ(Math.PI / 2));
  [[1.22, -0.22, 1.15], [-0.45, -0.18, -1.62]].forEach(([mx, my, mz], i) => {
    const m = new THREE.Mesh(mitoGeo, mitoMat);
    m.position.set(mx, my, mz);
    m.rotation.y = i === 0 ? -0.6 : 0.4;
    group.add(m);
    registerPart(m, 'mitochondria');
  });
  anchorPositions.set('mitochondria', new THREE.Vector3(1.28, 0.12, 1.25));

  // Dictyosomes (Golgi) & ER ribbons
  for (let i = 0; i < 4; i++) {
    const sac = new THREE.Mesh(trackGeo(new THREE.TorusGeometry(0.32 - i * 0.03, 0.055, 8, 20, Math.PI * 0.9)), golgiMat);
    sac.position.set(-1.42, -0.12 + i * 0.1, 0.68);
    sac.rotation.x = Math.PI / 2;
    sac.rotation.z = -0.6;
    group.add(sac);
    registerPart(sac, 'golgi-er');
  }
  anchorPositions.set('golgi-er', new THREE.Vector3(-1.42, 0.35, 0.85));

  return ctx.finish();
}

// ============================================================
// 3. PROKARYOTIC BACTERIUM (Capsule, Cell Wall, Nucleoid, Plasmids, Flagellum)
// ============================================================
export function buildBacterium(): BuiltBioModel {
  const ctx = createModelContext();
  const { group, trackGeo, trackMat, registerPart, anchorPositions, clickableMeshes, highlightMap } = ctx;

  const capMat = trackMat(physMat(0x73a892, { roughness: 0.32, transparent: true, opacity: 0.42, clearcoat: 0.65, side: THREE.DoubleSide, depthWrite: false }));
  const wallMat = trackMat(stdMat(0xd4a373, { roughness: 0.46, side: THREE.DoubleSide, emissive: 0x2e1e0f, emissiveIntensity: 0.16 }));
  const dnaMat = trackMat(physMat(0xe07a5f, { roughness: 0.34, emissive: 0x3b150c, emissiveIntensity: 0.25 }));
  const plasMat = trackMat(physMat(0xe9c46a, { roughness: 0.28, metalness: 0.25, emissive: 0x38280b, emissiveIntensity: 0.25 }));
  const riboMat = trackMat(stdMat(0xa7d7c5, { roughness: 0.42, emissive: 0x162e26, emissiveIntensity: 0.2 }));
  const flagMat = trackMat(physMat(0x5a8fbd, { roughness: 0.34, emissive: 0x0e1f30, emissiveIntensity: 0.18 }));

  // Outer transparent cutaway Capsule
  const capGeo = trackGeo(new THREE.CylinderGeometry(1.18, 1.18, 2.8, 36, 1, true, Math.PI * 0.28, Math.PI * 1.44));
  capGeo.rotateZ(Math.PI / 2);
  const capShell = new THREE.Mesh(capGeo, capMat);
  capShell.position.x = -0.65;
  group.add(capShell);
  registerPart(capShell, 'capsule');

  // Rounded caps on ends
  const endL = new THREE.Mesh(trackGeo(new THREE.SphereGeometry(1.18, 28, 20, Math.PI, Math.PI)), capMat);
  endL.rotation.z = Math.PI / 2;
  endL.position.x = -2.05;
  const endR = new THREE.Mesh(trackGeo(new THREE.SphereGeometry(1.18, 28, 20, 0, Math.PI)), capMat);
  endR.rotation.z = Math.PI / 2;
  endR.position.x = 0.75;
  group.add(endL, endR);
  registerPart(endL, 'capsule');
  registerPart(endR, 'capsule');
  anchorPositions.set('capsule', new THREE.Vector3(-1.85, 1.18, 0.35));

  // Inner Peptidoglycan Cell Wall cutaway
  const wallGeo = trackGeo(new THREE.CylinderGeometry(1.02, 1.02, 2.7, 32, 1, true, Math.PI * 0.32, Math.PI * 1.36));
  wallGeo.rotateZ(Math.PI / 2);
  const wall = new THREE.Mesh(wallGeo, wallMat);
  wall.position.x = -0.65;
  group.add(wall);
  registerPart(wall, 'cell-wall');
  anchorPositions.set('cell-wall', new THREE.Vector3(-0.35, 1.06, 0.42));

  // Tangled circular Nucleoid DNA inside
  const nucleoid = new THREE.Mesh(trackGeo(new THREE.TorusKnotGeometry(0.55, 0.055, 100, 10, 3, 5)), dnaMat);
  nucleoid.scale.set(1.55, 0.72, 0.78);
  nucleoid.position.set(-0.78, 0.02, 0.05);
  group.add(nucleoid);
  registerPart(nucleoid, 'nucleoid');
  anchorPositions.set('nucleoid', new THREE.Vector3(-0.82, 0.32, 0.55));

  // Two golden Plasmids
  [
    [0.25, 0.25, 0.32],
    [-1.72, -0.26, 0.24]
  ].forEach(([px, py, pz], i) => {
    const p = new THREE.Mesh(trackGeo(new THREE.TorusGeometry(0.24, 0.045, 12, 28)), plasMat);
    p.position.set(px, py, pz);
    p.rotation.set(0.4 + i * 0.5, i * 0.8, 0.2);
    group.add(p);
    registerPart(p, 'plasmids');
  });
  anchorPositions.set('plasmids', new THREE.Vector3(0.28, 0.52, 0.4));

  // Instanced 70S Ribosomes + fine outer Pili hairs
  const riboInst = new THREE.InstancedMesh(trackGeo(new THREE.SphereGeometry(0.05, 8, 8)), riboMat, 28);
  const dummy = new THREE.Object3D();
  for (let i = 0; i < 28; i++) {
    dummy.position.set(-1.95 + ((i * 0.37) % 2.65), Math.sin(i * 2.1) * 0.62, Math.cos(i * 1.7) * 0.55);
    dummy.updateMatrix();
    riboInst.setMatrixAt(i, dummy.matrix);
  }
  riboInst.instanceMatrix.needsUpdate = true;
  riboInst.computeBoundingSphere();
  riboInst.userData.partId = 'ribosomes';
  group.add(riboInst);
  clickableMeshes.push(riboInst);
  highlightMap.set('ribosomes', [{ material: riboMat, baseEmissive: riboMat.emissive.clone(), baseEmissiveIntensity: riboMat.emissiveIntensity }]);

  const piliGeo = trackGeo(new THREE.CylinderGeometry(0.015, 0.015, 0.45, 6));
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    const x = -1.75 + (i % 4) * 0.72;
    const pili = new THREE.Mesh(piliGeo, riboMat);
    pili.position.set(x, Math.sin(a) * 1.28, Math.cos(a) * 1.28);
    pili.lookAt(x, 0, 0);
    pili.rotateX(Math.PI / 2);
    group.add(pili);
    registerPart(pili, 'ribosomes');
  }
  anchorPositions.set('ribosomes', new THREE.Vector3(-1.45, -0.58, 0.65));

  // Long helical rotating Flagellum
  const flagGroup = new THREE.Group();
  flagGroup.position.set(1.88, 0, 0);
  group.add(flagGroup);

  const flagPts: THREE.Vector3[] = [];
  for (let i = 0; i <= 36; i++) {
    const t = i / 36;
    flagPts.push(new THREE.Vector3(t * 2.85, Math.sin(t * Math.PI * 4.2) * (0.28 + t * 0.2), Math.cos(t * Math.PI * 4.2) * (0.24 + t * 0.14)));
  }
  const flagellum = new THREE.Mesh(trackGeo(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(flagPts), 48, 0.06, 10, false)), flagMat);
  flagGroup.add(flagellum);
  registerPart(flagellum, 'flagellum');
  anchorPositions.set('flagellum', new THREE.Vector3(3.15, 0.45, 0.25));

  return ctx.finish((elapsed) => {
    flagGroup.rotation.x = elapsed * 2.1;
  });
}

// ============================================================
// 4. MITOCHONDRIA (Standalone Detailed Cutaway)
// ============================================================
export function buildMitochondria(): BuiltBioModel {
  const ctx = createModelContext();
  const { group, trackGeo, trackMat, registerPart, anchorPositions } = ctx;

  const outerMat = trackMat(physMat(0xc96a3b, { roughness: 0.36, side: THREE.DoubleSide, emissive: 0x331408, emissiveIntensity: 0.16 }));
  const matrixMat = trackMat(stdMat(0x7a3e24, { roughness: 0.65, emissive: 0x261108, emissiveIntensity: 0.15 }));
  const cristaeMat = trackMat(physMat(0xe9c46a, { roughness: 0.34, emissive: 0x3b2c0d, emissiveIntensity: 0.22 }));
  const dnaMat = trackMat(physMat(0x7fb8a0, { roughness: 0.3, emissive: 0x102e21, emissiveIntensity: 0.22 }));
  const oxyMat = trackMat(stdMat(0xd4a373, { roughness: 0.35, metalness: 0.2, emissive: 0x382410, emissiveIntensity: 0.22 }));

  // Sliced open lower oval basin
  const outerShell = new THREE.Mesh(
    trackGeo(new THREE.SphereGeometry(1.65, 36, 26, 0, Math.PI * 2, Math.PI * 0.45, Math.PI * 0.55)),
    outerMat
  );
  outerShell.scale.set(1.65, 0.85, 0.96);
  outerShell.castShadow = true;
  group.add(outerShell);
  registerPart(outerShell, 'outer-mem');
  anchorPositions.set('outer-mem', new THREE.Vector3(2.25, 0.18, 0.8));

  // Inner matrix floor plane
  const matrixPlane = new THREE.Mesh(trackGeo(new THREE.CircleGeometry(1.52, 40).rotateX(-Math.PI / 2)), matrixMat);
  matrixPlane.scale.set(1.62, 1.0, 0.94);
  matrixPlane.position.y = 0.2;
  group.add(matrixPlane);
  registerPart(matrixPlane, 'matrix');
  anchorPositions.set('matrix', new THREE.Vector3(0.42, 0.26, 0.85));

  // Deeply sculpted folded zig-zag Cristae wall ribbon
  const cristaePts: THREE.Vector3[] = [];
  for (let i = 0; i <= 14; i++) {
    const x = -2.05 + (i / 14) * 4.1;
    const z = (i % 2 === 0 ? 1 : -1) * 0.85;
    cristaePts.push(new THREE.Vector3(x, 0.36, z));
  }
  const cristae = new THREE.Mesh(
    trackGeo(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(cristaePts), 120, 0.105, 12, false)),
    cristaeMat
  );
  cristae.scale.y = 2.15;
  cristae.position.y = -0.36;
  cristae.castShadow = true;
  group.add(cristae);
  registerPart(cristae, 'cristae');
  anchorPositions.set('cristae', new THREE.Vector3(-0.35, 0.56, 0.35));

  // Circular mtDNA loops + 70S ribosomes
  [
    [-1.25, 0.34, 0.28],
    [1.18, 0.34, -0.25]
  ].forEach(([dx, dy, dz]) => {
    const ring = new THREE.Mesh(trackGeo(new THREE.TorusGeometry(0.24, 0.032, 10, 24)), dnaMat);
    ring.rotation.x = Math.PI / 2;
    ring.position.set(dx, dy, dz);
    group.add(ring);
    registerPart(ring, 'mtdna');
  });
  anchorPositions.set('mtdna', new THREE.Vector3(-1.25, 0.55, 0.35));

  // F0-F1 ATP Synthase oxysome particles dotting cristae edges
  const oxyGeo = trackGeo(new THREE.SphereGeometry(0.068, 10, 10));
  for (let i = 1; i < 14; i++) {
    const p = cristaePts[i];
    const bead = new THREE.Mesh(oxyGeo, oxyMat);
    bead.position.set(p.x, 0.52, p.z * 0.96);
    group.add(bead);
    registerPart(bead, 'oxysomes');
  }
  anchorPositions.set('oxysomes', new THREE.Vector3(0.95, 0.62, 0.72));

  return ctx.finish();
}

// ============================================================
// 5. CHLOROPLAST (Double Envelope, Grana Stacks, Lamellae, Stroma)
// ============================================================
export function buildChloroplast(): BuiltBioModel {
  const ctx = createModelContext();
  const { group, trackGeo, trackMat, registerPart, anchorPositions } = ctx;

  const envMat = trackMat(physMat(0x3d7a4f, { roughness: 0.38, side: THREE.DoubleSide, emissive: 0x0b1f11, emissiveIntensity: 0.16 }));
  const stromaMat = trackMat(stdMat(0x2b593b, { roughness: 0.72, emissive: 0x091a0e, emissiveIntensity: 0.14 }));
  const granaMat = trackMat(physMat(0x6bbf7a, { roughness: 0.32, clearcoat: 0.4, emissive: 0x102e16, emissiveIntensity: 0.2 }));
  const lamMat = trackMat(stdMat(0x9cd1a3, { roughness: 0.4, emissive: 0x17331b, emissiveIntensity: 0.16 }));
  const starchMat = trackMat(physMat(0xe9c46a, { roughness: 0.36, emissive: 0x33260b, emissiveIntensity: 0.18 }));

  // Lower cutaway lens shell
  const shell = new THREE.Mesh(
    trackGeo(new THREE.SphereGeometry(1.72, 36, 26, 0, Math.PI * 2, Math.PI * 0.46, Math.PI * 0.54)),
    envMat
  );
  shell.scale.set(1.55, 0.85, 1.05);
  shell.castShadow = true;
  group.add(shell);
  registerPart(shell, 'envelope');
  anchorPositions.set('envelope', new THREE.Vector3(2.25, 0.15, 0.75));

  // Stroma fluid plane
  const stroma = new THREE.Mesh(trackGeo(new THREE.CircleGeometry(1.62, 40).rotateX(-Math.PI / 2)), stromaMat);
  stroma.scale.set(1.52, 1.0, 1.02);
  stroma.position.y = 0.18;
  group.add(stroma);
  registerPart(stroma, 'stroma');
  anchorPositions.set('stroma', new THREE.Vector3(0.45, 0.24, 1.05));

  // 5 Stacked Grana columns made of coin-like thylakoid discs
  const stackPositions: Array<[number, number, number]> = [
    [-1.45, 0.0, 5],
    [-0.55, 0.32, 6],
    [0.25, -0.42, 5],
    [0.95, 0.28, 4],
    [-0.75, -0.58, 4]
  ];
  const discGeo = trackGeo(new THREE.CylinderGeometry(0.32, 0.32, 0.095, 22));
  stackPositions.forEach(([sx, sz, count]) => {
    for (let d = 0; d < count; d++) {
      const disc = new THREE.Mesh(discGeo, granaMat);
      disc.position.set(sx, 0.26 + d * 0.135, sz);
      disc.castShadow = true;
      group.add(disc);
      registerPart(disc, 'grana');
    }
  });
  anchorPositions.set('grana', new THREE.Vector3(-0.55, 1.15, 0.32));

  // Connecting Stroma Lamellae membrane bridges
  const bridges: Array<[THREE.Vector3, THREE.Vector3]> = [
    [new THREE.Vector3(-1.45, 0.48, 0.0), new THREE.Vector3(-0.55, 0.48, 0.32)],
    [new THREE.Vector3(-0.55, 0.62, 0.32), new THREE.Vector3(0.95, 0.62, 0.28)],
    [new THREE.Vector3(-0.75, 0.42, -0.58), new THREE.Vector3(0.25, 0.42, -0.42)],
    [new THREE.Vector3(0.25, 0.56, -0.42), new THREE.Vector3(0.95, 0.56, 0.28)]
  ];
  bridges.forEach(([a, b]) => {
    const len = a.distanceTo(b);
    const bar = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(len, 0.045, 0.18)), lamMat);
    bar.position.copy(a).lerp(b, 0.5);
    bar.lookAt(b);
    bar.rotateY(Math.PI / 2);
    group.add(bar);
    registerPart(bar, 'lamellae');
  });
  anchorPositions.set('lamellae', new THREE.Vector3(0.2, 0.68, 0.32));

  // Starch granules + small circular cpDNA
  [[1.48, 0.32, -0.42], [1.62, 0.28, 0.42]].forEach(([gx, gy, gz]) => {
    const gr = new THREE.Mesh(trackGeo(new THREE.SphereGeometry(0.18, 16, 14)), starchMat);
    gr.scale.set(1.25, 0.72, 1.0);
    gr.position.set(gx, gy, gz);
    group.add(gr);
    registerPart(gr, 'starch');
  });
  anchorPositions.set('starch', new THREE.Vector3(1.58, 0.48, 0.42));

  return ctx.finish();
}

// ============================================================
// 6. MITOSIS / CELL DIVISION STAGES (Animated Separation!)
// ============================================================
export function buildMitosis(): BuiltBioModel {
  const ctx = createModelContext();
  const { group, trackGeo, trackMat, registerPart, anchorPositions } = ctx;

  const memMat = trackMat(physMat(0x6ba38a, { roughness: 0.28, transparent: true, opacity: 0.24, clearcoat: 0.8, side: THREE.DoubleSide, depthWrite: false }));
  const centMat = trackMat(physMat(0xe9c46a, { roughness: 0.3, emissive: 0x3b2c0d, emissiveIntensity: 0.24 }));
  const spindleMat = trackMat(stdMat(0xa7d7c5, { roughness: 0.4, transparent: true, opacity: 0.65, emissive: 0x16382b, emissiveIntensity: 0.22 }));
  const chromMatA = trackMat(physMat(0xe07a5f, { roughness: 0.32, emissive: 0x3b150c, emissiveIntensity: 0.22 }));
  const chromMatB = trackMat(physMat(0x5a8fbd, { roughness: 0.32, emissive: 0x0e1f30, emissiveIntensity: 0.22 }));
  const plateMat = trackMat(stdMat(0xd4a373, { roughness: 0.5, transparent: true, opacity: 0.35, side: THREE.DoubleSide, depthWrite: false }));

  // Outer dividing membrane
  const cellMem = new THREE.Mesh(trackGeo(new THREE.SphereGeometry(2.35, 36, 28)), memMat);
  cellMem.scale.set(1.18, 0.96, 0.96);
  cellMem.renderOrder = 8;
  group.add(cellMem);
  registerPart(cellMem, 'membrane');
  anchorPositions.set('membrane', new THREE.Vector3(1.85, 1.45, 0.6));

  // Equatorial Metaphase Plate ring
  const plate = new THREE.Mesh(trackGeo(new THREE.RingGeometry(1.45, 1.62, 48).rotateY(Math.PI / 2)), plateMat);
  group.add(plate);
  registerPart(plate, 'equator');
  anchorPositions.set('equator', new THREE.Vector3(0.0, -1.55, 0.4));

  // Centrosomes at Left (-X) & Right (+X) poles
  const poleL = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.18, 0.18, 0.5, 12)), centMat);
  poleL.position.set(-2.1, 0, 0);
  poleL.rotation.z = 0.3;
  const poleR = poleL.clone();
  poleR.position.set(2.1, 0, 0);
  poleR.rotation.z = -0.3;
  group.add(poleL, poleR);
  registerPart(poleL, 'centrosomes');
  registerPart(poleR, 'centrosomes');
  anchorPositions.set('centrosomes', new THREE.Vector3(-2.15, 0.52, 0.25));

  // 4 pairs of Sister Chromatids that animate cleanly across Metaphase -> Anaphase -> Telophase
  const chromYPositions = [-1.05, -0.35, 0.35, 1.05];
  const armGeo = trackGeo(new THREE.CapsuleGeometry(0.072, 0.48, 8, 12));
  const leftChroms: THREE.Group[] = [];
  const rightChroms: THREE.Group[] = [];
  const spindleLines: THREE.Mesh[] = [];
  const spindleGeo = trackGeo(new THREE.CylinderGeometry(0.016, 0.016, 1.0, 6).rotateZ(Math.PI / 2));

  chromYPositions.forEach((cy, idx) => {
    const mat = idx % 2 === 0 ? chromMatA : chromMatB;
    const zOff = (idx % 2 === 0 ? 1 : -1) * 0.28;

    const cL = new THREE.Group();
    const l1 = new THREE.Mesh(armGeo, mat);
    l1.rotation.z = 0.45;
    l1.position.y = 0.14;
    const l2 = new THREE.Mesh(armGeo, mat);
    l2.rotation.z = -0.45;
    l2.position.y = -0.14;
    cL.add(l1, l2);
    cL.position.set(-0.1, cy, zOff);
    group.add(cL);
    registerPart(l1, 'chromosomes');
    registerPart(l2, 'chromosomes');
    leftChroms.push(cL);

    const cR = new THREE.Group();
    const r1 = new THREE.Mesh(armGeo, mat);
    r1.rotation.z = -0.45;
    r1.position.y = 0.14;
    const r2 = new THREE.Mesh(armGeo, mat);
    r2.rotation.z = 0.45;
    r2.position.y = -0.14;
    cR.add(r1, r2);
    cR.position.set(0.1, cy, zOff);
    group.add(cR);
    registerPart(r1, 'chromosomes');
    registerPart(r2, 'chromosomes');
    rightChroms.push(cR);

    // Connecting Spindle Fibers from pole to each chromatid centromere
    const sL = new THREE.Mesh(spindleGeo, spindleMat);
    const sR = new THREE.Mesh(spindleGeo, spindleMat);
    group.add(sL, sR);
    registerPart(sL, 'spindle');
    registerPart(sR, 'spindle');
    spindleLines.push(sL, sR);
  });
  anchorPositions.set('chromosomes', new THREE.Vector3(0.12, 0.52, 0.55));
  anchorPositions.set('spindle', new THREE.Vector3(-1.15, 0.65, 0.25));

  // Daughter nuclear envelopes forming during Telophase
  const nucEnvMat = trackMat(
    physMat(0xd4a373, {
      roughness: 0.35,
      transparent: true,
      opacity: 0.0,
      wireframe: true,
      emissive: 0x3b2a14,
      emissiveIntensity: 0.3,
    })
  );
  const nucL = new THREE.Mesh(trackGeo(new THREE.SphereGeometry(0.92, 20, 16)), nucEnvMat);
  nucL.position.set(-1.56, 0, 0);
  nucL.visible = false;
  const nucR = new THREE.Mesh(trackGeo(new THREE.SphereGeometry(0.92, 20, 16)), nucEnvMat);
  nucR.position.set(1.56, 0, 0);
  nucR.visible = false;
  group.add(nucL, nucR);

  const _a = new THREE.Vector3();
  const _b = new THREE.Vector3();
  const _x = new THREE.Vector3(1, 0, 0);
  const _dir = new THREE.Vector3();

  const applyMitosisPhase = (phase: number) => {
    const p = Math.max(0, Math.min(1, phase));
    // 0.00-0.25 Prophase (chromosomes scattered & condensing, poles moving out)
    // 0.25-0.50 Metaphase (tight equatorial alignment on metaphase plate)
    // 0.50-0.78 Anaphase (chromatids pulled sharply to opposite poles)
    // 0.78-1.00 Telophase (cleavage pinching, daughter nuclei emerging)
    const prophaseBlend = p < 0.25 ? 1 - p / 0.25 : 0;
    const sep =
      p < 0.5
        ? 0
        : p < 0.8
          ? ((p - 0.5) / 0.3) * 1.48
          : 1.48;
    const teloBlend = p > 0.76 ? (p - 0.76) / 0.24 : 0;

    // Poles separate early during Prophase
    const poleX = THREE.MathUtils.lerp(2.1, 1.45, prophaseBlend);
    poleL.position.set(-poleX, 0, 0);
    poleR.position.set(poleX, 0, 0);

    cellMem.scale.set(
      1.18 + sep * 0.2 + teloBlend * 0.08,
      0.98 - sep * 0.08 - teloBlend * 0.14,
      0.98 - sep * 0.08
    );
    plateMat.opacity = p >= 0.22 && p <= 0.56 ? 0.52 - Math.abs(p - 0.38) * 1.8 : 0.06;

    // Daughter nuclei appear in Telophase
    nucL.visible = teloBlend > 0.04;
    nucR.visible = teloBlend > 0.04;
    nucEnvMat.opacity = teloBlend * 0.55;

    chromYPositions.forEach((cy, i) => {
      const zOff = (i % 2 === 0 ? 1 : -1) * 0.28;
      const scatterX = prophaseBlend * (i % 2 === 0 ? -0.45 : 0.32) * (i < 2 ? -0.8 : 0.8);
      const scatterY = prophaseBlend * (i % 2 === 0 ? 0.22 : -0.18);
      const yScale = 1 - sep * 0.34;

      leftChroms[i].position.set(-0.08 - sep + scatterX, cy * yScale + scatterY, zOff);
      rightChroms[i].position.set(0.08 + sep + scatterX, cy * yScale - scatterY, zOff);

      const sL = spindleLines[i * 2];
      _a.set(-poleX, 0, 0);
      _b.copy(leftChroms[i].position);
      _dir.subVectors(_b, _a);
      const lenL = Math.max(0.05, _dir.length());
      sL.position.copy(_a).lerp(_b, 0.5);
      sL.scale.set(lenL, 1, 1);
      sL.quaternion.setFromUnitVectors(_x, _dir.normalize());
      sL.visible = teloBlend < 0.7;

      const sR = spindleLines[i * 2 + 1];
      _a.set(poleX, 0, 0);
      _b.copy(rightChroms[i].position);
      _dir.subVectors(_b, _a);
      const lenR = Math.max(0.05, _dir.length());
      sR.position.copy(_a).lerp(_b, 0.5);
      sR.scale.set(lenR, 1, 1);
      sR.quaternion.setFromUnitVectors(_x, _dir.normalize());
      sR.visible = teloBlend < 0.7;
    });
  };

  let manualPhase: number | null = null;
  applyMitosisPhase(0.38);

  return ctx.finish(
    (elapsed) => {
      if (manualPhase !== null) {
        applyMitosisPhase(manualPhase);
        return;
      }
      applyMitosisPhase((elapsed * 0.14) % 1.0);
    },
    {
      setPhase: (phase) => {
        manualPhase = phase;
        if (phase !== null) applyMitosisPhase(phase);
      },
      disableAutoExplode: true,
    }
  );
}
