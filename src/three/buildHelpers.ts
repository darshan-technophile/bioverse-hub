import * as THREE from 'three';
import { createModelContext, physMat, stdMat } from './modelUtils';

export type V3 = [number, number, number];

/**
 * Small builder kit for stylised NCERT diagram models.
 * Every mesh is registered to a labelled part; every part needs an anchor
 * so BioLab3D can project its label chip onto the stage.
 */
export function modelKit() {
  const ctx = createModelContext();
  const { group, trackGeo, trackMat, registerPart, anchorPositions } = ctx;
  const mats = new Map<string, THREE.MeshStandardMaterial>();

  const mat = (part: string, color: number, opts: Partial<THREE.MeshStandardMaterialParameters> = {}) => {
    const key = `${part}:${color}:${opts.transparent ? 't' : ''}:${opts.opacity ?? 1}`;
    let m = mats.get(key);
    if (!m) {
      m = trackMat(physMat(color, { roughness: 0.38, ...opts }));
      mats.set(key, m);
    }
    return m;
  };

  const add = (mesh: THREE.Mesh, part: string, pos?: V3, rot?: V3) => {
    if (pos) mesh.position.set(...pos);
    if (rot) mesh.rotation.set(...rot);
    mesh.castShadow = true;
    group.add(mesh);
    registerPart(mesh, part);
    return mesh;
  };

  return {
    ctx,
    group,
    anchor: (part: string, pos: V3) => anchorPositions.set(part, new THREE.Vector3(...pos)),
    /** Ellipsoid. scale is the radii. */
    ball: (part: string, color: number, pos: V3, scale: V3, rot: V3 = [0, 0, 0], opts = {}) => {
      const m = new THREE.Mesh(trackGeo(new THREE.SphereGeometry(1, 28, 22)), mat(part, color, opts));
      m.scale.set(...scale);
      return add(m, part, pos, rot);
    },
    box: (part: string, color: number, pos: V3, size: V3, rot: V3 = [0, 0, 0], opts = {}) =>
      add(new THREE.Mesh(trackGeo(new THREE.BoxGeometry(...size)), mat(part, color, opts)), part, pos, rot),
    cyl: (part: string, color: number, pos: V3, rTop: number, rBot: number, h: number, rot: V3 = [0, 0, 0], opts = {}) =>
      add(new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(rTop, rBot, h, 24)), mat(part, color, opts)), part, pos, rot),
    cone: (part: string, color: number, pos: V3, r: number, h: number, rot: V3 = [0, 0, 0], opts = {}) =>
      add(new THREE.Mesh(trackGeo(new THREE.ConeGeometry(r, h, 24)), mat(part, color, opts)), part, pos, rot),
    torus: (part: string, color: number, pos: V3, r: number, tube: number, rot: V3 = [0, 0, 0], arc = Math.PI * 2, opts = {}) =>
      add(new THREE.Mesh(trackGeo(new THREE.TorusGeometry(r, tube, 14, 40, arc)), mat(part, color, opts)), part, pos, rot),
    /** Smooth tube through points. */
    tube: (part: string, color: number, pts: V3[], r: number, opts = {}) => {
      const curve = new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p)));
      return add(new THREE.Mesh(trackGeo(new THREE.TubeGeometry(curve, 40, r, 12, false)), mat(part, color, opts)), part);
    },
    /** Straight capsule-ish rod between two points. */
    rod: (part: string, color: number, a: V3, b: V3, r: number, opts = {}) => {
      const va = new THREE.Vector3(...a);
      const vb = new THREE.Vector3(...b);
      const len = va.distanceTo(vb);
      const m = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(r, r, len, 14)), mat(part, color, opts));
      m.position.copy(va).add(vb).multiplyScalar(0.5);
      m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), vb.sub(va).normalize());
      group.add(m);
      registerPart(m, part);
      return m;
    },
    /** Non-clickable decoration (still tracked for disposal). */
    deco: (color: number, pos: V3, scale: V3) => {
      const m = new THREE.Mesh(
        trackGeo(new THREE.SphereGeometry(1, 18, 14)),
        trackMat(stdMat(color, { roughness: 0.5 }))
      );
      m.scale.set(...scale);
      m.position.set(...pos);
      group.add(m);
      return m;
    }
  };
}

export type ModelKit = ReturnType<typeof modelKit>;
