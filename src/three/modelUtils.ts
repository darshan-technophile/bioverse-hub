import * as THREE from 'three';

export interface HighlightEntry {
  material: THREE.MeshStandardMaterial | THREE.MeshPhysicalMaterial;
  baseEmissive: THREE.Color;
  baseEmissiveIntensity: number;
}

export interface ExplodeEntry {
  object: THREE.Object3D;
  basePos: THREE.Vector3;
  offset: THREE.Vector3;
}

export interface BuiltBioModel {
  group: THREE.Group;
  clickableMeshes: THREE.Object3D[];
  highlightMap: Map<string, HighlightEntry[]>;
  anchorPositions: Map<string, THREE.Vector3>;
  baseAnchorPositions: Map<string, THREE.Vector3>;
  ambientObjects: THREE.Object3D[];
  /** Optional per-frame animation hook (for Mitosis, Sperm tail wave, Heart pulse, etc.) */
  update?: (elapsedSec: number, deltaSec: number) => void;
  /** Optional manual phase scrubber (0..1); null resumes live animation */
  setPhase?: (phase: number | null) => void;
  /** Optional smooth exploded view controller (0..1) */
  applyExplode: (amount: number) => void;
  dispose: () => void;
}

export interface ModelBuilderContext {
  group: THREE.Group;
  clickableMeshes: THREE.Object3D[];
  highlightMap: Map<string, HighlightEntry[]>;
  anchorPositions: Map<string, THREE.Vector3>;
  ambientObjects: THREE.Object3D[];
  trackGeo: <T extends THREE.BufferGeometry>(g: T) => T;
  trackMat: <T extends THREE.Material>(m: T) => T;
  registerPart: (mesh: THREE.Mesh, partId: string, clickable?: boolean) => void;
  finish: (
    update?: (elapsedSec: number, deltaSec: number) => void,
    opts?: {
      setPhase?: (phase: number | null) => void;
      disableAutoExplode?: boolean;
      explodeStrength?: number;
    }
  ) => BuiltBioModel;
}

export function createModelContext(): ModelBuilderContext {
  const group = new THREE.Group();
  const clickableMeshes: THREE.Object3D[] = [];
  const highlightMap = new Map<string, HighlightEntry[]>();
  const anchorPositions = new Map<string, THREE.Vector3>();
  const ambientObjects: THREE.Object3D[] = [];

  const geometries: THREE.BufferGeometry[] = [];
  const materials: THREE.Material[] = [];

  const trackGeo = <T extends THREE.BufferGeometry>(g: T): T => {
    geometries.push(g);
    return g;
  };
  const trackMat = <T extends THREE.Material>(m: T): T => {
    materials.push(m);
    return m;
  };

  const registerPart = (mesh: THREE.Mesh, partId: string, clickable = true) => {
    mesh.userData.partId = partId;
    if (clickable) {
      clickableMeshes.push(mesh);
    }
    const mat = mesh.material;
    if (mat instanceof THREE.MeshStandardMaterial || mat instanceof THREE.MeshPhysicalMaterial) {
      const list = highlightMap.get(partId) ?? [];
      if (!list.some((item) => item.material === mat)) {
        list.push({
          material: mat,
          baseEmissive: mat.emissive.clone(),
          baseEmissiveIntensity: mat.emissiveIntensity,
        });
        highlightMap.set(partId, list);
      }
    }
  };

  const finish = (
    update?: (elapsedSec: number, deltaSec: number) => void,
    opts?: {
      setPhase?: (phase: number | null) => void;
      disableAutoExplode?: boolean;
      explodeStrength?: number;
    }
  ): BuiltBioModel => {
    // Capture resting anchor positions for exploded-view hotspot tracking
    const baseAnchorPositions = new Map<string, THREE.Vector3>();
    anchorPositions.forEach((vec, key) => {
      baseAnchorPositions.set(key, vec.clone());
    });

    // Build per-part radial explosion vectors using resting geometry bounds
    const explodeEntries: ExplodeEntry[] = [];
    const anchorOffsets = new Map<string, THREE.Vector3>();
    const strength = opts?.explodeStrength ?? 1.15;

    if (!opts?.disableAutoExplode) {
      group.updateMatrixWorld(true);
      const modelBox = new THREE.Box3().setFromObject(group);
      const modelCenter = modelBox.getCenter(new THREE.Vector3());
      const partDirs = new Map<string, THREE.Vector3>();

      // Compute one consistent outward direction per partId so multi-mesh organs stay cohesive
      baseAnchorPositions.forEach((anchor, partId) => {
        const dir = anchor.clone().sub(modelCenter);
        if (dir.lengthSq() < 0.04) dir.set(0, 1, 0);
        dir.normalize();
        partDirs.set(partId, dir.multiplyScalar(strength));
        anchorOffsets.set(partId, partDirs.get(partId)!.clone());
      });

      const seen = new Set<THREE.Object3D>();
      clickableMeshes.forEach((obj) => {
        if (seen.has(obj)) return;
        seen.add(obj);
        // Only offset direct children of group or static nested children safely in local space
        const partId = obj.userData.partId as string | undefined;
        let offset = partId ? partDirs.get(partId) : undefined;
        if (!offset) {
          const box = new THREE.Box3().setFromObject(obj);
          const center = box.getCenter(new THREE.Vector3());
          offset = center.sub(modelCenter);
          if (offset.lengthSq() < 0.04) offset.set(0, 1, 0);
          offset.normalize().multiplyScalar(strength * 0.85);
        }
        explodeEntries.push({
          object: obj,
          basePos: obj.position.clone(),
          offset: offset.clone(),
        });
      });
    }

    let currentExplode = 0;
    const applyExplode = (amount: number) => {
      const clamped = Math.max(0, Math.min(1, amount));
      if (Math.abs(clamped - currentExplode) < 0.0005) return;
      currentExplode = clamped;

      if (!opts?.disableAutoExplode) {
        for (const entry of explodeEntries) {
          entry.object.position.copy(entry.basePos).addScaledVector(entry.offset, clamped);
        }
        baseAnchorPositions.forEach((base, partId) => {
          const target = anchorPositions.get(partId);
          const off = anchorOffsets.get(partId);
          if (target && off) {
            target.copy(base).addScaledVector(off, clamped);
          }
        });
      }
    };

    return {
      group,
      clickableMeshes,
      highlightMap,
      anchorPositions,
      baseAnchorPositions,
      ambientObjects,
      update,
      setPhase: opts?.setPhase,
      applyExplode,
      dispose: () => {
        geometries.forEach((g) => g.dispose());
        materials.forEach((m) => m.dispose());
      },
    };
  };

  return {
    group,
    clickableMeshes,
    highlightMap,
    anchorPositions,
    ambientObjects,
    trackGeo,
    trackMat,
    registerPart,
    finish,
  };
}

export function createPentagonGeometry(radius: number, depth: number): THREE.ExtrudeGeometry {
  const shape = new THREE.Shape();
  for (let i = 0; i < 5; i++) {
    const angle = (i / 5) * Math.PI * 2 - Math.PI / 2;
    const x = Math.cos(angle) * radius;
    const y = Math.sin(angle) * radius;
    if (i === 0) shape.moveTo(x, y);
    else shape.lineTo(x, y);
  }
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelThickness: 0.025,
    bevelSize: 0.02,
    bevelSegments: 2,
  });
  geo.center();
  return geo;
}

export function createHexagonRingGeometry(outerR: number, innerR: number, depth: number): THREE.ExtrudeGeometry {
  const shape = new THREE.Shape();
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const x = Math.cos(a) * outerR;
    const y = Math.sin(a) * outerR;
    if (i === 0) shape.moveTo(x, y);
    else shape.lineTo(x, y);
  }
  shape.closePath();

  const hole = new THREE.Path();
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const x = Math.cos(a) * innerR;
    const y = Math.sin(a) * innerR;
    if (i === 0) hole.moveTo(x, y);
    else hole.lineTo(x, y);
  }
  hole.closePath();
  shape.holes.push(hole);

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelThickness: 0.06,
    bevelSize: 0.05,
    bevelSegments: 3,
  });
  geo.center();
  return geo;
}

export function stdMat(
  color: number,
  opts: Partial<THREE.MeshStandardMaterialParameters> = {}
): THREE.MeshStandardMaterial {
  return new THREE.MeshStandardMaterial({
    color,
    roughness: 0.42,
    metalness: 0.08,
    emissive: 0x0b1a14,
    emissiveIntensity: 0.14,
    ...opts,
  });
}

export function physMat(
  color: number,
  opts: Partial<THREE.MeshPhysicalMaterialParameters> = {}
): THREE.MeshStandardMaterial {
  const {
    clearcoat: _clearcoat,
    clearcoatRoughness: _clearcoatRoughness,
    transmission: _transmission,
    thickness: _thickness,
    ior: _ior,
    sheen: _sheen,
    sheenColor: _sheenColor,
    sheenRoughness: _sheenRoughness,
    ...stdOpts
  } = opts;
  return new THREE.MeshStandardMaterial({
    color,
    roughness: Math.min(0.45, Math.max(0.24, stdOpts.roughness ?? 0.34)),
    metalness: stdOpts.metalness ?? 0.1,
    emissive: 0x0b1a14,
    emissiveIntensity: 0.16,
    ...stdOpts,
  });
}
