import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';

import { SCENE_CONFIG } from './config.js';
import { createSpecialMaterials } from './materials.js';
import { createEnvironmentEffects } from './effects.js';

// --- 1. Inicialización de Renderizador, Escena y Cámara ---
const container = document.getElementById('canvas-container');
const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.05;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
container.appendChild(renderer.domElement);

const scene = new THREE.Scene();
const initialPreset = SCENE_CONFIG.lightingPresets.day;
scene.background = new THREE.Color(initialPreset.skyColor);
scene.fog = new THREE.FogExp2(initialPreset.skyColor, initialPreset.fogDensity);

const initCam = SCENE_CONFIG.cameras.cinematic;
const camera = new THREE.PerspectiveCamera(initCam.fov, window.innerWidth / window.innerHeight, 0.5, 2500);
camera.position.set(...initCam.position);

const controls = new OrbitControls(camera, renderer.domElement);
controls.target.set(...initCam.target);
controls.enableDamping = true;
controls.dampingFactor = 0.06;
controls.maxPolarAngle = Math.PI * 0.495; // Evita atravesar el suelo
controls.minDistance = 12;
controls.maxDistance = 420;
controls.update();

// --- 2. Sistema de Iluminación ---
const hemiLight = new THREE.HemisphereLight(
  initialPreset.hemiSky,
  initialPreset.hemiGround,
  initialPreset.hemiIntensity
);
scene.add(hemiLight);

const sunLight = new THREE.DirectionalLight(initialPreset.sunColor, initialPreset.sunIntensity);
sunLight.position.set(...initialPreset.sunPos);
sunLight.target.position.set(0, 30, 0);
sunLight.castShadow = true;
sunLight.shadow.mapSize.set(2048, 2048);
const sc = sunLight.shadow.camera;
sc.left = -140;
sc.right = 140;
sc.top = 140;
sc.bottom = -140;
sc.near = 10;
sc.far = 600;
sunLight.shadow.bias = -0.0005;
scene.add(sunLight, sunLight.target);

// --- 3. Post-Procesado (Bloom para ojos y placas pectorales) ---
const composer = new EffectComposer(renderer);
composer.addPass(new RenderPass(scene, camera));
const bloomPass = new UnrealBloomPass(
  new THREE.Vector2(window.innerWidth, window.innerHeight),
  0.9,
  0.55,
  0.85
);
composer.addPass(bloomPass);
composer.addPass(new OutputPass());

// --- 4. Materiales y Efectos de Entorno ---
const { facadeMat, eyeMat, breastFireMat } = createSpecialMaterials();
const envEffects = createEnvironmentEffects(scene);

// --- 5. Referencias a Nodos Articulados de Mazinger Z ---
const rig = {
  master: null,
  torso: null,
  brazoDer: null,
  antebrazoDer: null,
  brazoIzq: null,
  antebrazoIzq: null,
  placaDer: null,
  placaIzq: null,
  pilderParts: [],
  initialTransforms: new Map()
};

let mixer = null;
let currentActionMode = 'idle'; // 'idle' | 'rocket' | 'breastfire' | 'pilder'
let isPaused = false;
let cameraLerp = null;

// --- 6. Carga del Modelo GLB Externo ---
const loader = new GLTFLoader();
const progressFill = document.getElementById('progress-fill');
const loadingScreen = document.getElementById('loading-screen');
const loadingTitle = document.getElementById('loading-title');
const loadingDetail = document.getElementById('loading-detail');

loader.load(
  SCENE_CONFIG.modelPath,
  (gltf) => {
    const model = gltf.scene;

    model.traverse((obj) => {
      // Guardar transformaciones originales de cada nodo
      rig.initialTransforms.set(obj.uuid, {
        position: obj.position.clone(),
        rotation: obj.rotation.clone(),
        scale: obj.scale.clone()
      });

      // Mapear jerarquía articulada de Mazinger Z
      switch (obj.name) {
        case 'Mazinger_Master': rig.master = obj; break;
        case 'Mazinger_Torso_Cabeza_ROOT': rig.torso = obj; break;
        case 'Brazo_Der': rig.brazoDer = obj; break;
        case 'Antebrazo_Der': rig.antebrazoDer = obj; break;
        case 'Brazo_Izq': rig.brazoIzq = obj; break;
        case 'Antebrazo_Izq': rig.antebrazoIzq = obj; break;
        case 'Placa_Roja_Der': rig.placaDer = obj; break;
        case 'Placa_Roja_Izq': rig.placaIzq = obj; break;
        case 'Pilder_Aleta':
        case 'Pilder_Cupula':
        case 'Pilder_Fuselaje':
        case 'Pilder_Turbinas':
          rig.pilderParts.push(obj);
          break;
      }

      if (obj.isMesh) {
        obj.castShadow = true;
        obj.receiveShadow = true;

        const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
        const replaced = mats.map((m) => {
          if (!m) return m;
          if (m.name === 'Fachada_Procedural') return facadeMat;
          if (m.name === 'Ojos_Brillantes') return eyeMat;
          if (obj.name === 'Placa_Roja_Der' || obj.name === 'Placa_Roja_Izq') return breastFireMat;
          return m;
        });
        obj.material = Array.isArray(obj.material) ? replaced : replaced[0];
      }
    });

    scene.add(model);

    // Si el GLB incluye animaciones embebidas de Blender, activarlas también
    if (gltf.animations && gltf.animations.length > 0) {
      mixer = new THREE.AnimationMixer(model);
      gltf.animations.forEach((clip) => mixer.clipAction(clip).play());
    }

    progressFill.style.width = '100%';
    loadingScreen.style.opacity = '0';
    setTimeout(() => loadingScreen.remove(), 650);
  },
  (xhr) => {
    if (xhr.lengthComputable) {
      const pct = Math.min(100, Math.round((xhr.loaded / xhr.total) * 100));
      progressFill.style.width = `${pct}%`;
      loadingDetail.textContent = `Descargando geometría y materiales... ${pct}%`;
    }
  },
  (error) => {
    console.error('Error cargando GLB:', error);
    loadingTitle.textContent = 'No se encontró el archivo .glb';
    loadingDetail.innerHTML =
      `Coloca tu modelo exportado en <strong>assets/models/mazinger_escena.glb</strong> y abre el proyecto mediante un servidor local (ej. VS Code Live Server).`;
  }
);

// --- 7. Interactividad por Raycasting (Selección de Objetos) ---
const raycaster = new THREE.Raycaster();
const pointer = new THREE.Vector2();
let selectedMesh = null;
let originalEmissive = null;

const selectedPartLabel = document.getElementById('selected-part');
const inspectorCard = document.getElementById('inspector-card');

function clearHighlight() {
  if (selectedMesh && selectedMesh.material && selectedMesh.material.emissive && originalEmissive) {
    selectedMesh.material.emissive.copy(originalEmissive);
  }
  selectedMesh = null;
  originalEmissive = null;
}

window.addEventListener('pointerdown', (event) => {
  if (event.target !== renderer.domElement || event.button !== 0) return;

  pointer.x = (event.clientX / window.innerWidth) * 2 - 1;
  pointer.y = -(event.clientY / window.innerHeight) * 2 + 1;

  raycaster.setFromCamera(pointer, camera);
  const intersects = raycaster.intersectObjects(scene.children, true);
  const hit = intersects.find((item) => item.object.isMesh && !item.object.name.startsWith('Marcas'));

  clearHighlight();

  if (!hit) {
    selectedPartLabel.textContent = 'Selección: Ninguna';
    return;
  }

  const mesh = hit.object;
  selectedMesh = mesh;
  const partName = mesh.name || mesh.parent?.name || 'Elemento_3D';
  const matName = Array.isArray(mesh.material) ? mesh.material[0]?.name : mesh.material?.name;

  if (mesh.material && mesh.material.emissive) {
    originalEmissive = mesh.material.emissive.clone();
    mesh.material.emissive.setHex(0x3b82f6);
  }

  selectedPartLabel.textContent = `Selección: ${partName}`;
  inspectorCard.innerHTML = `
    <p><strong>Objeto:</strong> ${partName}</p>
    <p><strong>Material:</strong> ${matName || 'Estándar PBR'}</p>
    <p><strong>Coordenadas:</strong> X:${hit.point.x.toFixed(1)} Y:${hit.point.y.toFixed(1)} Z:${hit.point.z.toFixed(1)}</p>
  `;

  // Respuesta contextual al hacer clic sobre partes clave de Mazinger
  if (partName.includes('Antebrazo') || partName.includes('Brazo')) {
    setActionMode('rocket');
  } else if (partName.includes('Placa_Roja') || partName.includes('Pecho')) {
    setActionMode('breastfire');
  } else if (partName.includes('Pilder') || partName.includes('Ojos')) {
    setActionMode('pilder');
  }
});

// --- 8. Controles de UI, Cámaras, Animaciones y Teclado ---
function setCameraView(key) {
  const preset = SCENE_CONFIG.cameras[key];
  if (!preset) return;

  document.querySelectorAll('[data-cam]').forEach((b) => b.classList.remove('active'));
  const activeBtn = document.querySelector(`[data-cam="${key}"]`);
  if (activeBtn) activeBtn.classList.add('active');

  cameraLerp = {
    pos: new THREE.Vector3(...preset.position),
    target: new THREE.Vector3(...preset.target),
    fov: preset.fov
  };
}

function resetRigTransforms() {
  scene.traverse((obj) => {
    const init = rig.initialTransforms.get(obj.uuid);
    if (init) {
      obj.position.copy(init.position);
      obj.rotation.copy(init.rotation);
      obj.scale.copy(init.scale);
    }
  });
  breastFireMat.emissiveIntensity = 0.4;
}

function setActionMode(mode) {
  currentActionMode = mode;
  resetRigTransforms();

  const map = {
    idle: 'btn-idle',
    rocket: 'btn-rocket',
    breastfire: 'btn-breastfire',
    pilder: 'btn-pilder'
  };
  Object.values(map).forEach((id) => document.getElementById(id)?.classList.remove('active'));
  document.getElementById(map[mode])?.classList.add('active');
}

function setLightingPreset(key) {
  const p = SCENE_CONFIG.lightingPresets[key];
  if (!p) return;

  scene.background.setHex(p.skyColor);
  scene.fog.color.setHex(p.skyColor);
  scene.fog.density = p.fogDensity;

  hemiLight.color.setHex(p.hemiSky);
  hemiLight.groundColor.setHex(p.hemiGround);
  hemiLight.intensity = p.hemiIntensity;

  sunLight.color.setHex(p.sunColor);
  sunLight.intensity = p.sunIntensity;
  sunLight.position.set(...p.sunPos);

  ['btn-day', 'btn-sunset', 'btn-night'].forEach((id) => document.getElementById(id)?.classList.remove('active'));
  document.getElementById(`btn-${key}`)?.classList.add('active');
}

document.querySelectorAll('[data-cam]').forEach((btn) => {
  btn.addEventListener('click', () => setCameraView(btn.dataset.cam));
});

document.getElementById('btn-idle').addEventListener('click', () => setActionMode('idle'));
document.getElementById('btn-rocket').addEventListener('click', () => setActionMode('rocket'));
document.getElementById('btn-breastfire').addEventListener('click', () => setActionMode('breastfire'));
document.getElementById('btn-pilder').addEventListener('click', () => setActionMode('pilder'));

document.getElementById('btn-day').addEventListener('click', () => setLightingPreset('day'));
document.getElementById('btn-sunset').addEventListener('click', () => setLightingPreset('sunset'));
document.getElementById('btn-night').addEventListener('click', () => setLightingPreset('night'));

const btnSmoke = document.getElementById('btn-smoke');
btnSmoke.addEventListener('click', () => {
  envEffects.smokeGroup.visible = !envEffects.smokeGroup.visible;
  btnSmoke.classList.toggle('active', envEffects.smokeGroup.visible);
  btnSmoke.textContent = envEffects.smokeGroup.visible ? 'Humo: ON' : 'Humo: OFF';
});

const bloomSlider = document.getElementById('bloom-slider');
const bloomVal = document.getElementById('bloom-val');
bloomSlider.addEventListener('input', (e) => {
  const val = parseFloat(e.target.value);
  bloomPass.strength = val;
  bloomVal.textContent = val.toFixed(2);
});

document.getElementById('btn-reset-parts').addEventListener('click', () => {
  clearHighlight();
  setActionMode('idle');
  setCameraView('cinematic');
  selectedPartLabel.textContent = 'Selección: Ninguna';
  inspectorCard.innerHTML = '<p>Escena restablecida. Haz clic sobre cualquier elemento 3D para inspeccionarlo.</p>';
});

window.addEventListener('keydown', (e) => {
  if (e.key === '1') setCameraView('cinematic');
  if (e.key === '2') setCameraView('low');
  if (e.key === '3') setCameraView('head');
  if (e.key === '4') setCameraView('street');
  if (e.code === 'Space') {
    e.preventDefault();
    isPaused = !isPaused;
  }
});

// --- 9. Animación Procedural Articulada ---
function updateProceduralAnimations(t) {
  if (!rig.master) return;

  if (currentActionMode === 'idle') {
    // Respiración sutil del torso
    if (rig.torso) {
      const init = rig.initialTransforms.get(rig.torso.uuid);
      if (init) rig.torso.position.y = init.position.y + Math.sin(t * 1.8) * 0.04;
    }
  } else if (currentActionMode === 'rocket') {
    // Eleva brazo derecho y proyecta el antebrazo (Puño Cohete)
    if (rig.brazoDer) {
      const init = rig.initialTransforms.get(rig.brazoDer.uuid);
      if (init) rig.brazoDer.rotation.x = init.rotation.x - 1.35;
    }
    if (rig.antebrazoDer) {
      const init = rig.initialTransforms.get(rig.antebrazoDer.uuid);
      const cycle = (t * 0.9) % 1;
      const launch = cycle < 0.7 ? Math.pow(cycle / 0.7, 1.6) * 18 : 0;
      if (init) rig.antebrazoDer.position.y = init.position.y - launch;
    }
  } else if (currentActionMode === 'breastfire') {
    // Carga térmica en Placa_Roja_Der y Placa_Roja_Izq
    const pulse = 1.6 + Math.sin(t * 8.0) * 1.1;
    breastFireMat.emissiveIntensity = pulse;
    if (rig.torso) {
      const init = rig.initialTransforms.get(rig.torso.uuid);
      if (init) rig.torso.rotation.x = init.rotation.x - 0.08;
    }
  } else if (currentActionMode === 'pilder') {
    // Maniobra de descenso / acople del Hover Pilder sobre la cabeza
    const hover = Math.abs(Math.sin(t * 1.5)) * 2.2;
    for (const part of rig.pilderParts) {
      const init = rig.initialTransforms.get(part.uuid);
      if (init) part.position.y = init.position.y + hover;
    }
  }
}

// --- 10. Resize y Bucle Principal ---
function onWindowResize() {
  const aspect = window.innerWidth / window.innerHeight;
  const refAspect = 0.8;
  const baseFov = cameraLerp ? cameraLerp.fov : camera.fov;
  camera.fov =
    aspect >= refAspect
      ? baseFov
      : (2 * Math.atan(Math.tan((baseFov * Math.PI) / 360) * (refAspect / aspect)) * 180) / Math.PI;
  camera.aspect = aspect;
  camera.updateProjectionMatrix();

  renderer.setSize(window.innerWidth, window.innerHeight);
  composer.setSize(window.innerWidth, window.innerHeight);
}
window.addEventListener('resize', onWindowResize);

const clock = new THREE.Clock();
const fpsCounter = document.getElementById('fps-counter');
let frames = 0;
let lastFpsTime = performance.now();

renderer.setAnimationLoop(() => {
  const delta = clock.getDelta();
  const elapsed = clock.getElapsedTime();

  if (!isPaused) {
    if (mixer) mixer.update(delta);
    updateProceduralAnimations(elapsed);
    envEffects.update(elapsed);
  }

  // Transición suave entre cámaras
  if (cameraLerp) {
    camera.position.lerp(cameraLerp.pos, 0.08);
    controls.target.lerp(cameraLerp.target, 0.08);
    if (camera.position.distanceTo(cameraLerp.pos) < 0.15) {
      cameraLerp = null;
    }
  }

  controls.update();
  composer.render();

  // Contador FPS
  frames++;
  const now = performance.now();
  if (now - lastFpsTime >= 500) {
    const fps = Math.round((frames * 1000) / (now - lastFpsTime));
    fpsCounter.textContent = `FPS: ${fps}`;
    frames = 0;
    lastFpsTime = now;
  }
});
