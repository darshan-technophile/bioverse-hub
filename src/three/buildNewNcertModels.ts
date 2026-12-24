import * as THREE from 'three';
import { BuiltBioModel, createModelContext, physMat, stdMat } from './modelUtils';

// ============================================================
// NEW CLASS 10: HUMAN DIGESTIVE SYSTEM (Alimentary Canal & Glands)
// ============================================================
export function buildDigestiveSystem(): BuiltBioModel {
  const ctx = createModelContext();
  const { group, trackGeo, trackMat, registerPart, anchorPositions } = ctx;

  const esoMat = trackMat(physMat(0xd4a373, { roughness: 0.38, emissive: 0x2c1e10, emissiveIntensity: 0.15 }));
  const liverMat = trackMat(physMat(0x8e3b31, { roughness: 0.32, clearcoat: 0.45, emissive: 0x2a0f0c, emissiveIntensity: 0.18 }));
  const gallMat = trackMat(physMat(0x6ba368, { roughness: 0.28, clearcoat: 0.55, emissive: 0x102e12, emissiveIntensity: 0.22 }));
  const stomachMat = trackMat(physMat(0xc86452, { roughness: 0.35, clearcoat: 0.4, emissive: 0x30140f, emissiveIntensity: 0.18 }));
  const pancMat = trackMat(stdMat(0xe9c46a, { roughness: 0.48, emissive: 0x33270d, emissiveIntensity: 0.18 }));
  const smallIntMat = trackMat(physMat(0xe09f87, { roughness: 0.36, clearcoat: 0.3, emissive: 0x2e1a14, emissiveIntensity: 0.16 }));
  const largeIntMat = trackMat(physMat(0x9b6b59, { roughness: 0.44, emissive: 0x221510, emissiveIntensity: 0.15 }));

  // Oesophagus tube running cleanly down from mouth region
  const esoCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0.05, 2.85, -0.05),
    new THREE.Vector3(0.04, 2.1, -0.08),
    new THREE.Vector3(0.08, 1.38, 0.02),
    new THREE.Vector3(0.22, 1.02, 0.12),
  ]);
  const oesophagus = new THREE.Mesh(
    trackGeo(new THREE.TubeGeometry(esoCurve, 32, 0.15, 16, false)),
    esoMat
  );
  oesophagus.castShadow = true;
  group.add(oesophagus);
  registerPart(oesophagus, 'oesophagus');
  anchorPositions.set('oesophagus', new THREE.Vector3(0.16, 2.35, 0.22));

  // Liver (two sculpted lobes on viewer's left / anatomical right)
  const liverRight = new THREE.Mesh(trackGeo(new THREE.SphereGeometry(0.92, 32, 24)), liverMat);
  liverRight.scale.set(1.18, 0.72, 0.68);
  liverRight.position.set(-0.78, 0.88, 0.18);
  liverRight.rotation.z = 0.26;
  liverRight.castShadow = true;
  group.add(liverRight);
  registerPart(liverRight, 'liver');

  const liverLeft = new THREE.Mesh(trackGeo(new THREE.SphereGeometry(0.56, 24, 20)), liverMat);
  liverLeft.scale.set(1.25, 0.56, 0.55);
  liverLeft.position.set(0.05, 1.08, 0.26);
  liverLeft.rotation.z = -0.18;
  group.add(liverLeft);
  registerPart(liverLeft, 'liver');
  anchorPositions.set('liver', new THREE.Vector3(-1.12, 1.06, 0.68));

  // Gall bladder tucked neatly underneath the right lobe
  const gall = new THREE.Mesh(trackGeo(new THREE.SphereGeometry(0.2, 20, 16)), gallMat);
  gall.scale.set(0.82, 1.25, 0.82);
  gall.position.set(-0.56, 0.34, 0.38);
  gall.rotation.z = -0.35;
  group.add(gall);
  registerPart(gall, 'gall-bladder');
  anchorPositions.set('gall-bladder', new THREE.Vector3(-0.62, 0.24, 0.62));

  // J-Shaped Stomach
  const stomachCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0.22, 1.02, 0.12),
    new THREE.Vector3(0.66, 0.94, 0.18),
    new THREE.Vector3(0.92, 0.42, 0.22),
    new THREE.Vector3(0.68, -0.12, 0.18),
    new THREE.Vector3(0.18, -0.18, 0.08),
    new THREE.Vector3(-0.18, -0.1, -0.04),
  ]);
  const stomach = new THREE.Mesh(
    trackGeo(new THREE.TubeGeometry(stomachCurve, 42, 0.36, 20, false)),
    stomachMat
  );
  stomach.scale.set(1.0, 1.08, 0.88);
  stomach.castShadow = true;
  group.add(stomach);
  registerPart(stomach, 'stomach');
  anchorPositions.set('stomach', new THREE.Vector3(0.88, 0.45, 0.56));

  // Leaf-shaped Pancreas tucked horizontally behind lower stomach
  const pancreasCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.12, -0.25, -0.18),
    new THREE.Vector3(0.32, -0.28, -0.2),
    new THREE.Vector3(0.76, -0.14, -0.22),
    new THREE.Vector3(1.12, -0.04, -0.22),
  ]);
  const pancreas = new THREE.Mesh(
    trackGeo(new THREE.TubeGeometry(pancreasCurve, 28, 0.16, 14, false)),
    pancMat
  );
  pancreas.scale.set(1.0, 0.72, 0.78);
  group.add(pancreas);
  registerPart(pancreas, 'pancreas');
  anchorPositions.set('pancreas', new THREE.Vector3(0.92, -0.16, 0.05));

  // Coiled Small Intestine packed cleanly inside colon frame
  const smallPts: THREE.Vector3[] = [];
  for (let i = 0; i <= 60; i++) {
    const t = i / 60;
    const x = Math.sin(t * Math.PI * 7.5) * 0.68 * (1 - t * 0.12);
    const y = -0.58 - t * 1.32;
    const z = Math.cos(t * Math.PI * 15) * 0.18 + 0.16;
    smallPts.push(new THREE.Vector3(x, y, z));
  }
  const smallInt = new THREE.Mesh(
    trackGeo(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(smallPts), 140, 0.125, 12, false)),
    smallIntMat
  );
  smallInt.castShadow = true;
  group.add(smallInt);
  registerPart(smallInt, 'small-intestine');
  anchorPositions.set('small-intestine', new THREE.Vector3(0.05, -1.25, 0.54));

  // Large Intestine (ascending, transverse, descending colon, rectum)
  const colonPts = [
    new THREE.Vector3(-0.98, -1.96, 0.06),
    new THREE.Vector3(-1.06, -1.22, 0.04),
    new THREE.Vector3(-1.02, -0.45, 0.08),
    new THREE.Vector3(-0.35, -0.34, 0.24),
    new THREE.Vector3(0.45, -0.36, 0.24),
    new THREE.Vector3(1.04, -0.48, 0.08),
    new THREE.Vector3(1.06, -1.35, 0.04),
    new THREE.Vector3(0.92, -2.02, 0.02),
    new THREE.Vector3(0.18, -2.26, -0.05),
    new THREE.Vector3(0.02, -2.78, -0.08),
  ];
  const largeInt = new THREE.Mesh(
    trackGeo(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(colonPts), 84, 0.22, 16, false)),
    largeIntMat
  );
  largeInt.castShadow = true;
  group.add(largeInt);
  registerPart(largeInt, 'large-intestine');
  anchorPositions.set('large-intestine', new THREE.Vector3(-1.12, -1.25, 0.34));

  return ctx.finish(undefined, { explodeStrength: 0.72 });
}

// ============================================================
// NEW CLASS 11: HUMAN EAR (Outer, Middle & Inner Ear Anatomy)
// ============================================================
export function buildHumanEar(): BuiltBioModel {
  const ctx = createModelContext();
  const { group, trackGeo, trackMat, registerPart, anchorPositions } = ctx;

  const pinnaMat = trackMat(physMat(0xd4a373, { roughness: 0.44, clearcoat: 0.22, emissive: 0x2b1c0e, emissiveIntensity: 0.14 }));
  const canalMat = trackMat(stdMat(0xc48b63, { roughness: 0.5, side: THREE.DoubleSide, emissive: 0x24160e, emissiveIntensity: 0.12 }));
  const drumMat = trackMat(physMat(0xe8d9c5, { roughness: 0.28, transparent: true, opacity: 0.88, side: THREE.DoubleSide, emissive: 0x2c2419, emissiveIntensity: 0.14 }));
  const ossicleMat = trackMat(physMat(0xf4efe6, { roughness: 0.3, metalness: 0.12, clearcoat: 0.5, emissive: 0x24201a, emissiveIntensity: 0.15 }));
  const canalSemiMat = trackMat(physMat(0x5a8fbd, { roughness: 0.26, clearcoat: 0.65, emissive: 0x0d2133, emissiveIntensity: 0.22 }));
  const cochleaMat = trackMat(physMat(0x6ba38a, { roughness: 0.28, clearcoat: 0.6, emissive: 0x102b20, emissiveIntensity: 0.22 }));
  const nerveMat = trackMat(physMat(0xe9c46a, { roughness: 0.34, emissive: 0x36280d, emissiveIntensity: 0.22 }));

  // Outer Pinna (sculpted auricle rim curving left)
  const pinnaCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-2.35, -0.52, 0.2),
    new THREE.Vector3(-2.78, -0.25, 0.25),
    new THREE.Vector3(-2.98, 0.62, 0.22),
    new THREE.Vector3(-2.68, 1.48, 0.12),
    new THREE.Vector3(-2.05, 1.38, 0.02),
    new THREE.Vector3(-1.98, 0.35, 0.08),
  ]);
  const pinnaRim = new THREE.Mesh(
    trackGeo(new THREE.TubeGeometry(pinnaCurve, 44, 0.26, 16, false)),
    pinnaMat
  );
  pinnaRim.castShadow = true;
  group.add(pinnaRim);
  registerPart(pinnaRim, 'pinna');

  const pinnaBowl = new THREE.Mesh(trackGeo(new THREE.SphereGeometry(0.75, 24, 20)), pinnaMat);
  pinnaBowl.scale.set(0.32, 1.15, 0.86);
  pinnaBowl.position.set(-2.38, 0.42, 0.02);
  pinnaBowl.rotation.z = -0.18;
  group.add(pinnaBowl);
  registerPart(pinnaBowl, 'pinna');
  anchorPositions.set('pinna', new THREE.Vector3(-2.78, 1.05, 0.36));

  // External Auditory Canal (cutaway half-tube leading inward)
  const canalGeo = trackGeo(new THREE.CylinderGeometry(0.36, 0.3, 1.72, 28, 1, true, Math.PI * 0.25, Math.PI * 1.5));
  canalGeo.rotateZ(Math.PI / 2);
  const canal = new THREE.Mesh(canalGeo, canalMat);
  canal.position.set(-1.32, 0.22, 0);
  group.add(canal);
  registerPart(canal, 'canal');
  anchorPositions.set('canal', new THREE.Vector3(-1.28, 0.62, 0.28));

  // Tympanic Membrane (Eardrum) tilted oval disc
  const drum = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.34, 0.34, 0.05, 32)), drumMat);
  drum.rotation.z = Math.PI / 2 - 0.28;
  drum.position.set(-0.46, 0.22, 0);
  group.add(drum);
  registerPart(drum, 'tympanum');
  anchorPositions.set('tympanum', new THREE.Vector3(-0.48, -0.25, 0.32));

  // Middle Ear Ossicles: Malleus (Hammer), Incus (Anvil), Stapes (Stirrup)
  const malleus = new THREE.Mesh(trackGeo(new THREE.CapsuleGeometry(0.065, 0.42, 8, 12)), ossicleMat);
  malleus.position.set(-0.24, 0.46, 0.02);
  malleus.rotation.z = 0.48;
  group.add(malleus);
  registerPart(malleus, 'ossicles');

  const incus = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.24, 0.28, 0.14)), ossicleMat);
  incus.position.set(0.08, 0.56, 0.02);
  incus.rotation.z = -0.35;
  group.add(incus);
  registerPart(incus, 'ossicles');

  const stapes = new THREE.Mesh(trackGeo(new THREE.TorusGeometry(0.14, 0.042, 10, 20)), ossicleMat);
  stapes.position.set(0.38, 0.38, 0.02);
  stapes.rotation.y = Math.PI / 2;
  group.add(stapes);
  registerPart(stapes, 'ossicles');
  anchorPositions.set('ossicles', new THREE.Vector3(0.05, 0.85, 0.24));

  // Eustachian Tube descending from middle ear cavity
  const eustCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.08, -0.05, 0.0),
    new THREE.Vector3(-0.18, -0.82, 0.05),
    new THREE.Vector3(-0.35, -1.62, 0.12),
  ]);
  const eustachian = new THREE.Mesh(
    trackGeo(new THREE.TubeGeometry(eustCurve, 24, 0.14, 14, false)),
    canalMat
  );
  group.add(eustachian);
  registerPart(eustachian, 'eustachian');
  anchorPositions.set('eustachian', new THREE.Vector3(-0.32, -1.35, 0.32));

  // Three orthogonal Semicircular Canals (vestibular balance)
  const semiSpecs: Array<[number, number, number, number, number, number]> = [
    [0.92, 1.04, 0.0, 0.0, 0.0, 0.25],
    [1.18, 0.72, 0.22, Math.PI / 2, 0.15, 0.0],
    [0.72, 0.82, -0.22, 0.2, Math.PI / 2, 0.0],
  ];
  semiSpecs.forEach(([sx, sy, sz, rx, ry, rz]) => {
    const loop = new THREE.Mesh(
      trackGeo(new THREE.TorusGeometry(0.46, 0.085, 14, 36, Math.PI * 1.45)),
      canalSemiMat
    );
    loop.position.set(sx, sy, sz);
    loop.rotation.set(rx, ry, rz);
    loop.castShadow = true;
    group.add(loop);
    registerPart(loop, 'semicircular');
  });
  anchorPositions.set('semicircular', new THREE.Vector3(1.12, 1.48, 0.18));

  // Spiral Cochlea (snail-shell auditory organ)
  const cochleaPts: THREE.Vector3[] = [];
  for (let i = 0; i <= 90; i++) {
    const t = i / 90;
    const angle = t * Math.PI * 5.2;
    const r = 0.72 * (1 - t * 0.76);
    cochleaPts.push(
      new THREE.Vector3(
        1.48 + Math.cos(angle) * r,
        0.16 + Math.sin(angle) * r,
        t * 0.42 - 0.1
      )
    );
  }
  const cochlea = new THREE.Mesh(
    trackGeo(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(cochleaPts), 120, 0.16, 16, false)),
    cochleaMat
  );
  cochlea.castShadow = true;
  group.add(cochlea);
  registerPart(cochlea, 'cochlea');
  anchorPositions.set('cochlea', new THREE.Vector3(1.88, -0.22, 0.56));

  // Auditory (Vestibulocochlear) Nerve trunk exiting right
  const nerveCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(1.38, 0.25, -0.1),
    new THREE.Vector3(2.25, 0.36, -0.08),
    new THREE.Vector3(2.95, 0.42, -0.04),
  ]);
  const nerve = new THREE.Mesh(
    trackGeo(new THREE.TubeGeometry(nerveCurve, 24, 0.16, 14, false)),
    nerveMat
  );
  group.add(nerve);
  registerPart(nerve, 'auditory-nerve');
  anchorPositions.set('auditory-nerve', new THREE.Vector3(2.75, 0.68, 0.18));

  return ctx.finish(undefined, { explodeStrength: 0.68 });
}
