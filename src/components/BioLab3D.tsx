import React, { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import {
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Eye,
  EyeOff,
  HelpCircle,
  Layers,
  Maximize2,
  Minimize2,
  PanelRightClose,
  PanelRightOpen,
  Pause,
  Play,
  Presentation,
  RotateCcw,
  XCircle
} from 'lucide-react';
import {
  BIO_MODELS,
  CLASS_11_UNIT_MODEL_GROUPS,
  GradeLevel,
  MODELS_BY_GRADE,
  ModelId,
  getModelSpec
} from '../data/ncertModelsData';
import { MODEL_BUILDERS } from '../three/modelRegistry';
import { BuiltBioModel } from '../three/modelUtils';

const GRADES: GradeLevel[] = ['10', '11', '12'];

interface PhasePreset {
  label: string;
  value: number;
  note: string;
}

const PHASE_PRESETS: Partial<Record<ModelId, PhasePreset[]>> = {
  mitosis: [
    { label: 'Prophase', value: 0.1, note: 'Chromatin condenses; centrosomes migrate toward opposite poles.' },
    { label: 'Metaphase', value: 0.38, note: 'Chromosomes align tightly along the central metaphase plate.' },
    { label: 'Anaphase', value: 0.68, note: 'Centromeres split; spindle fibers pull sister chromatids apart.' },
    { label: 'Telophase', value: 0.94, note: 'Daughter nuclear envelopes reform and the cleavage furrow pinches.' },
  ],
  heart: [
    { label: 'Joint Diastole', value: 0.18, note: 'All four chambers relax and passively fill with returning blood.' },
    { label: 'Atrial Systole', value: 0.5, note: 'Both atria contract together, topping off the ventricles.' },
    { label: 'Ventricular Systole', value: 0.79, note: 'Ventricles contract forcefully, pumping blood into aorta & pulmonary trunk.' },
  ],
  stomata: [
    { label: 'Closed (Flaccid)', value: 0.04, note: 'K⁺ and water exit guard cells; inner walls draw shut to conserve water.' },
    { label: 'Half-Open', value: 0.5, note: 'Moderate turgor allows balanced CO₂ intake and transpiration.' },
    { label: 'Wide Open (Turgid)', value: 0.96, note: 'High K⁺ and water influx curve thin outer walls outward, opening the pore.' },
  ],
};

// Reusable math helpers outside render loop to avoid GC churn
const _projVec = new THREE.Vector3();
const _targetCamPos = new THREE.Vector3();
const _targetControlsLook = new THREE.Vector3();

function detectSoftwareGl(): boolean {
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param));
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return false;
  }
}

export const BioLab3D: React.FC = () => {
  const stageShellRef = useRef<HTMLDivElement | null>(null);
  const chipRailRef = useRef<HTMLDivElement | null>(null);
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [activeGrade, setActiveGrade] = useState<GradeLevel>('12');
  const [modelId, setModelId] = useState<ModelId>('dna');
  const [selectedPartId, setSelectedPartId] = useState<string>('at-pair');
  const [autoRotate, setAutoRotate] = useState<boolean>(true);
  const [showHotspots, setShowHotspots] = useState<boolean>(true);
  const [dockExpanded, setDockExpanded] = useState<boolean>(() => typeof window === 'undefined' || window.innerWidth >= 1024);
  const [quizMode, setQuizMode] = useState<boolean>(false);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [showSmartboardPanel, setShowSmartboardPanel] = useState<boolean>(true);
  const [explodeAmount, setExplodeAmount] = useState<number>(0);
  const [manualPhase, setManualPhase] = useState<number | null>(null);
  const [webglError, setWebglError] = useState<string | null>(null);
  const hotspotDomRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const isFullscreenRef = useRef<boolean>(isFullscreen);

  const [identifiedIds, setIdentifiedIds] = useState<string[]>([]);
  const [quizFeedback, setQuizFeedback] = useState<{ partId: string; correct: boolean; guessed: string } | null>(null);

  const modelsForGrade = MODELS_BY_GRADE[activeGrade];
  const currentSpec = useMemo(() => getModelSpec(modelId), [modelId]);
  const partsList = currentSpec.parts;
  const activePresets = PHASE_PRESETS[modelId] ?? null;

  const selectedPart = useMemo(
    () => partsList.find((p) => p.id === selectedPartId) ?? partsList[0],
    [partsList, selectedPartId]
  );

  // Refs synced for Three.js loop
  const autoRotateRef = useRef(autoRotate);
  const showHotspotsRef = useRef(showHotspots);
  const quizModeRef = useRef(quizMode);
  const selectedPartRef = useRef(selectedPartId);
  const identifiedRef = useRef<string[]>(identifiedIds);
  const modelIdRef = useRef<ModelId>(modelId);
  const explodeTargetRef = useRef<number>(explodeAmount);
  const manualPhaseRef = useRef<number | null>(manualPhase);

  const sceneApiRef = useRef<{
    loadModel: (id: ModelId) => void;
    focusPart: (partId: string) => void;
    resetView: () => void;
    updateHighlight: (partId: string | null) => void;
    refreshHotspotsNow: () => void;
    setPhaseNow: (phase: number | null) => void;
  } | null>(null);

  useEffect(() => {
    autoRotateRef.current = autoRotate;
  }, [autoRotate]);

  useEffect(() => {
    isFullscreenRef.current = isFullscreen;
  }, [isFullscreen]);

  useEffect(() => {
    explodeTargetRef.current = explodeAmount;
  }, [explodeAmount]);

  useEffect(() => {
    manualPhaseRef.current = manualPhase;
    sceneApiRef.current?.setPhaseNow(manualPhase);
  }, [manualPhase]);

  // Lock body scroll and enable Smartboard presentation keyboard shortcuts
  useEffect(() => {
    if (!isFullscreen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isFormControl =
        target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.tagName === 'SELECT');

      if (e.key === 'Escape') {
        if (document.fullscreenElement) {
          document.exitFullscreen().catch(() => {});
        }
        setIsFullscreen(false);
        return;
      }
      if (isFormControl) return;

      if (e.key === 'ArrowRight') {
        e.preventDefault();
        const list = MODELS_BY_GRADE[activeGrade];
        const idx = list.findIndex((m) => m.id === modelId);
        const next = list[(idx + 1) % list.length];
        if (next) switchToModel(next.id);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        const list = MODELS_BY_GRADE[activeGrade];
        const idx = list.findIndex((m) => m.id === modelId);
        const prev = list[(idx - 1 + list.length) % list.length];
        if (prev) switchToModel(prev.id);
      } else if (e.key === 'e' || e.key === 'E') {
        if (modelId !== 'mitosis') {
          setExplodeAmount((cur) => (cur > 0.05 ? 0 : 0.8));
        }
      } else if (e.key === ' ') {
        e.preventDefault();
        setAutoRotate((r) => !r);
      } else if (e.key === 'r' || e.key === 'R') {
        setExplodeAmount(0);
        setManualPhase(null);
        sceneApiRef.current?.resetView();
      } else if (e.key === 'h' || e.key === 'H') {
        setShowHotspots((h) => !h);
      }
    };
    const onFsChange = () => {
      if (!document.fullscreenElement) setIsFullscreen(false);
    };
    window.addEventListener('keydown', onKey);
    document.addEventListener('fullscreenchange', onFsChange);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
      document.removeEventListener('fullscreenchange', onFsChange);
    };
  }, [isFullscreen, activeGrade, modelId]);

  const toggleFullscreen = () => {
    if (isFullscreen) {
      if (document.fullscreenElement) {
        document.exitFullscreen().catch(() => {});
      }
      setIsFullscreen(false);
      return;
    }
    // On phones the notes sheet + dock would bury the stage; start clean, both one tap away
    setShowSmartboardPanel(window.innerWidth >= 1024);
    setDockExpanded(window.innerWidth >= 1024);
    setIsFullscreen(true);
    const el = stageShellRef.current;
    if (el && el.requestFullscreen) {
      el.requestFullscreen().catch(() => {
        // Fallback CSS fullscreen overlay stays active inside sandboxed iframes
      });
    }
  };

  const canExplode = modelId !== 'mitosis';
  const isExploded = canExplode && explodeAmount > 0.05;

  const toggleExplodedView = () => {
    if (!canExplode) return;
    setExplodeAmount((cur) => (cur > 0.05 ? 0 : 0.8));
  };

  const stepModel = (dir: -1 | 1) => {
    const idx = modelsForGrade.findIndex((m) => m.id === modelId);
    const next = modelsForGrade[(idx + dir + modelsForGrade.length) % modelsForGrade.length];
    if (next) switchToModel(next.id);
  };

  useEffect(() => {
    showHotspotsRef.current = showHotspots;
    sceneApiRef.current?.refreshHotspotsNow();
  }, [showHotspots]);

  useEffect(() => {
    quizModeRef.current = quizMode;
    Object.values(hotspotDomRefs.current).forEach((el) => {
      if (el) delete el.dataset.lw;
    });
    sceneApiRef.current?.refreshHotspotsNow();
  }, [quizMode, isFullscreen]);

  useEffect(() => {
    identifiedRef.current = identifiedIds;
    sceneApiRef.current?.refreshHotspotsNow();
  }, [identifiedIds]);

  useEffect(() => {
    selectedPartRef.current = selectedPartId;
    sceneApiRef.current?.updateHighlight(selectedPartId);
  }, [selectedPartId]);

  const quizChoices = useMemo(() => {
    if (!quizMode) return [];
    const idx = partsList.findIndex((p) => p.id === selectedPart.id);
    const distractors = partsList
      .filter((p) => p.id !== selectedPart.id)
      .sort((a, b) => ((a.id.charCodeAt(0) + idx * 7) % 13) - ((b.id.charCodeAt(0) + idx * 7) % 13))
      .slice(0, 3);
    return [selectedPart, ...distractors].sort((a, b) => a.name.localeCompare(b.name));
  }, [quizMode, partsList, selectedPart]);

  const scrollStageIntoViewOnMobile = () => {
    if (window.innerWidth >= 1024) return;
    requestAnimationFrame(() => {
      stageShellRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  };

  const switchToModel = (nextId: ModelId) => {
    const spec = getModelSpec(nextId);
    setModelId(nextId);
    modelIdRef.current = nextId;
    const defaultPart = spec.parts[0].id;
    setSelectedPartId(defaultPart);
    selectedPartRef.current = defaultPart;
    setIdentifiedIds([]);
    setQuizFeedback(null);
    setExplodeAmount(0);
    explodeTargetRef.current = 0;
    setManualPhase(null);
    manualPhaseRef.current = null;
    sceneApiRef.current?.loadModel(nextId);
  };

  // Keep the active model chip visible in the mobile rail without scrolling the page
  useEffect(() => {
    const rail = chipRailRef.current;
    if (!rail) return;
    const chip = rail.querySelector<HTMLElement>(`[data-model-chip="${modelId}"]`);
    if (!chip) return;
    rail.scrollTo({ left: chip.offsetLeft - rail.clientWidth / 2 + chip.clientWidth / 2, behavior: 'smooth' });
  }, [modelId, activeGrade]);

  const handleGradeChange = (grade: GradeLevel) => {
    if (grade === activeGrade) return;
    setActiveGrade(grade);
    const firstModel = MODELS_BY_GRADE[grade][0];
    if (firstModel) {
      switchToModel(firstModel.id);
    }
  };

  const handleSelectPart = (partId: string, focusCamera = true) => {
    setSelectedPartId(partId);
    selectedPartRef.current = partId;
    setQuizFeedback(null);
    if (focusCamera) {
      sceneApiRef.current?.focusPart(partId);
    }
  };

  const handleToggleQuizMode = () => {
    const next = !quizMode;
    setQuizMode(next);
    setQuizFeedback(null);
    if (next) {
      setIdentifiedIds([]);
      setAutoRotate(false);
    }
  };

  const handleQuizGuess = (guessId: string) => {
    const isCorrect = guessId === selectedPart.id;
    const guessedPart = partsList.find((p) => p.id === guessId);
    setQuizFeedback({
      partId: selectedPart.id,
      correct: isCorrect,
      guessed: guessedPart?.name ?? ''
    });
    if (isCorrect && !identifiedIds.includes(selectedPart.id)) {
      setIdentifiedIds((prev) => [...prev, selectedPart.id]);
    }
  };

  // Mount Three.js scene once
  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareGl();
    const prefersReducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    if (prefersReducedMotion) {
      autoRotateRef.current = false;
      setAutoRotate(false);
    }

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
        alpha: false
      });
    } catch {
      setWebglError('WebGL is unavailable in this browser. You can still browse every part description in the inspector.');
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 1.25));
    renderer.shadowMap.enabled = false;

    const width = container.clientWidth || 720;
    const height = container.clientHeight || 520;
    renderer.setSize(width, height);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x14121a);

    const initialSpec = getModelSpec(modelIdRef.current);
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 80);
    camera.position.set(...initialSpec.defaultCamera.pos);

    const controls = new OrbitControls(camera, renderer.domElement);
    // OrbitControls sets touch-action:none, which traps page scroll on phones.
    // pan-y lets a vertical swipe scroll past the stage; sideways drags still orbit.
    renderer.domElement.style.touchAction = 'pan-y';
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.08;
    controls.enablePan = false;
    controls.minDistance = 2.8;
    controls.maxDistance = 14.5;
    controls.target.set(...initialSpec.defaultCamera.target);
    controls.update();

    // Lightweight 3-point studio lighting (no PMREM/shadow-map pass)
    scene.add(new THREE.HemisphereLight(0xd9f2e6, 0x1b2d24, 1.35));

    const keyLight = new THREE.DirectionalLight(0xfff1dc, 1.85);
    keyLight.position.set(6, 8, 7);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0x94cec7, 0.95);
    fillLight.position.set(-6, 2, 4);
    scene.add(fillLight);

    const rimLight = new THREE.DirectionalLight(0xd4a373, 1.2);
    rimLight.position.set(0, 5, -7);
    scene.add(rimLight);

    // Subtle soft radial grounding shadow plane
    const shadowCanvas = document.createElement('canvas');
    shadowCanvas.width = 256;
    shadowCanvas.height = 256;
    const sCtx = shadowCanvas.getContext('2d');
    if (sCtx) {
      const grad = sCtx.createRadialGradient(128, 128, 12, 128, 128, 120);
      grad.addColorStop(0, 'rgba(6, 16, 11, 0.55)');
      grad.addColorStop(0.55, 'rgba(6, 16, 11, 0.16)');
      grad.addColorStop(1, 'rgba(6, 16, 11, 0.0)');
      sCtx.fillStyle = grad;
      sCtx.fillRect(0, 0, 256, 256);
    }
    const shadowTex = new THREE.CanvasTexture(shadowCanvas);
    shadowTex.colorSpace = THREE.SRGBColorSpace;
    const groundShadow = new THREE.Mesh(
      new THREE.PlaneGeometry(7.8, 7.8),
      new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false, opacity: 0.65 })
    );
    groundShadow.rotation.x = -Math.PI / 2;
    groundShadow.position.y = initialSpec.shadowY;
    scene.add(groundShadow);

    let activeModel: BuiltBioModel | null = null;
    let transitioning = false;

    const applyHighlight = (partId: string | null) => {
      if (!activeModel) return;
      activeModel.highlightMap.forEach((entries, id) => {
        const isSelected = partId === id;
        for (const entry of entries) {
          if (isSelected) {
            entry.material.emissive.setHex(0xd4a373);
            entry.material.emissiveIntensity = Math.max(entry.baseEmissiveIntensity + 0.42, 0.56);
          } else {
            entry.material.emissive.copy(entry.baseEmissive);
            entry.material.emissiveIntensity = entry.baseEmissiveIntensity;
          }
        }
      });
    };

    const computeHotspots = () => {
      if (!activeModel || !showHotspotsRef.current) return;
      const cWidth = container.clientWidth || 1;
      const cHeight = container.clientHeight || 1;
      const spec = getModelSpec(modelIdRef.current);

      type LabelBox = { el: HTMLButtonElement; x: number; y: number; w: number; h: number; selected: boolean };
      const boxes: LabelBox[] = [];

      spec.parts.forEach((part) => {
        const el = hotspotDomRefs.current[part.id];
        if (!el) return;
        const localPos = activeModel?.anchorPositions.get(part.id);
        if (!localPos) {
          el.style.visibility = 'hidden';
          return;
        }
        _projVec.copy(localPos);
        activeModel!.group.localToWorld(_projVec);
        _projVec.project(camera);

        const inFront = _projVec.z >= -1 && _projVec.z <= 1;
        const x = (_projVec.x * 0.5 + 0.5) * cWidth;
        const y = (-_projVec.y * 0.5 + 0.5) * cHeight;
        const inside = inFront && x > 36 && x < cWidth - 36 && y > 40 && y < cHeight - 76;

        if (inside) {
          // Cache label size; offsetWidth is 0 while visibility:hidden on first frame
          if (!el.dataset.lw) {
            el.style.visibility = 'visible';
            el.dataset.lw = String(el.offsetWidth || 90);
            el.dataset.lh = String(el.offsetHeight || 28);
          }
          boxes.push({
            el,
            x,
            y,
            w: Number(el.dataset.lw),
            h: Number(el.dataset.lh),
            selected: part.id === selectedPartRef.current
          });
        } else {
          el.style.visibility = 'hidden';
        }
      });

      // De-overlap: on a narrow stage labels pile up (e.g. lac operon genes in a row).
      // Selected label keeps its anchor; others nudge down until clear.
      boxes.sort((a, b) => Number(b.selected) - Number(a.selected) || a.y - b.y);
      for (let i = 0; i < boxes.length; i++) {
        for (let j = 0; j < i; j++) {
          const a = boxes[i];
          const b = boxes[j];
          const overlapX = Math.abs(a.x - b.x) < (a.w + b.w) / 2 + 2;
          const overlapY = Math.abs(a.y - b.y) < (a.h + b.h) / 2 + 2;
          if (overlapX && overlapY) {
            a.y = b.y + (a.h + b.h) / 2 + 2;
          }
        }
      }

      boxes.forEach(({ el, x, y, w, h }) => {
        const cx = Math.min(Math.max(x, w / 2 + 2), cWidth - w / 2 - 2);
        const cy = Math.min(Math.max(y, h / 2 + 2), cHeight - h / 2 - 2);
        el.style.visibility = 'visible';
        el.style.transform = `translate3d(${cx.toFixed(1)}px, ${cy.toFixed(1)}px, 0) translate(-50%, -50%)`;
      });
    };

    const loadModel = (id: ModelId) => {
      if (activeModel) {
        scene.remove(activeModel.group);
        activeModel.dispose();
        activeModel = null;
      }
      const builder = MODEL_BUILDERS[id];
      const spec = getModelSpec(id);
      activeModel = builder();
      scene.add(activeModel.group);
      groundShadow.position.y = spec.shadowY;

      _targetCamPos.set(...spec.defaultCamera.pos);
      _targetControlsLook.set(...spec.defaultCamera.target);
      transitioning = true;

      if (isSoftwareGl) {
        camera.position.copy(_targetCamPos);
        controls.target.copy(_targetControlsLook);
        controls.update();
        transitioning = false;
      }

      applyHighlight(selectedPartRef.current);
      computeHotspots();
    };

    const focusPart = (partId: string) => {
      const spec = getModelSpec(modelIdRef.current);
      const part = spec.parts.find((p) => p.id === partId);
      if (!part) return;
      _targetCamPos.set(...part.focusOffset).multiplyScalar(1.85);
      _targetControlsLook.set(part.focusOffset[0] * 0.14, part.focusOffset[1] * 0.22, 0);
      transitioning = true;
      if (isSoftwareGl) {
        camera.position.copy(_targetCamPos);
        controls.target.copy(_targetControlsLook);
        controls.update();
        transitioning = false;
        computeHotspots();
      }
    };

    const resetView = () => {
      const spec = getModelSpec(modelIdRef.current);
      _targetCamPos.set(...spec.defaultCamera.pos);
      _targetControlsLook.set(...spec.defaultCamera.target);
      transitioning = true;
      if (isSoftwareGl) {
        camera.position.copy(_targetCamPos);
        controls.target.copy(_targetControlsLook);
        controls.update();
        transitioning = false;
        computeHotspots();
      }
    };

    loadModel(modelIdRef.current);
    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    let currentExplodeVal = 0;

    const setPhaseNow = (phase: number | null) => {
      if (activeModel?.setPhase) {
        activeModel.setPhase(phase);
      }
    };

    sceneApiRef.current = {
      loadModel: (id: ModelId) => {
        currentExplodeVal = 0;
        loadModel(id);
      },
      focusPart,
      resetView,
      updateHighlight: applyHighlight,
      refreshHotspotsNow: computeHotspots,
      setPhaseNow
    };

    const onControlStart = () => {
      transitioning = false;
    };
    controls.addEventListener('start', onControlStart);

    // Raycast click/tap selection
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let isDragging = false;
    let downX = 0;
    let downY = 0;

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      downX = e.clientX;
      downY = e.clientY;
    };

    const onPointerUp = (e: PointerEvent) => {
      isDragging = false;
      if (!activeModel) return;
      if (Math.hypot(e.clientX - downX, e.clientY - downY) > 6) return;
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);

      const hits = raycaster.intersectObjects(activeModel.clickableMeshes, false);
      if (hits.length > 0) {
        const hitId = hits[0].object.userData.partId as string | undefined;
        if (hitId) {
          setSelectedPartId(hitId);
          selectedPartRef.current = hitId;
          setQuizFeedback(null);
          applyHighlight(hitId);
        }
      }
    };

    let lastHover = 0;
    const onPointerMove = (e: PointerEvent) => {
      if (isDragging || !activeModel) return;
      const now = performance.now();
      if (now - lastHover < 150) return;
      lastHover = now;
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(activeModel.clickableMeshes, false);
      renderer.domElement.style.cursor = hits.length > 0 ? 'pointer' : 'grab';
    };

    renderer.domElement.addEventListener('pointerdown', onPointerDown);
    renderer.domElement.addEventListener('pointerup', onPointerUp);
    renderer.domElement.addEventListener('pointermove', onPointerMove);

    const onContextLost = (e: Event) => {
      e.preventDefault();
      setWebglError('3D graphics context paused. Resetting or reloading restores the model.');
    };
    const onContextRestored = () => setWebglError(null);
    renderer.domElement.addEventListener('webglcontextlost', onContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', onContextRestored);

    const resizeObserver = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) return;
      const w = Math.max(240, Math.floor(entry.contentRect.width));
      const h = Math.max(240, Math.floor(entry.contentRect.height));
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      computeHotspots();
    });
    resizeObserver.observe(container);

    let frameId = 0;
    let disposed = false;
    let inViewport = true;
    let tabVisible = !document.hidden;
    const startTime = performance.now();
    let lastTime = startTime;

    const io = new IntersectionObserver(
      (entries) => {
        inViewport = entries[0]?.isIntersecting ?? true;
        if (inViewport) lastTime = performance.now();
      },
      { threshold: 0.05 }
    );
    io.observe(container);

    const onVisibility = () => {
      tabVisible = !document.hidden;
      if (tabVisible) lastTime = performance.now();
    };
    document.addEventListener('visibilitychange', onVisibility);

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync ? gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0) : null;
      if (!sync) {
        frameId = window.setTimeout(cb, 90);
        return;
      }
      gl.flush();
      const poll = () => {
        if (disposed) {
          gl.deleteSync(sync);
          return;
        }
        const state = gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) frameId = window.setTimeout(poll, 12);
        else {
          gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 95);
        }
      };
      frameId = window.setTimeout(poll, 12);
    }

    function tick() {
      if (disposed) return;
      // Pause WebGL rendering when off-screen (unless Smartboard fullscreen) or tab hidden
      if ((!inViewport && !isFullscreenRef.current) || !tabVisible) {
        frameId = window.setTimeout(() => {
          if (!disposed) frameId = requestAnimationFrame(tick);
        }, 250);
        return;
      }

      const now = performance.now();
      const delta = Math.min((now - lastTime) / 1000, 0.08);
      const elapsed = (now - startTime) / 1000;
      lastTime = now;

      if (activeModel) {
        if (autoRotateRef.current && !transitioning) {
          activeModel.group.rotation.y += delta * 0.28;
        }
        if (Math.abs(explodeTargetRef.current - currentExplodeVal) > 0.002) {
          currentExplodeVal = isSoftwareGl
            ? explodeTargetRef.current
            : THREE.MathUtils.damp(currentExplodeVal, explodeTargetRef.current, 6.5, delta);
          activeModel.applyExplode(currentExplodeVal);
        }
        if (activeModel.update) {
          activeModel.update(elapsed, delta);
        }
      }

      if (transitioning) {
        camera.position.x = THREE.MathUtils.damp(camera.position.x, _targetCamPos.x, 5.2, delta);
        camera.position.y = THREE.MathUtils.damp(camera.position.y, _targetCamPos.y, 5.2, delta);
        camera.position.z = THREE.MathUtils.damp(camera.position.z, _targetCamPos.z, 5.2, delta);
        controls.target.x = THREE.MathUtils.damp(controls.target.x, _targetControlsLook.x, 5.2, delta);
        controls.target.y = THREE.MathUtils.damp(controls.target.y, _targetControlsLook.y, 5.2, delta);
        controls.target.z = THREE.MathUtils.damp(controls.target.z, _targetControlsLook.z, 5.2, delta);
        if (camera.position.distanceTo(_targetCamPos) < 0.04) transitioning = false;
      }

      controls.update();
      renderer.render(scene, camera);
      computeHotspots();

      if (isSoftwareGl) afterDraw(tick);
      else frameId = requestAnimationFrame(tick);
    }

    if (isSoftwareGl) {
      renderer.render(scene, camera);
      computeHotspots();
      afterDraw(tick);
    } else {
      frameId = requestAnimationFrame(tick);
    }

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      io.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
      resizeObserver.disconnect();
      controls.removeEventListener('start', onControlStart);
      controls.dispose();
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      renderer.domElement.removeEventListener('pointerup', onPointerUp);
      renderer.domElement.removeEventListener('pointermove', onPointerMove);
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', onContextRestored);
      if (activeModel) activeModel.dispose();
      groundShadow.geometry.dispose();
      (groundShadow.material as THREE.Material).dispose();
      shadowTex.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) container.removeChild(renderer.domElement);
      sceneApiRef.current = null;
    };
  }, []);

  const isCurrentIdentified = identifiedIds.includes(selectedPart.id);
  const currentIndex = partsList.findIndex((p) => p.id === selectedPart.id);
  const activeModelIdx = modelsForGrade.findIndex((m) => m.id === modelId);

  const renderInspectorContent = (large = false) => (
    <>
      <div className="mb-3.5">
        <p className={`${large ? 'text-xs' : 'text-xs'} text-[var(--color-ochre)] font-medium mb-2`}>
          {quizMode ? 'Quiz mode, pick a numbered part' : 'Labelled parts'}
        </p>
        <div className="flex flex-wrap gap-1.5">
          {partsList.map((part, idx) => {
            const isActive = part.id === selectedPart.id;
            const isSolved = identifiedIds.includes(part.id);
            return (
              <button
                key={part.id}
                type="button"
                onClick={() => handleSelectPart(part.id, true)}
                className={`inline-flex items-center gap-1.5 px-3 min-h-11 lg:min-h-0 lg:px-2.5 lg:py-1.5 rounded-none font-medium transition-colors whitespace-nowrap shrink-0 border ${
                  large ? 'text-xs' : 'text-xs lg:text-[11px]'
                } ${
                  isActive
                    ? 'bg-[var(--color-ochre)] text-[var(--color-ink-deep)] border-[var(--color-ochre)]'
                    : 'bg-[var(--color-ink-deep)]/45 text-[var(--color-paper)]/90 border-[var(--color-paper)]/15 hover:border-[var(--color-ochre)]/60'
                }`}
              >
                <span
                  className="w-2 h-2 rounded-none shrink-0"
                  style={{ backgroundColor: part.color }}
                />
                {quizMode && !isSolved ? `Part ${idx + 1}` : part.shortLabel}
                {quizMode && isSolved && <CheckCircle2 className="w-3 h-3 text-[var(--color-ink-deep)]" />}
              </button>
            );
          })}
        </div>
      </div>

      <div className="h-px bg-[var(--color-paper)]/15 my-2" />

      {quizMode && !isCurrentIdentified ? (
        <div className="flex-1 flex flex-col justify-between pt-2">
          <div>
            <p className="text-xs text-[var(--color-paper)]/70 mb-1">
              Part {currentIndex + 1} of {partsList.length}
            </p>
            <h3 className={`${large ? 'text-2xl' : 'text-xl'} font-bold text-[var(--color-paper)] mb-2.5`}>
              Identify this part
            </h3>
            <p className={`${large ? 'text-sm sm:text-base' : 'text-xs sm:text-sm'} text-[var(--color-paper)]/85 leading-relaxed mb-4`}>
              <span className="text-[var(--color-ochre)] font-medium">Clue: </span>
              {selectedPart.function}
            </p>
            <div className="space-y-2">
              {quizChoices.map((choice) => (
                <button
                  key={choice.id}
                  type="button"
                  onClick={() => handleQuizGuess(choice.id)}
                  className={`w-full text-left px-3.5 min-h-12 py-2.5 rounded-none bg-[var(--color-ink-deep)]/60 border border-[var(--color-paper)]/15 font-medium text-[var(--color-paper)] hover:border-[var(--color-ochre)] hover:bg-[var(--color-accent)] transition-colors ${
                    large ? 'text-sm sm:text-base' : 'text-sm'
                  }`}
                >
                  {choice.name}
                </button>
              ))}
            </div>
          </div>

          {quizFeedback && quizFeedback.partId === selectedPart.id && (
            <div
              className={`mt-4 flex items-start gap-2 p-2.5 rounded-none text-xs border ${
                quizFeedback.correct
                  ? 'bg-[var(--color-accent)] border-[#89C4AB]/50 text-[var(--color-paper)]'
                  : 'bg-[#4E231D]/80 border-[#E07A5F]/50 text-[var(--color-paper)]'
              }`}
            >
              {quizFeedback.correct ? (
                <CheckCircle2 className="w-4 h-4 text-[#89C4AB] shrink-0 mt-0.5" />
              ) : (
                <XCircle className="w-4 h-4 text-[#E07A5F] shrink-0 mt-0.5" />
              )}
              <span>
                {quizFeedback.correct
                  ? `Correct! That is the ${selectedPart.name}.`
                  : 'Not quite — try another option.'}
              </span>
            </div>
          )}
        </div>
      ) : (
        <div className="flex-1 flex flex-col justify-between pt-2">
          <div>
            <div className="flex items-center gap-2 text-xs text-[var(--color-paper)]/70 mb-1.5">
              <span
                className="w-2.5 h-2.5 rounded-none shrink-0"
                style={{ backgroundColor: selectedPart.color }}
              />
              <span>{selectedPart.category}</span>
              {quizMode && isCurrentIdentified && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="text-[#89C4AB] font-medium">Solved</span>
                </>
              )}
            </div>
            <h3 className={`${large ? 'text-2xl sm:text-3xl' : 'text-xl'} font-bold text-[var(--color-paper)] mb-3.5 leading-snug`}>
              {selectedPart.name}
            </h3>

            <div className={`space-y-4 leading-relaxed ${large ? 'text-sm sm:text-base' : 'text-sm'}`}>
              <div>
                <p className="text-xs font-medium text-[var(--color-ochre)] mb-0.5">Structure</p>
                <p className="text-[var(--color-paper)]/90">{selectedPart.structure}</p>
              </div>
              <div>
                <p className="text-xs font-medium text-[var(--color-ochre)] mb-0.5">Function</p>
                <p className="text-[var(--color-paper)]/90">{selectedPart.function}</p>
              </div>
            </div>
          </div>

          <div className="mt-5 pt-3.5 border-t border-[var(--color-paper)]/15">
            <p className="text-xs font-medium text-[var(--color-ochre)] mb-1">NCERT board tip</p>
            <p className={`${large ? 'text-sm' : 'text-sm lg:text-xs'} text-[var(--color-paper)]/85 leading-relaxed`}>
              {selectedPart.examTip}
            </p>
          </div>
        </div>
      )}
    </>
  );

  return (
    <section
      id="lab"
      className="relative py-12 lg:py-24 bg-[var(--color-paper)] border-t border-[var(--color-ink)]/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        {/* Heading + Grade Filter Tabs + Teaching Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 lg:gap-6 mb-5 lg:mb-7">
          <div className="max-w-xl opens">
            <h2 className="text-[1.7rem] sm:text-4xl font-bold text-[var(--color-ink)] leading-tight">
              The 3D specimen lab
            </h2>
            <p className="standfirst mt-3 text-[var(--color-ink-2)]">
              {BIO_MODELS.length} NCERT specimens across Classes 10, 11 and 12. Drag to orbit, tap a label to inspect it, explode the model to separate its parts, or go fullscreen in Smartboard Mode.
            </p>
          </div>

          <div className="grid grid-cols-3 lg:flex lg:flex-wrap items-stretch lg:items-center gap-2 lg:gap-2.5">
            {/* Grade Filter Tabs */}
            <div
              role="tablist"
              aria-label="Filter 3D models by NCERT class"
              className="col-span-3 lg:col-span-1 grid grid-cols-3 lg:inline-flex items-center p-1 rounded-none bg-[var(--color-paper-2)] border border-[var(--color-ink)]/12"
            >
              {GRADES.map((grade) => {
                const active = activeGrade === grade;
                return (
                  <button
                    key={grade}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => handleGradeChange(grade)}
                    className={`px-3.5 min-h-11 lg:min-h-0 py-2 text-sm font-medium rounded-none transition-colors whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-[var(--color-ink)] text-[var(--color-paper)]'
                        : 'text-[var(--color-ink)] hover:bg-[var(--color-ink)]/8'
                    }`}
                  >
                    Class {grade}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={toggleExplodedView}
              disabled={!canExplode}
              title={
                canExplode
                  ? 'Toggle exploded view to separate model parts'
                  : 'Use the phase scrubber below to separate mitosis chromatids'
              }
              className={`inline-flex items-center justify-center gap-1.5 px-2 lg:px-3.5 min-h-11 lg:min-h-0 py-2 text-xs sm:text-[13px] lg:text-sm font-medium rounded-none border transition-colors whitespace-nowrap shrink-0 disabled:opacity-45 disabled:cursor-not-allowed ${
                isExploded
                  ? 'bg-[var(--color-ochre)] border-[var(--color-ochre)] text-[var(--color-ink-deep)]'
                  : 'bg-[var(--color-paper)] border-[var(--color-ink)]/25 text-[var(--color-ink)] hover:border-[var(--color-ink)]'
              }`}
            >
              <Layers className="w-4 h-4 hidden sm:block" />
              {isExploded ? 'Assemble' : 'Exploded View'}
            </button>

            <button
              type="button"
              onClick={handleToggleQuizMode}
              className={`inline-flex items-center justify-center gap-1.5 px-2 lg:px-3.5 min-h-11 lg:min-h-0 py-2 text-xs sm:text-[13px] lg:text-sm font-medium rounded-none border transition-colors whitespace-nowrap shrink-0 ${
                quizMode
                  ? 'bg-[var(--color-ochre)] border-[var(--color-ochre)] text-[var(--color-ink-deep)]'
                  : 'bg-[var(--color-paper)] border-[var(--color-ink)]/25 text-[var(--color-ink)] hover:border-[var(--color-ink)]'
              }`}
            >
              <HelpCircle className="w-4 h-4 hidden sm:block" />
              {quizMode ? 'Exit Quiz' : 'Quiz Mode'}
            </button>

            <button
              type="button"
              onClick={toggleFullscreen}
              className="inline-flex items-center justify-center gap-1.5 px-2 lg:px-4 min-h-11 lg:min-h-0 py-2 text-xs sm:text-[13px] lg:text-sm font-bold rounded-none bg-[var(--color-ink)] text-[var(--color-paper)] hover:bg-[var(--color-accent)] transition-colors whitespace-nowrap shrink-0"
            >
              <Presentation className="w-4 h-4 text-[var(--color-ochre)] hidden sm:block" />
              Smartboard Mode
            </button>
          </div>
        </div>

        {/* Mobile model rail: swipe sideways, tap loads the stage below */}
        <div
          ref={chipRailRef}
          aria-label={`Class ${activeGrade} 3D models`}
          className="lg:hidden no-scrollbar -mx-4 px-4 mb-4 flex gap-2 overflow-x-auto snap-x"
        >
          {modelsForGrade.map((m, idx) => {
            const isSelected = m.id === modelId;
            return (
              <button
                key={m.id}
                type="button"
                data-model-chip={m.id}
                aria-pressed={isSelected}
                onClick={() => {
                  switchToModel(m.id);
                  scrollStageIntoViewOnMobile();
                }}
                className={`snap-start shrink-0 w-40 flex flex-col justify-center text-left px-3 py-2.5 rounded-none border transition-colors ${
                  isSelected
                    ? 'bg-[var(--color-ink)] text-[var(--color-paper)] border-[var(--color-ink)]'
                    : 'bg-[var(--color-paper-2)] text-[var(--color-ink)] border-[var(--color-ink)]/14'
                }`}
              >
                <span className={`block text-[11px] tabular-nums truncate ${isSelected ? 'text-[var(--color-ochre)]' : 'text-[var(--color-muted)]'}`}>
                  {String(idx + 1).padStart(2, '0')} · {m.chapterTag}
                </span>
                <span className="block text-sm font-bold leading-snug mt-0.5">{m.shortTitle}</span>
              </button>
            );
          })}
        </div>

        {/* 3-Column Smartboard Layout: Model Sidebar Selector | 3D Stage | Structure Inspector */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-5 items-stretch">
          {/* Left: Grade Model Sidebar Selector (Unit-grouped for Class 11) */}
          <aside
            aria-label={`Class ${activeGrade} 3D models`}
            className="hidden lg:flex lg:col-span-3 rounded-none bg-[var(--color-paper-2)] border border-[var(--color-ink)]/14 p-3.5 flex-col overflow-hidden lg:max-h-[580px]"
          >
            <p className="text-xs font-medium text-[var(--color-ink)]/70 px-2 pb-2.5 mb-1 border-b border-[var(--color-ink)]/10 shrink-0">
              Class {activeGrade} models, {modelsForGrade.length} specimens
              {activeGrade === '11' ? ' (Units I–V)' : ''}
            </p>
            {activeGrade === '11' ? (
              <div className="space-y-3 mt-1.5 overflow-y-auto pr-1 flex-1 min-h-0">
                {CLASS_11_UNIT_MODEL_GROUPS.map((group) => (
                  <div key={group.unit}>
                    <p className="text-[10px] font-medium text-[var(--color-ink)]/65 px-1.5 mb-1">
                      {group.unit}, {group.title}
                    </p>
                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-1 gap-1.5">
                      {group.items.map((item) => {
                        const isSelected = item.id === modelId;
                        return (
                          <button
                            key={`${group.unit}-${item.id}`}
                            type="button"
                            onClick={() => switchToModel(item.id)}
                            className={`w-full text-left px-3 py-2 rounded-none transition-colors border ${
                              isSelected
                                ? 'bg-[var(--color-ink)] text-[var(--color-paper)] border-[var(--color-ink)]'
                                : 'bg-[var(--color-paper)] text-[var(--color-ink)] border-[var(--color-ink)]/10 hover:border-[var(--color-ink)]/40'
                            }`}
                          >
                            <div className="flex items-center justify-between gap-2 text-[10px] mb-0.5 tabular-nums">
                              <span className={isSelected ? 'text-[var(--color-ochre)]' : 'text-[var(--color-muted)]'}>
                                {item.chapterTag}
                              </span>
                            </div>
                            <p className="text-xs sm:text-sm font-bold leading-snug truncate">
                              {item.label}
                            </p>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-1 gap-1.5 mt-1 overflow-y-auto pr-1 flex-1 min-h-0 content-start">
                {modelsForGrade.map((m, idx) => {
                  const isSelected = m.id === modelId;
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => switchToModel(m.id)}
                      className={`w-full text-left px-3 py-2.5 rounded-none transition-colors border ${
                        isSelected
                          ? 'bg-[var(--color-ink)] text-[var(--color-paper)] border-[var(--color-ink)]'
                          : 'bg-[var(--color-paper)] text-[var(--color-ink)] border-[var(--color-ink)]/10 hover:border-[var(--color-ink)]/40'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 text-[11px] mb-0.5 tabular-nums">
                        <span className={isSelected ? 'text-[var(--color-ochre)]' : 'text-[var(--color-muted)]'}>
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span className={`truncate ${isSelected ? 'text-[var(--color-paper)]/70' : 'text-[var(--color-muted)]'}`}>
                          {m.chapterTag}
                        </span>
                      </div>
                      <p className="text-sm font-bold leading-snug truncate">
                        {m.shortTitle}
                      </p>
                    </button>
                  );
                })}
              </div>
            )}
          </aside>

          {/* Center (or Fullscreen Smartboard Presentation Studio) */}
          <div
            ref={stageShellRef}
            className={
              isFullscreen
                ? 'fixed inset-0 z-50 bg-[var(--color-ink-deep)] flex flex-col'
                : 'lg:col-span-6 relative rounded-none overflow-hidden bg-[var(--color-ink-deep)] border border-[var(--color-ink)]/20 h-[64svh] min-h-[430px] max-h-[600px] lg:h-auto lg:max-h-none lg:min-h-[530px] flex flex-col scroll-mt-[4.25rem]'
            }
          >
            {/* Dedicated Smartboard Presentation Header Bar */}
            {isFullscreen && (
              <div className="shrink-0 bg-[var(--color-ink-deep)] border-b border-[var(--color-ochre)]/25 px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3 text-[var(--color-paper)]">
                <div className="flex flex-wrap items-center gap-3 min-w-0">
                  <div className="inline-flex items-center p-0.5 rounded-none bg-[var(--color-ink-deep)] border border-[var(--color-paper)]/12">
                    {GRADES.map((g) => (
                      <button
                        key={g}
                        type="button"
                        onClick={() => handleGradeChange(g)}
                        className={`px-2.5 min-h-11 lg:min-h-0 lg:py-1 text-xs font-medium rounded-none transition-colors ${
                          activeGrade === g
                            ? 'bg-[var(--color-ochre)] text-[var(--color-ink-deep)]'
                            : 'text-[var(--color-paper)]/80 hover:text-[var(--color-paper)]'
                        }`}
                      >
                        Class {g}
                      </button>
                    ))}
                  </div>

                  <div className="flex items-center gap-1.5 min-w-0">
                    <button
                      type="button"
                      onClick={() => stepModel(-1)}
                      aria-label="Previous specimen"
                      className="inline-flex items-center justify-center w-11 h-11 lg:w-auto lg:h-auto lg:p-1.5 rounded-none bg-[var(--color-ink)] hover:bg-[var(--color-accent)] text-[var(--color-paper)] transition-colors shrink-0"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <div className="px-2 min-w-0">
                      <p className="font-serif text-base sm:text-lg font-bold leading-tight truncate">
                        {currentSpec.title}
                      </p>
                      <p className="text-[11px] text-[var(--color-ochre)] tabular-nums">
                        Specimen {activeModelIdx + 1} of {modelsForGrade.length} · {currentSpec.chapterTag}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => stepModel(1)}
                      aria-label="Next specimen"
                      className="inline-flex items-center justify-center w-11 h-11 lg:w-auto lg:h-auto lg:p-1.5 rounded-none bg-[var(--color-ink)] hover:bg-[var(--color-accent)] text-[var(--color-paper)] transition-colors shrink-0"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={toggleExplodedView}
                    disabled={!canExplode}
                    className={`inline-flex items-center gap-1.5 px-3 min-h-11 lg:min-h-0 lg:py-1.5 rounded-none text-xs font-bold transition-colors whitespace-nowrap disabled:opacity-45 disabled:cursor-not-allowed ${
                      isExploded
                        ? 'bg-[var(--color-ochre)] text-[var(--color-ink-deep)]'
                        : 'bg-[var(--color-ink)] text-[var(--color-paper)] hover:bg-[var(--color-accent)]'
                    }`}
                  >
                    <Layers className="w-3.5 h-3.5" />
                    {isExploded ? 'Assemble' : 'Explode'}
                  </button>

                  <button
                    type="button"
                    onClick={handleToggleQuizMode}
                    className={`inline-flex items-center gap-1.5 px-3 min-h-11 lg:min-h-0 lg:py-1.5 rounded-none text-xs font-bold transition-colors whitespace-nowrap ${
                      quizMode
                        ? 'bg-[var(--color-ochre)] text-[var(--color-ink-deep)]'
                        : 'bg-[var(--color-ink)] text-[var(--color-paper)] hover:bg-[var(--color-accent)]'
                    }`}
                  >
                    <HelpCircle className="w-3.5 h-3.5" />
                    {quizMode ? 'Exit Quiz' : 'Quiz Mode'}
                  </button>

                  <button
                    type="button"
                    onClick={() => setShowSmartboardPanel((v) => !v)}
                    className="inline-flex items-center gap-1.5 px-3 min-h-11 lg:min-h-0 lg:py-1.5 rounded-none text-xs font-medium bg-[var(--color-ink)] text-[var(--color-paper)] hover:bg-[var(--color-accent)] transition-colors whitespace-nowrap"
                  >
                    {showSmartboardPanel ? (
                      <>
                        <PanelRightClose className="w-3.5 h-3.5 text-[var(--color-ochre)]" />
                        <span className="hidden sm:inline">Hide Notes</span>
                      </>
                    ) : (
                      <>
                        <PanelRightOpen className="w-3.5 h-3.5 text-[var(--color-ochre)]" />
                        <span className="hidden sm:inline">Show Notes</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={toggleFullscreen}
                    className="inline-flex items-center gap-1.5 px-3.5 min-h-11 lg:min-h-0 lg:py-1.5 rounded-none text-xs font-bold border border-[var(--color-ochre)]/60 text-[var(--color-ochre)] hover:bg-[var(--color-ochre)] hover:text-[var(--color-ink-deep)] transition-colors whitespace-nowrap"
                  >
                    <Minimize2 className="w-3.5 h-3.5" />
                    Exit Smartboard
                  </button>
                </div>
              </div>
            )}

            {/* Main Viewport Row (holds persistent 3D mount + optional Smartboard side drawer) */}
            <div className="flex-1 min-h-0 flex flex-col lg:flex-row relative overflow-hidden">
              {/* Persistent 3D Canvas Area */}
              <div className="relative flex-1 min-h-0 lg:min-h-[380px] flex flex-col bg-[var(--color-ink-deep)]">
                <div ref={mountRef} className="absolute inset-0 w-full h-full" />

                {/* Top subtle label overlay (solid surface, zero backdrop-blur) */}
                {!isFullscreen && (
                  <div className="relative z-10 flex items-center justify-between gap-2 px-3 sm:px-4 pt-3 sm:pt-4 pointer-events-none">
                    <div className="flex items-center gap-1 pointer-events-auto min-w-0 flex-1">
                      <button
                        type="button"
                        onClick={() => stepModel(-1)}
                        aria-label="Previous specimen"
                        className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-none bg-[var(--color-ink-deep)]/92 border border-[var(--color-ochre)]/35 text-[var(--color-paper)]"
                      >
                        <ChevronLeft className="w-5 h-5" />
                      </button>
                      <div className="px-3 py-2 lg:py-1.5 rounded-none bg-[var(--color-ink-deep)]/92 border border-[var(--color-ochre)]/25 text-xs text-[var(--color-paper)]/92 truncate min-w-0">
                        <span className="font-medium text-[var(--color-ochre)]">Class {currentSpec.grade}</span>
                        <span className="mx-1.5" aria-hidden="true">·</span>
                        <span>{currentSpec.title}</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => stepModel(1)}
                        aria-label="Next specimen"
                        className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-none bg-[var(--color-ink-deep)]/92 border border-[var(--color-ochre)]/35 text-[var(--color-paper)]"
                      >
                        <ChevronRight className="w-5 h-5" />
                      </button>
                    </div>
                    <div className="flex items-center gap-2 pointer-events-auto shrink-0">
                      {quizMode && (
                        <div className="px-3 py-1.5 rounded-none bg-[var(--color-ochre)] text-xs font-bold text-[var(--color-ink-deep)] tabular-nums">
                          {identifiedIds.length} / {partsList.length} Identified
                        </div>
                      )}
                      {!quizMode && currentSpec.animatedNote && manualPhase === null && (
                        <div className="hidden sm:block px-2.5 py-1 rounded-none bg-[var(--color-ink-deep)]/90 border border-[var(--color-paper)]/15 text-[11px] text-[var(--color-paper)]/80">
                          {currentSpec.animatedNote}
                        </div>
                      )}
                      <button
                        type="button"
                        onClick={toggleFullscreen}
                        title="Open Fullscreen Smartboard Mode"
                        className="inline-flex items-center justify-center gap-1.5 w-11 h-11 lg:w-auto lg:h-auto px-2.5 lg:py-1.5 rounded-none bg-[var(--color-ink-deep)]/92 border border-[var(--color-ochre)]/35 text-[11px] font-medium text-[var(--color-paper)] hover:border-[var(--color-ochre)] transition-colors"
                      >
                        <Maximize2 className="w-3.5 h-3.5 text-[var(--color-ochre)]" />
                        <span className="hidden sm:inline">Fullscreen</span>
                      </button>
                    </div>
                  </div>
                )}

                {isFullscreen && quizMode && (
                  <div className="relative z-10 px-4 pt-4 flex justify-start pointer-events-none">
                    <div className="px-3.5 py-1.5 rounded-none bg-[var(--color-ochre)] text-xs sm:text-sm font-bold text-[var(--color-ink-deep)] tabular-nums">
                      Quiz Mode: {identifiedIds.length} / {partsList.length} Identified
                    </div>
                  </div>
                )}

                {/* Projected 2D Hotspot Buttons (direct DOM transforms, zero React re-renders) */}
                {showHotspots && !webglError && (
                  <div className="absolute inset-0 z-10 pointer-events-none overflow-hidden">
                    {partsList.map((part, idx) => {
                      const isKnown = identifiedIds.includes(part.id);
                      const label = quizMode && !isKnown ? String(idx + 1) : part.shortLabel;
                      return (
                        <button
                          key={`${modelId}-${part.id}`}
                          ref={(el) => {
                            hotspotDomRefs.current[part.id] = el;
                          }}
                          type="button"
                          onClick={() => handleSelectPart(part.id, true)}
                          style={{ visibility: 'hidden', willChange: 'transform' }}
                          className={`pointer-events-auto absolute top-0 left-0 inline-flex items-center gap-1.5 rounded-none font-medium whitespace-nowrap border ${
                            isFullscreen ? 'px-3 py-1.5 text-xs' : 'px-2 py-1.5 text-[11px] lg:px-2.5 lg:py-1'
                          } ${
                            selectedPartId === part.id
                              ? 'bg-[var(--color-ochre)] text-[var(--color-ink-deep)] border-[var(--color-paper)]/70 z-20'
                              : 'bg-[var(--color-ink-deep)]/92 text-[var(--color-paper)] border-[var(--color-paper)]/25 hover:border-[var(--color-ochre)]'
                          }`}
                        >
                          <span
                            className="w-2 h-2 rounded-none shrink-0"
                            style={{ backgroundColor: part.color }}
                          />
                          {label}
                        </button>
                      );
                    })}
                  </div>
                )}

                {webglError && (
                  <div className="relative z-20 m-auto max-w-sm p-6 text-center rounded-none bg-[var(--color-ink)] border border-[var(--color-ochre)]/30 text-[var(--color-paper)]">
                    <p className="font-serif text-xl mb-2">Interactive 3D Preview Paused</p>
                    <p className="text-sm text-[var(--color-paper)]/80">{webglError}</p>
                  </div>
                )}

                {/* Collapsible Bottom Control Dock */}
                <div className="relative z-20 mt-auto flex flex-col items-center pb-3 px-3 pointer-events-none">
                  <button
                    type="button"
                    onClick={() => setDockExpanded((v) => !v)}
                    className="pointer-events-auto inline-flex items-center gap-1.5 px-4 min-h-11 lg:min-h-0 lg:px-3 lg:py-1 rounded-t-md bg-[var(--color-ink-deep)]/92 border border-b-0 border-[var(--color-ochre)]/30 text-xs lg:text-[11px] font-medium text-[var(--color-paper)]/85 hover:text-[var(--color-ochre)] transition-colors"
                    aria-expanded={dockExpanded}
                  >
                    {dockExpanded ? (
                      <>
                        <ChevronDown className="w-3.5 h-3.5" />
                        Hide Controls
                      </>
                    ) : (
                      <>
                        <ChevronUp className="w-3.5 h-3.5" />
                        Show Controls
                      </>
                    )}
                  </button>

                  {dockExpanded && (
                    <div
                      className={`pointer-events-auto w-full flex flex-col gap-2.5 px-3.5 py-2.5 rounded-none bg-[var(--color-ink-deep)]/94 border border-[var(--color-paper)]/15 text-[var(--color-paper)] ${
                        isFullscreen ? 'max-w-2xl' : 'max-w-xl'
                      }`}
                    >
                      {/* Primary action row */}
                      <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center justify-center gap-2">
                        <button
                          type="button"
                          onClick={() => setAutoRotate((r) => !r)}
                          className={`inline-flex items-center gap-1.5 px-3 min-h-11 lg:min-h-0 lg:py-1.5 text-xs font-medium rounded-none transition-colors whitespace-nowrap shrink-0 inline-flex items-center justify-center gap-1.5 ${
                            autoRotate
                              ? 'bg-[var(--color-ochre)] text-[var(--color-ink-deep)]'
                              : 'bg-[var(--color-ink)] text-[var(--color-paper)] hover:bg-[var(--color-accent)]'
                          }`}
                        >
                          {autoRotate ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                          {autoRotate ? 'Auto-Rotate' : 'Paused'}
                        </button>

                        <button
                          type="button"
                          onClick={() => setShowHotspots((h) => !h)}
                          className={`inline-flex items-center gap-1.5 px-3 min-h-11 lg:min-h-0 lg:py-1.5 text-xs font-medium rounded-none transition-colors whitespace-nowrap shrink-0 inline-flex items-center justify-center gap-1.5 ${
                            showHotspots
                              ? 'bg-[var(--color-accent)] text-[var(--color-paper)] border border-[var(--color-ochre)]/40'
                              : 'bg-[var(--color-ink)] text-[var(--color-paper)]/80 hover:bg-[var(--color-accent)]'
                          }`}
                        >
                          {showHotspots ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                          {showHotspots ? 'Labels On' : 'Labels Off'}
                        </button>

                        {canExplode && (
                          <button
                            type="button"
                            onClick={toggleExplodedView}
                            className={`inline-flex items-center gap-1.5 px-3 min-h-11 lg:min-h-0 lg:py-1.5 text-xs font-medium rounded-none transition-colors whitespace-nowrap shrink-0 inline-flex items-center justify-center gap-1.5 ${
                              isExploded
                                ? 'bg-[var(--color-ochre)] text-[var(--color-ink-deep)]'
                                : 'bg-[var(--color-ink)] text-[var(--color-paper)] hover:bg-[var(--color-accent)]'
                            }`}
                          >
                            <Layers className="w-3.5 h-3.5" />
                            {isExploded ? 'Assemble' : 'Explode'}
                          </button>
                        )}

                        <button
                          type="button"
                          onClick={() => {
                            setExplodeAmount(0);
                            setManualPhase(null);
                            sceneApiRef.current?.resetView();
                          }}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-none bg-[var(--color-ink)] text-[var(--color-paper)] hover:bg-[var(--color-accent)] transition-colors whitespace-nowrap shrink-0"
                        >
                          <RotateCcw className="w-3.5 h-3.5" />
                          Reset View
                        </button>
                      </div>

                      {/* Exploded View slider */}
                      {canExplode && (
                        <div className="flex items-center gap-2.5 pt-2 border-t border-[var(--color-paper)]/12 text-[11px]">
                          <Layers className="w-3.5 h-3.5 text-[var(--color-ochre)] shrink-0" />
                          <label htmlFor="explode-slider" className="text-[var(--color-paper)]/85 whitespace-nowrap">
                            Separation
                          </label>
                          <input
                            id="explode-slider"
                            type="range"
                            min={0}
                            max={100}
                            value={Math.round(explodeAmount * 100)}
                            onChange={(e) => setExplodeAmount(Number(e.target.value) / 100)}
                            className="flex-1 h-8 lg:h-auto accent-[var(--color-ochre)] cursor-pointer"
                          />
                          <span className="text-[var(--color-ochre)] w-8 text-right tabular-nums">
                            {Math.round(explodeAmount * 100)}%
                          </span>
                        </div>
                      )}

                      {/* Step-by-Step Phase Scrubber for Mitosis & Heart */}
                      {activePresets && (
                        <div className="pt-2 border-t border-[var(--color-paper)]/12 space-y-2">
                          <div className="flex flex-wrap items-center justify-between gap-1.5">
                            <div className="flex flex-wrap items-center gap-1">
                              <button
                                type="button"
                                onClick={() => setManualPhase(null)}
                                className={`px-2.5 min-h-9 lg:min-h-0 lg:py-1 text-[11px] font-medium rounded transition-colors ${
                                  manualPhase === null
                                    ? 'bg-[var(--color-ochre)] text-[var(--color-ink-deep)]'
                                    : 'bg-[var(--color-ink)] text-[var(--color-paper)]/85 hover:bg-[var(--color-accent)]'
                                }`}
                              >
                                Live Loop
                              </button>
                              {activePresets.map((preset) => {
                                const active = manualPhase !== null && Math.abs(manualPhase - preset.value) < 0.1;
                                return (
                                  <button
                                    key={preset.label}
                                    type="button"
                                    onClick={() => setManualPhase(preset.value)}
                                    className={`px-2.5 min-h-9 lg:min-h-0 lg:py-1 text-[11px] font-medium rounded transition-colors ${
                                      active
                                        ? 'bg-[var(--color-ochre)] text-[var(--color-ink-deep)]'
                                        : 'bg-[var(--color-ink)] text-[var(--color-paper)]/85 hover:bg-[var(--color-accent)]'
                                    }`}
                                  >
                                    {preset.label}
                                  </button>
                                );
                              })}
                            </div>
                          </div>
                          <div className="flex items-center gap-2 text-[11px]">
                            <span className="text-[var(--color-paper)]/70 whitespace-nowrap">Phase</span>
                            <input
                              type="range"
                              aria-label="Scrub animation phase"
                              min={0}
                              max={100}
                              value={Math.round((manualPhase ?? 0.35) * 100)}
                              onChange={(e) => setManualPhase(Number(e.target.value) / 100)}
                              className="flex-1 h-8 lg:h-auto accent-[var(--color-ochre)] cursor-pointer"
                            />
                          </div>
                          {manualPhase !== null && (
                            <p className="text-[11px] text-[var(--color-paper)]/80 leading-snug text-center">
                              {(
                                activePresets.reduce((best, cur) =>
                                  Math.abs(cur.value - manualPhase) < Math.abs(best.value - manualPhase) ? cur : best
                                )
                              ).note}
                            </p>
                          )}
                        </div>
                      )}

                      {isFullscreen && (
                        <p className="hidden sm:block text-center text-[10px] text-[var(--color-paper)]/50 pt-1 border-t border-[var(--color-paper)]/10">
                          Shortcuts: ← / → switch model · E explode · Space rotate · H hotspots · R reset · Esc exit
                        </p>
                      )}
                    </div>
                  )}
                </div>
              </div>

              {/* Collapsible Side Presentation Inspector inside Smartboard Mode */}
              {isFullscreen && showSmartboardPanel && (
                <aside
                  aria-label="Smartboard presentation notes"
                  className="w-full lg:w-[360px] xl:w-[400px] shrink-0 bg-[var(--color-ink)] text-[var(--color-paper)] border-t lg:border-t-0 lg:border-l border-[var(--color-ochre)]/25 p-5 sm:p-6 overflow-y-auto flex flex-col max-h-[42dvh] lg:max-h-none"
                >
                  {renderInspectorContent(true)}
                </aside>
              )}
            </div>
          </div>

          {!isFullscreen && (
            <p className="lg:hidden text-xs text-[var(--color-muted)] -mt-1 px-0.5">
              Drag sideways to rotate the model, pinch to zoom, swipe up or down to scroll the page. Tap a label to inspect that part.
            </p>
          )}

          {/* Right: Structure & Function Inspector (shown in normal page layout) */}
          {!isFullscreen && (
            <div className="lg:col-span-3 rounded-none bg-[var(--color-ink)] text-[var(--color-paper)] p-5 flex flex-col border border-[var(--color-ink)] scroll-mt-[4.25rem]">
              {renderInspectorContent(false)}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
