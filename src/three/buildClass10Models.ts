import * as THREE from 'three';
import { BuiltBioModel, createModelContext, physMat, stdMat } from './modelUtils';

// ============================================================
// 1. HUMAN HEART (4 chambers, septum, vena cava, aorta, pulmonary)
// ============================================================
export function buildHeart(): BuiltBioModel {
  const ctx = createModelContext();
  const { group, trackGeo, trackMat, registerPart, anchorPositions } = ctx;

  const heartBody = new THREE.Group();
  group.add(heartBody);

  const rightMat = trackMat(physMat(0x5a8fbd, { roughness: 0.36, emissive: 0x0e1d2b, emissiveIntensity: 0.18 }));
  const leftMat = trackMat(physMat(0xc85a53, { roughness: 0.34, emissive: 0x2e110f, emissiveIntensity: 0.2 }));
  const aortaMat = trackMat(physMat(0xd96b52, { roughness: 0.32, emissive: 0x33140c, emissiveIntensity: 0.18 }));
  const venaMat = trackMat(physMat(0x46749e, { roughness: 0.36, emissive: 0x0d1b29, emissiveIntensity: 0.18 }));
  const pulmMat = trackMat(physMat(0x7ea8c4, { roughness: 0.35, emissive: 0x10212d, emissiveIntensity: 0.18 }));
  const septumMat = trackMat(stdMat(0xd4a373, { roughness: 0.48, emissive: 0x2e1e0f, emissiveIntensity: 0.16 }));

  // Right Ventricle (viewer's left side)
  const rv = new THREE.Mesh(trackGeo(new THREE.SphereGeometry(1.02, 28, 24)), rightMat);
  rv.scale.set(0.95, 1.38, 0.88);
  rv.position.set(-0.62, -0.58, 0.06);
  rv.rotation.z = -0.18;
  rv.castShadow = true;
  heartBody.add(rv);
  registerPart(rv, 'right-chambers');

  // Right Atrium (upper viewer-left lobe)
  const ra = new THREE.Mesh(trackGeo(new THREE.SphereGeometry(0.66, 24, 20)), rightMat);
  ra.scale.set(1.0, 0.92, 0.86);
  ra.position.set(-0.92, 0.72, 0.04);
  ra.castShadow = true;
  heartBody.add(ra);
  registerPart(ra, 'right-chambers');
  anchorPositions.set('right-chambers', new THREE.Vector3(-1.12, -0.25, 0.9));

  // Left Ventricle (viewer's right, larger & apex tilted slightly right)
  const lv = new THREE.Mesh(trackGeo(new THREE.SphereGeometry(1.12, 28, 24)), leftMat);
  lv.scale.set(0.98, 1.48, 0.92);
  lv.position.set(0.62, -0.66, 0.02);
  lv.rotation.z = 0.22;
  lv.castShadow = true;
  heartBody.add(lv);
  registerPart(lv, 'left-chambers');

  // Left Atrium (upper viewer-right lobe)
  const la = new THREE.Mesh(trackGeo(new THREE.SphereGeometry(0.64, 24, 20)), leftMat);
  la.scale.set(0.98, 0.88, 0.84);
  la.position.set(0.94, 0.74, -0.05);
  la.castShadow = true;
  heartBody.add(la);
  registerPart(la, 'left-chambers');
  anchorPositions.set('left-chambers', new THREE.Vector3(1.15, -0.32, 0.95));

  // Interventricular Septum ridge visible cleanly down the front midline
  const septumPts = [
    new THREE.Vector3(-0.04, 0.85, 0.65),
    new THREE.Vector3(-0.02, -0.15, 0.88),
    new THREE.Vector3(0.08, -1.25, 0.76),
    new THREE.Vector3(0.28, -1.96, 0.25)
  ];
  const septum = new THREE.Mesh(
    trackGeo(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(septumPts), 28, 0.14, 14, false)),
    septumMat
  );
  heartBody.add(septum);
  registerPart(septum, 'septum');
  anchorPositions.set('septum', new THREE.Vector3(0.02, -0.95, 0.98));

  // Aorta & Aortic Arch curving over the top
  const aortaPts = [
    new THREE.Vector3(0.28, 0.68, 0.15),
    new THREE.Vector3(0.32, 1.55, 0.12),
    new THREE.Vector3(0.02, 2.08, -0.02),
    new THREE.Vector3(-0.34, 1.98, -0.26),
    new THREE.Vector3(-0.42, 1.25, -0.58),
    new THREE.Vector3(-0.38, -0.5, -0.78)
  ];
  const aorta = new THREE.Mesh(
    trackGeo(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(aortaPts), 42, 0.27, 16, false)),
    aortaMat
  );
  aorta.castShadow = true;
  heartBody.add(aorta);
  registerPart(aorta, 'aorta');

  // Three superior aortic arch branches
  const branchGeo = trackGeo(new THREE.CylinderGeometry(0.08, 0.095, 0.52, 14));
  [
    [-0.18, 2.28, -0.1],
    [0.06, 2.34, 0.02],
    [0.26, 2.22, 0.08]
  ].forEach(([bx, by, bz], i) => {
    const b = new THREE.Mesh(branchGeo, aortaMat);
    b.position.set(bx, by, bz);
    b.rotation.z = (i - 1) * -0.18;
    heartBody.add(b);
    registerPart(b, 'aorta');
  });
  anchorPositions.set('aorta', new THREE.Vector3(0.18, 2.15, 0.25));

  // Superior & Inferior Vena Cava entering right atrium
  const svc = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.26, 0.24, 1.4, 18)), venaMat);
  svc.position.set(-1.12, 1.58, -0.05);
  heartBody.add(svc);
  registerPart(svc, 'vena-cava');

  const ivc = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.25, 0.25, 0.9, 18)), venaMat);
  ivc.position.set(-1.08, -0.75, -0.62);
  heartBody.add(ivc);
  registerPart(ivc, 'vena-cava');
  anchorPositions.set('vena-cava', new THREE.Vector3(-1.25, 1.65, 0.25));

  // Pulmonary Artery trunk crossing forward & bifurcating
  const pTrunkPts = [
    new THREE.Vector3(-0.26, 0.55, 0.52),
    new THREE.Vector3(-0.08, 1.28, 0.52),
    new THREE.Vector3(0.38, 1.52, 0.42),
    new THREE.Vector3(1.25, 1.58, 0.16)
  ];
  const pTrunk = new THREE.Mesh(
    trackGeo(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pTrunkPts), 28, 0.21, 14, false)),
    pulmMat
  );
  heartBody.add(pTrunk);
  registerPart(pTrunk, 'pulmonary');

  const pLeftPts = [
    new THREE.Vector3(0.02, 1.38, 0.48),
    new THREE.Vector3(-0.68, 1.48, 0.34),
    new THREE.Vector3(-1.45, 1.46, 0.12)
  ];
  const pLeft = new THREE.Mesh(
    trackGeo(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pLeftPts), 20, 0.18, 12, false)),
    pulmMat
  );
  heartBody.add(pLeft);
  registerPart(pLeft, 'pulmonary');

  // Paired Pulmonary Veins entering left atrium
  const pvGeo = trackGeo(new THREE.CylinderGeometry(0.11, 0.11, 0.65, 12));
  pvGeo.rotateZ(Math.PI / 2);
  [0.86, 0.56].forEach((py) => {
    const pv = new THREE.Mesh(pvGeo, leftMat);
    pv.position.set(1.42, py, -0.08);
    heartBody.add(pv);
    registerPart(pv, 'pulmonary');
  });
  anchorPositions.set('pulmonary', new THREE.Vector3(0.95, 1.56, 0.42));

  // Coronary vessels sculpted subtly across front
  const corMat = trackMat(stdMat(0xf0b59c, { roughness: 0.4, emissive: 0x3b1812, emissiveIntensity: 0.15 }));
  const corPts = [
    new THREE.Vector3(-0.08, 0.65, 0.72),
    new THREE.Vector3(0.26, 0.12, 0.88),
    new THREE.Vector3(0.68, -0.42, 0.86),
    new THREE.Vector3(0.84, -1.05, 0.72)
  ];
  const cor = new THREE.Mesh(
    trackGeo(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(corPts), 24, 0.045, 10, false)),
    corMat
  );
  heartBody.add(cor);

  const applyCardiacCycle = (phase: number) => {
    const p = ((phase % 1) + 1) % 1;
    // 0.00-0.38 Joint Diastole (filling/relaxed)
    // 0.38-0.65 Atrial Systole (atria squeeze)
    // 0.65-1.00 Ventricular Systole (ventricles contract strongly, great vessels expand slightly)
    const atrialSqueeze = p >= 0.35 && p <= 0.65 ? Math.sin(((p - 0.35) / 0.3) * Math.PI) : 0;
    const ventSqueeze = p >= 0.60 && p <= 0.98 ? Math.sin(((p - 0.60) / 0.38) * Math.PI) : 0;

    ra.scale.set(1.0 - atrialSqueeze * 0.14, 0.92 - atrialSqueeze * 0.12, 0.86 - atrialSqueeze * 0.12);
    la.scale.set(0.98 - atrialSqueeze * 0.14, 0.88 - atrialSqueeze * 0.12, 0.84 - atrialSqueeze * 0.12);

    rv.scale.set(0.95 - ventSqueeze * 0.16, 1.38 - ventSqueeze * 0.1, 0.88 - ventSqueeze * 0.14);
    lv.scale.set(0.98 - ventSqueeze * 0.18, 1.48 - ventSqueeze * 0.12, 0.92 - ventSqueeze * 0.16);

    const vesselPulse = 1 + ventSqueeze * 0.06;
    aorta.scale.set(vesselPulse, 1, vesselPulse);
    pTrunk.scale.set(vesselPulse, 1, vesselPulse);
    heartBody.scale.set(1 + ventSqueeze * 0.015, 1, 1 + ventSqueeze * 0.015);
  };

  let manualPhase: number | null = null;

  return ctx.finish(
    (elapsed) => {
      if (manualPhase !== null) {
        applyCardiacCycle(manualPhase);
        return;
      }
      applyCardiacCycle((elapsed * 0.88) % 1.0);
    },
    {
      setPhase: (phase) => {
        manualPhase = phase;
        if (phase !== null) applyCardiacCycle(phase);
      },
      explodeStrength: 0.72,
    }
  );
}

// ============================================================
// 2. NEPHRON (Bowman's capsule, glomerulus, PCT, Loop of Henle, DCT, duct)
// ============================================================
export function buildNephron(): BuiltBioModel {
  const ctx = createModelContext();
  const { group, trackGeo, trackMat, registerPart, anchorPositions } = ctx;

  const bowmanMat = trackMat(
    physMat(0xd4a373, {
      roughness: 0.35,
      transparent: true,
      opacity: 0.78,
      side: THREE.DoubleSide,
      emissive: 0x2e1e0e,
      emissiveIntensity: 0.16
    })
  );
  const glomMat = trackMat(physMat(0xd96b52, { roughness: 0.32, emissive: 0x3b140d, emissiveIntensity: 0.22 }));
  const pctMat = trackMat(physMat(0x6ba38a, { roughness: 0.38, emissive: 0x0f2e20, emissiveIntensity: 0.16 }));
  const henleMat = trackMat(physMat(0xe9c46a, { roughness: 0.34, emissive: 0x36280d, emissiveIntensity: 0.16 }));
  const dctMat = trackMat(physMat(0x5a8fbd, { roughness: 0.36, emissive: 0x0e1f30, emissiveIntensity: 0.16 }));
  const ductMat = trackMat(physMat(0xa78b71, { roughness: 0.42, emissive: 0x241c15, emissiveIntensity: 0.15 }));

  // Bowman's Capsule cutaway cup
  const bowmanCup = new THREE.Mesh(
    trackGeo(new THREE.SphereGeometry(0.95, 28, 22, 0, Math.PI * 1.45, Math.PI * 0.12, Math.PI * 0.78)),
    bowmanMat
  );
  bowmanCup.position.set(-2.05, 1.35, 0);
  bowmanCup.rotation.set(0.25, -Math.PI * 0.25, -0.35);
  group.add(bowmanCup);
  registerPart(bowmanCup, 'bowman');
  anchorPositions.set('bowman', new THREE.Vector3(-2.6, 1.95, 0.3));

  // Tangled Glomerulus knot inside cup
  const knotGeo = trackGeo(new THREE.TorusKnotGeometry(0.36, 0.085, 72, 12, 3, 4));
  const glomerulus = new THREE.Mesh(knotGeo, glomMat);
  glomerulus.position.set(-2.0, 1.38, 0.08);
  group.add(glomerulus);
  registerPart(glomerulus, 'glomerulus');

  // Afferent & efferent arterioles entering Bowman's cup
  const aff = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.11, 0.11, 1.1, 12)), glomMat);
  aff.position.set(-2.95, 1.62, 0.05);
  aff.rotation.z = Math.PI / 2 - 0.18;
  group.add(aff);
  registerPart(aff, 'glomerulus');

  const eff = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.075, 0.075, 1.0, 12)), glomMat);
  eff.position.set(-2.85, 1.12, 0.16);
  eff.rotation.z = Math.PI / 2 + 0.14;
  group.add(eff);
  registerPart(eff, 'glomerulus');
  anchorPositions.set('glomerulus', new THREE.Vector3(-1.95, 1.32, 0.65));

  // Proximal Convoluted Tubule (PCT)
  const pctPts = [
    new THREE.Vector3(-1.35, 0.78, 0.0),
    new THREE.Vector3(-0.95, 1.48, 0.36),
    new THREE.Vector3(-0.55, 0.68, -0.22),
    new THREE.Vector3(-0.22, 1.52, 0.25),
    new THREE.Vector3(-0.48, 0.38, 0.18),
    new THREE.Vector3(-0.46, -0.15, 0.0)
  ];
  const pct = new THREE.Mesh(
    trackGeo(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pctPts), 64, 0.15, 14, false)),
    pctMat
  );
  pct.castShadow = true;
  group.add(pct);
  registerPart(pct, 'pct');
  anchorPositions.set('pct', new THREE.Vector3(-0.62, 1.65, 0.35));

  // U-shaped Loop of Henle dipping deep downward
  const henlePts = [
    new THREE.Vector3(-0.46, -0.15, 0.0),
    new THREE.Vector3(-0.46, -1.75, 0.0),
    new THREE.Vector3(-0.32, -2.42, 0.02),
    new THREE.Vector3(0.05, -2.56, 0.04),
    new THREE.Vector3(0.42, -2.38, 0.02),
    new THREE.Vector3(0.54, -1.65, 0.0),
    new THREE.Vector3(0.56, 0.15, 0.0)
  ];
  const henle = new THREE.Mesh(
    trackGeo(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(henlePts), 60, 0.115, 14, false)),
    henleMat
  );
  henle.castShadow = true;
  group.add(henle);
  registerPart(henle, 'henle');
  anchorPositions.set('henle', new THREE.Vector3(0.05, -2.58, 0.35));

  // Distal Convoluted Tubule (DCT)
  const dctPts = [
    new THREE.Vector3(0.56, 0.15, 0.0),
    new THREE.Vector3(0.92, 0.92, 0.32),
    new THREE.Vector3(0.68, 1.56, -0.18),
    new THREE.Vector3(1.24, 1.48, 0.22),
    new THREE.Vector3(1.42, 0.85, 0.06),
    new THREE.Vector3(1.98, 1.05, 0.0)
  ];
  const dct = new THREE.Mesh(
    trackGeo(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(dctPts), 56, 0.135, 14, false)),
    dctMat
  );
  dct.castShadow = true;
  group.add(dct);
  registerPart(dct, 'dct');
  anchorPositions.set('dct', new THREE.Vector3(1.05, 1.66, 0.28));

  // Vertical Collecting Duct with incoming stubs from neighboring nephrons
  const duct = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.24, 0.28, 4.9, 20)), ductMat);
  duct.position.set(2.12, -0.25, 0);
  duct.castShadow = true;
  group.add(duct);
  registerPart(duct, 'collecting');

  [1.82, 0.08, -1.15].forEach((sy, i) => {
    const stub = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.09, 0.1, 0.55, 10)), ductMat);
    stub.position.set(2.42, sy, 0);
    stub.rotation.z = i % 2 === 0 ? 1.15 : 1.35;
    group.add(stub);
    registerPart(stub, 'collecting');
  });
  anchorPositions.set('collecting', new THREE.Vector3(2.15, -0.45, 0.45));

  return ctx.finish();
}

// ============================================================
// 3. HUMAN BRAIN (Forebrain, Midbrain, Hindbrain)
// ============================================================
export function buildBrain(): BuiltBioModel {
  const ctx = createModelContext();
  const { group, trackGeo, trackMat, registerPart, anchorPositions } = ctx;

  const cerebrumMat = trackMat(physMat(0xd4a373, { roughness: 0.48, emissive: 0x2e1d0f, emissiveIntensity: 0.15 }));
  const gyrusMat = trackMat(stdMat(0xc48b56, { roughness: 0.55, emissive: 0x29180a, emissiveIntensity: 0.12 }));
  const hypoMat = trackMat(physMat(0xe07a5f, { roughness: 0.35, emissive: 0x36140c, emissiveIntensity: 0.22 }));
  const midMat = trackMat(physMat(0x6ba38a, { roughness: 0.4, emissive: 0x0f2d20, emissiveIntensity: 0.18 }));
  const cerebellumMat = trackMat(physMat(0xb57b5a, { roughness: 0.52, emissive: 0x29150b, emissiveIntensity: 0.16 }));
  const ponsMat = trackMat(physMat(0x5a8fbd, { roughness: 0.38, emissive: 0x0d1d2b, emissiveIntensity: 0.16 }));
  const medullaMat = trackMat(physMat(0x8ea89a, { roughness: 0.42, emissive: 0x17241e, emissiveIntensity: 0.16 }));

  // Paired Cerebral Hemispheres
  [-0.58, 0.58].forEach((sideX) => {
    const hemi = new THREE.Mesh(trackGeo(new THREE.SphereGeometry(1.18, 32, 26)), cerebrumMat);
    hemi.scale.set(0.68, 0.92, 1.38);
    hemi.position.set(sideX, 0.68, 0.05);
    hemi.castShadow = true;
    group.add(hemi);
    registerPart(hemi, 'cerebrum');

    // Raised folded gyri ribbons along outer cortical surface
    for (let r = 0; r < 5; r++) {
      const yOff = 0.25 + r * 0.28;
      const pts: THREE.Vector3[] = [];
      for (let s = 0; s <= 10; s++) {
        const t = (s / 10) * Math.PI - Math.PI / 2;
        const x = sideX + Math.sign(sideX) * (0.64 - Math.abs(t) * 0.16);
        const y = yOff + Math.sin(s * 1.6 + r) * 0.1;
        const z = Math.sin(t) * 1.28;
        pts.push(new THREE.Vector3(x, y, z));
      }
      const gyrus = new THREE.Mesh(
        trackGeo(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 28, 0.095, 10, false)),
        gyrusMat
      );
      group.add(gyrus);
      registerPart(gyrus, 'cerebrum');
    }
  });
  anchorPositions.set('cerebrum', new THREE.Vector3(0.45, 1.82, 0.35));

  // Thalamus / Hypothalamus core tucked underneath + pituitary bud
  const hypo = new THREE.Mesh(trackGeo(new THREE.SphereGeometry(0.48, 22, 20)), hypoMat);
  hypo.scale.set(1.1, 0.72, 1.0);
  hypo.position.set(0, 0.15, 0.12);
  group.add(hypo);
  registerPart(hypo, 'thalamus');

  const pit = new THREE.Mesh(trackGeo(new THREE.SphereGeometry(0.14, 14, 14)), hypoMat);
  pit.position.set(0, -0.22, 0.56);
  group.add(pit);
  registerPart(pit, 'thalamus');
  anchorPositions.set('thalamus', new THREE.Vector3(0.55, 0.12, 0.65));

  // Midbrain column
  const midbrain = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.32, 0.3, 0.62, 18)), midMat);
  midbrain.position.set(0, -0.25, -0.15);
  midbrain.rotation.x = 0.22;
  group.add(midbrain);
  registerPart(midbrain, 'midbrain');
  anchorPositions.set('midbrain', new THREE.Vector3(0.38, -0.25, 0.28));

  // Cerebellum paired finely ridged folia lobes
  [-0.45, 0.45].forEach((cx) => {
    const lobe = new THREE.Mesh(trackGeo(new THREE.SphereGeometry(0.62, 24, 20)), cerebellumMat);
    lobe.scale.set(0.95, 0.72, 0.85);
    lobe.position.set(cx, -0.58, -0.92);
    lobe.castShadow = true;
    group.add(lobe);
    registerPart(lobe, 'cerebellum');
    // Folia striations
    for (let f = -2; f <= 2; f++) {
      const ring = new THREE.Mesh(trackGeo(new THREE.TorusGeometry(0.46 - Math.abs(f) * 0.04, 0.032, 8, 22, Math.PI * 1.1)), cerebellumMat);
      ring.position.set(cx, -0.58 + f * 0.11, -0.96);
      ring.rotation.x = Math.PI / 2;
      ring.rotation.z = Math.PI * 0.45;
      group.add(ring);
      registerPart(ring, 'cerebellum');
    }
  });
  anchorPositions.set('cerebellum', new THREE.Vector3(0.75, -0.55, -1.35));

  // Pons rounded bridge
  const pons = new THREE.Mesh(trackGeo(new THREE.SphereGeometry(0.38, 22, 18)), ponsMat);
  pons.scale.set(1.05, 0.85, 0.95);
  pons.position.set(0, -0.78, -0.1);
  group.add(pons);
  registerPart(pons, 'pons');
  anchorPositions.set('pons', new THREE.Vector3(0.42, -0.78, 0.36));

  // Medulla Oblongata tapering downward to spinal cord
  const medulla = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.28, 0.19, 1.18, 18)), medullaMat);
  medulla.position.set(0, -1.55, -0.32);
  medulla.rotation.x = 0.25;
  group.add(medulla);
  registerPart(medulla, 'medulla');
  anchorPositions.set('medulla', new THREE.Vector3(0.35, -1.58, -0.05));

  return ctx.finish();
}

// ============================================================
// 4. NEURON (Dendrites, Soma, Axon, Myelin Sheath, Nerve Endings)
// ============================================================
export function buildNeuron(): BuiltBioModel {
  const ctx = createModelContext();
  const { group, trackGeo, trackMat, registerPart, anchorPositions } = ctx;

  const dendMat = trackMat(stdMat(0x84b09a, { roughness: 0.44, emissive: 0x162b21, emissiveIntensity: 0.15 }));
  const somaMat = trackMat(physMat(0xd4a373, { roughness: 0.36, emissive: 0x33200f, emissiveIntensity: 0.18 }));
  const nucMat = trackMat(physMat(0x6c6ea0, { roughness: 0.32, emissive: 0x1a1a36, emissiveIntensity: 0.22 }));
  const axonMat = trackMat(stdMat(0xe9c46a, { roughness: 0.34, emissive: 0x36270a, emissiveIntensity: 0.2 }));
  const myelinMat = trackMat(physMat(0x5a8fbd, { roughness: 0.28, clearcoat: 0.55, emissive: 0x0e2030, emissiveIntensity: 0.18 }));
  const termMat = trackMat(physMat(0xe07a5f, { roughness: 0.34, emissive: 0x36140c, emissiveIntensity: 0.22 }));

  // Soma (Cell Body) positioned on the left
  const somaPos = new THREE.Vector3(-2.35, 0.05, 0);
  const soma = new THREE.Mesh(trackGeo(new THREE.SphereGeometry(0.76, 28, 24)), somaMat);
  soma.position.copy(somaPos);
  soma.scale.set(1.05, 0.96, 0.88);
  soma.castShadow = true;
  group.add(soma);
  registerPart(soma, 'soma');

  // Visible nucleus peeking cleanly inside soma front
  const nuc = new THREE.Mesh(trackGeo(new THREE.SphereGeometry(0.32, 22, 20)), nucMat);
  nuc.position.set(somaPos.x, somaPos.y, somaPos.z + 0.52);
  group.add(nuc);
  registerPart(nuc, 'soma');
  anchorPositions.set('soma', new THREE.Vector3(-2.35, 0.92, 0.2));

  // Radiating Dendrites with secondary forks
  const dendDirs: THREE.Vector3[] = [
    new THREE.Vector3(-1.0, 0.85, 0.25),
    new THREE.Vector3(-1.1, 0.35, -0.35),
    new THREE.Vector3(-1.15, -0.25, 0.3),
    new THREE.Vector3(-0.92, -0.82, -0.2),
    new THREE.Vector3(-0.2, 1.1, -0.2),
    new THREE.Vector3(-0.25, -1.08, 0.25)
  ];
  dendDirs.forEach((d) => {
    const start = somaPos.clone().addScaledVector(d.clone().normalize(), 0.58);
    const mid = somaPos.clone().addScaledVector(d, 0.98);
    const end = somaPos.clone().addScaledVector(d, 1.38);
    const branch = new THREE.Mesh(
      trackGeo(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([start, mid, end]), 18, 0.068, 8, false)),
      dendMat
    );
    group.add(branch);
    registerPart(branch, 'dendrites');

    // Fork twig
    const forkEnd = end.clone().add(new THREE.Vector3(-0.25, d.y > 0 ? 0.26 : -0.26, 0.18));
    const twig = new THREE.Mesh(
      trackGeo(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([mid, forkEnd]), 12, 0.04, 8, false)),
      dendMat
    );
    group.add(twig);
    registerPart(twig, 'dendrites');
  });
  anchorPositions.set('dendrites', new THREE.Vector3(-3.35, 0.98, 0.3));

  // Long central Axon shaft
  const axonPts = [
    new THREE.Vector3(-1.62, 0.05, 0),
    new THREE.Vector3(-0.2, 0.0, 0.05),
    new THREE.Vector3(1.2, 0.06, -0.04),
    new THREE.Vector3(2.45, 0.0, 0)
  ];
  const axonCurve = new THREE.CatmullRomCurve3(axonPts);
  const axon = new THREE.Mesh(trackGeo(new THREE.TubeGeometry(axonCurve, 44, 0.095, 14, false)), axonMat);
  group.add(axon);
  registerPart(axon, 'axon');
  anchorPositions.set('axon', new THREE.Vector3(-1.18, 0.26, 0.25));

  // 4 Segmented Myelin Sheath capsules leaving bare Nodes of Ranvier
  const sheathGeo = trackGeo(new THREE.CapsuleGeometry(0.24, 0.56, 10, 20));
  sheathGeo.rotateZ(Math.PI / 2);
  [0.24, 0.44, 0.64, 0.84].forEach((t) => {
    const pos = axonCurve.getPoint(t);
    const seg = new THREE.Mesh(sheathGeo, myelinMat);
    seg.position.copy(pos);
    seg.castShadow = true;
    group.add(seg);
    registerPart(seg, 'myelin');
  });
  anchorPositions.set('myelin', new THREE.Vector3(0.55, 0.44, 0.25));

  // Branched Axon Terminals / Nerve Endings with synaptic bulbs
  const termBase = new THREE.Vector3(2.45, 0.0, 0);
  const tipOffsets: Array<[number, number, number]> = [
    [0.92, 0.62, 0.28],
    [1.08, 0.25, -0.32],
    [1.02, -0.22, 0.35],
    [0.88, -0.68, -0.22],
    [1.18, 0.0, 0.05]
  ];
  const knobGeo = trackGeo(new THREE.SphereGeometry(0.125, 14, 14));
  tipOffsets.forEach(([ox, oy, oz]) => {
    const end = termBase.clone().add(new THREE.Vector3(ox, oy, oz));
    const mid = termBase.clone().lerp(end, 0.55).add(new THREE.Vector3(0, oy * 0.15, 0));
    const twig = new THREE.Mesh(
      trackGeo(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([termBase, mid, end]), 14, 0.045, 8, false)),
      termMat
    );
    group.add(twig);
    registerPart(twig, 'terminals');

    const knob = new THREE.Mesh(knobGeo, termMat);
    knob.position.copy(end);
    group.add(knob);
    registerPart(knob, 'terminals');
  });
  anchorPositions.set('terminals', new THREE.Vector3(3.38, 0.72, 0.25));

  return ctx.finish();
}

// ============================================================
// 5. L.S. OF A FLOWER (Sepals, Petals, Stamen, Pistil/Ovary Cutaway)
// ============================================================
export function buildFlowerLS(): BuiltBioModel {
  const ctx = createModelContext();
  const { group, trackGeo, trackMat, registerPart, anchorPositions } = ctx;

  const greenMat = trackMat(stdMat(0x5e9b6e, { roughness: 0.52, side: THREE.DoubleSide, emissive: 0x0f2616, emissiveIntensity: 0.15 }));
  const petalMat = trackMat(physMat(0xe8c6a2, { roughness: 0.42, clearcoat: 0.2, side: THREE.DoubleSide, emissive: 0x302112, emissiveIntensity: 0.14 }));
  const stamenMat = trackMat(physMat(0xd4a373, { roughness: 0.35, emissive: 0x36220c, emissiveIntensity: 0.18 }));
  const pistilMat = trackMat(physMat(0xe07a5f, { roughness: 0.36, emissive: 0x33140c, emissiveIntensity: 0.16 }));
  const ovaryMat = trackMat(physMat(0x7ea888, { roughness: 0.38, side: THREE.DoubleSide, emissive: 0x132b18, emissiveIntensity: 0.15 }));
  const ovuleMat = trackMat(physMat(0xf5e9d3, { roughness: 0.3, emissive: 0x302719, emissiveIntensity: 0.2 }));

  // Pedicel & swollen receptacle
  const pedicel = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.18, 0.22, 1.35, 16)), greenMat);
  pedicel.position.y = -2.05;
  group.add(pedicel);
  registerPart(pedicel, 'sepals');

  const receptacle = new THREE.Mesh(trackGeo(new THREE.SphereGeometry(0.72, 22, 16)), greenMat);
  receptacle.scale.set(1.25, 0.65, 1.0);
  receptacle.position.y = -1.25;
  group.add(receptacle);
  registerPart(receptacle, 'sepals');

  // Sepals curving outward (front left & right + back pairs so L.S. cutaway is open!)
  const sepalShape = new THREE.Shape();
  sepalShape.moveTo(0, 0);
  sepalShape.quadraticCurveTo(0.32, 0.45, 0.1, 1.25);
  sepalShape.quadraticCurveTo(-0.22, 0.45, 0, 0);
  const sepalGeo = trackGeo(new THREE.ExtrudeGeometry(sepalShape, { depth: 0.06, bevelEnabled: true, bevelThickness: 0.02, bevelSize: 0.02, bevelSegments: 1 }));
  sepalGeo.translate(0, 0, -0.03);

  [-1, 1].forEach((dir) => {
    const s = new THREE.Mesh(sepalGeo, greenMat);
    s.position.set(dir * 0.62, -1.2, 0);
    s.rotation.z = dir * -1.18;
    group.add(s);
    registerPart(s, 'sepals');
  });
  anchorPositions.set('sepals', new THREE.Vector3(-1.45, -1.48, 0.2));

  // Broad curved Petals (left, right, back-left, back-right keeping front open for L.S.!)
  const petalShape = new THREE.Shape();
  petalShape.moveTo(0, 0);
  petalShape.bezierCurveTo(0.68, 0.65, 0.82, 1.85, 0.0, 2.35);
  petalShape.bezierCurveTo(-0.82, 1.85, -0.68, 0.65, 0, 0);
  const petalGeo = trackGeo(new THREE.ExtrudeGeometry(petalShape, { depth: 0.05, bevelEnabled: true, bevelThickness: 0.02, bevelSize: 0.02, bevelSegments: 1 }));
  petalGeo.translate(0, 0, -0.025);

  const petalConfigs: Array<[number, number, number]> = [
    [-0.55, -0.95, 0.52],
    [0.55, -0.95, -0.52],
    [-0.38, -0.98, 0.34],
    [0.38, -0.98, -0.34]
  ];
  petalConfigs.forEach(([px, py, rz], idx) => {
    const p = new THREE.Mesh(petalGeo, petalMat);
    p.position.set(px, py, idx < 2 ? -0.15 : -0.65);
    p.rotation.z = rz;
    p.rotation.y = idx < 2 ? (idx === 0 ? 0.22 : -0.22) : (idx === 2 ? 0.65 : -0.65);
    p.castShadow = true;
    group.add(p);
    registerPart(p, 'petals');
  });
  anchorPositions.set('petals', new THREE.Vector3(1.62, 0.65, 0.15));

  // 4 Stamens (Filament + bilobed Anther)
  [-0.95, -0.62, 0.62, 0.95].forEach((sx, i) => {
    const h = i === 1 || i === 2 ? 2.15 : 1.85;
    const pts = [
      new THREE.Vector3(sx * 0.48, -0.95, 0.02),
      new THREE.Vector3(sx * 0.85, -0.1, 0.06),
      new THREE.Vector3(sx * 1.12, h - 0.95, 0.08)
    ];
    const fil = new THREE.Mesh(trackGeo(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 18, 0.045, 8, false)), stamenMat);
    group.add(fil);
    registerPart(fil, 'stamen');

    const tip = pts[2];
    const antherL = new THREE.Mesh(trackGeo(new THREE.CapsuleGeometry(0.095, 0.22, 6, 12)), stamenMat);
    antherL.position.set(tip.x - 0.06, tip.y + 0.08, tip.z);
    antherL.rotation.z = sx > 0 ? -0.4 : 0.4;
    const antherR = antherL.clone();
    antherR.position.x = tip.x + 0.06;
    group.add(antherL, antherR);
    registerPart(antherL, 'stamen');
    registerPart(antherR, 'stamen');
  });
  anchorPositions.set('stamen', new THREE.Vector3(-1.12, 1.15, 0.2));

  // Central Pistil Cutaway Ovary with inner Ovules
  const ovaryShell = new THREE.Mesh(
    trackGeo(new THREE.SphereGeometry(0.68, 28, 22, Math.PI * 0.95, Math.PI * 1.1, 0, Math.PI)),
    ovaryMat
  );
  ovaryShell.scale.set(0.95, 1.15, 0.92);
  ovaryShell.position.set(0, -0.48, 0);
  ovaryShell.rotation.y = Math.PI * 0.5;
  group.add(ovaryShell);
  registerPart(ovaryShell, 'ovary');

  // 4 inner ovules clearly visible inside the cutaway chamber
  [
    [-0.18, -0.22, 0.06],
    [0.18, -0.22, 0.06],
    [-0.18, -0.62, 0.06],
    [0.18, -0.62, 0.06]
  ].forEach(([ox, oy, oz]) => {
    const ov = new THREE.Mesh(trackGeo(new THREE.SphereGeometry(0.145, 16, 14)), ovuleMat);
    ov.position.set(ox, oy, oz);
    group.add(ov);
    registerPart(ov, 'ovary');
  });
  anchorPositions.set('ovary', new THREE.Vector3(0.0, -0.52, 0.52));

  // Style column & bilobed sticky Stigma
  const style = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.11, 0.17, 1.68, 16)), pistilMat);
  style.position.y = 1.05;
  group.add(style);
  registerPart(style, 'stigma-style');

  const stigmaL = new THREE.Mesh(trackGeo(new THREE.SphereGeometry(0.22, 18, 14)), pistilMat);
  stigmaL.scale.set(1.15, 0.72, 0.9);
  stigmaL.position.set(-0.14, 1.94, 0);
  const stigmaR = stigmaL.clone();
  stigmaR.position.x = 0.14;
  group.add(stigmaL, stigmaR);
  registerPart(stigmaL, 'stigma-style');
  registerPart(stigmaR, 'stigma-style');
  anchorPositions.set('stigma-style', new THREE.Vector3(0.0, 2.02, 0.28));

  return ctx.finish();
}

// ============================================================
// 6. HUMAN RESPIRATORY SYSTEM (Trachea, Bronchi, Bronchioles, Lungs, Alveoli)
// ============================================================
export function buildRespiratorySystem(): BuiltBioModel {
  const ctx = createModelContext();
  const { group, trackGeo, trackMat, registerPart, anchorPositions } = ctx;

  const tracheaMat = trackMat(stdMat(0xb8d4c9, { roughness: 0.44, emissive: 0x1a2e26, emissiveIntensity: 0.15 }));
  const bronchiMat = trackMat(physMat(0x7da896, { roughness: 0.4, emissive: 0x12261e, emissiveIntensity: 0.16 }));
  const bioleMat = trackMat(stdMat(0xd4a373, { roughness: 0.42, emissive: 0x2e1d0f, emissiveIntensity: 0.16 }));
  const lungMat = trackMat(
    physMat(0xc77a6c, {
      roughness: 0.42,
      transparent: true,
      opacity: 0.32,
      depthWrite: false,
      side: THREE.DoubleSide,
      emissive: 0x2e130f,
      emissiveIntensity: 0.18
    })
  );
  const alveoliMat = trackMat(physMat(0xe8b8a2, { roughness: 0.32, clearcoat: 0.3, emissive: 0x382016, emissiveIntensity: 0.2 }));

  // Vertical Trachea + C-shaped cartilage rings
  const trachea = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.28, 0.28, 2.25, 22)), tracheaMat);
  trachea.position.y = 1.65;
  group.add(trachea);
  registerPart(trachea, 'trachea');

  const ringGeo = trackGeo(new THREE.TorusGeometry(0.305, 0.045, 10, 24, Math.PI * 1.65));
  for (let i = 0; i < 8; i++) {
    const r = new THREE.Mesh(ringGeo, tracheaMat);
    r.position.y = 0.85 + i * 0.24;
    r.rotation.x = Math.PI / 2;
    r.rotation.z = Math.PI * 0.68;
    group.add(r);
    registerPart(r, 'trachea');
  }
  anchorPositions.set('trachea', new THREE.Vector3(0.0, 2.1, 0.42));

  // Primary Bronchi splitting left and right
  [-1, 1].forEach((dir) => {
    const pts = [
      new THREE.Vector3(0, 0.65, 0),
      new THREE.Vector3(dir * 0.65, 0.32, 0),
      new THREE.Vector3(dir * 1.25, -0.05, 0.02)
    ];
    const b = new THREE.Mesh(
      trackGeo(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 22, 0.18, 12, false)),
      bronchiMat
    );
    group.add(b);
    registerPart(b, 'bronchi');
  });
  anchorPositions.set('bronchi', new THREE.Vector3(-0.78, 0.42, 0.32));

  // Translucent Lung Shells (slightly tilted cone-ovoids)
  [-1, 1].forEach((dir) => {
    const lung = new THREE.Mesh(trackGeo(new THREE.SphereGeometry(1.38, 32, 26)), lungMat);
    lung.scale.set(0.84, 1.48, 0.78);
    lung.position.set(dir * 1.42, -0.58, 0);
    lung.rotation.z = dir * -0.14;
    lung.renderOrder = 6;
    group.add(lung);
    registerPart(lung, 'lungs');
  });
  anchorPositions.set('lungs', new THREE.Vector3(-2.12, -0.1, 0.45));

  // Branching Bronchioles inside both lungs + Alveolar grape clusters
  const alvGeo = trackGeo(new THREE.SphereGeometry(0.115, 12, 12));
  [-1, 1].forEach((dir) => {
    const root = new THREE.Vector3(dir * 1.2, -0.05, 0.02);
    const branches: Array<[number, number, number]> = [
      [dir * 1.75, 0.42, 0.16],
      [dir * 1.92, -0.25, -0.18],
      [dir * 1.78, -0.95, 0.22],
      [dir * 1.22, -1.25, -0.12],
      [dir * 0.98, -0.68, 0.24]
    ];
    branches.forEach(([bx, by, bz]) => {
      const tip = new THREE.Vector3(bx, by, bz);
      const tube = new THREE.Mesh(
        trackGeo(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([root, tip]), 14, 0.06, 8, false)),
        bioleMat
      );
      group.add(tube);
      registerPart(tube, 'bronchioles');

      // Grape-like alveoli cluster around every bronchiole tip
      for (let k = 0; k < 5; k++) {
        const ang = (k / 5) * Math.PI * 2;
        const sac = new THREE.Mesh(alvGeo, alveoliMat);
        sac.position.set(
          tip.x + Math.cos(ang) * 0.13,
          tip.y + Math.sin(ang) * 0.13,
          tip.z + ((k % 2 === 0 ? 1 : -1) * 0.08)
        );
        group.add(sac);
        registerPart(sac, 'alveoli');
      }
    });
  });
  anchorPositions.set('bronchioles', new THREE.Vector3(-1.55, -0.58, 0.35));
  anchorPositions.set('alveoli', new THREE.Vector3(1.88, -0.98, 0.35));

  return ctx.finish();
}
