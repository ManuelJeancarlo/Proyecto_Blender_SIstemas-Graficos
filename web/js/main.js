/**
 * Mazinger Z urbano · Prototipo Three.js
 * ---------------------------------------
 * Carga el GLB del blockout, lo presenta con OrbitControls y añade
 * tres interacciones básicas: auto-rotación, wireframe y reset de vista.
 *
 * El modelo se exporta desde Blender con Y arriba y el frente hacia +Z.
 * Unidades: metros (altura aproximada 30 m).
 */

import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

/* --------------------------------------------------------------------------
   Referencias del DOM
   -------------------------------------------------------------------------- */
const canvas = document.querySelector('#scene');
const loaderEl = document.querySelector('#loader');
const progressEl = document.querySelector('#loader-progress');
const detailEl = document.querySelector('#loader-detail');
const errorEl = document.querySelector('#error');
const errorDetail = document.querySelector('#error-detail');
const triEl = document.querySelector('#tri-count');
const objEl = document.querySelector('#obj-count');
const btnRotate = document.querySelector('#btn-rotate');
const btnWire = document.querySelector('#btn-wire');
const btnReset = document.querySelector('#btn-reset');

/* --------------------------------------------------------------------------
   Escena base
   -------------------------------------------------------------------------- */
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x05070b);
scene.fog = new THREE.Fog(0x05070b, 95, 280);

const camera = new THREE.PerspectiveCamera(
  35,
  window.innerWidth / window.innerHeight,
  0.1,
  1000,
);
camera.position.set(34, 22, 58);

const renderer = new THREE.WebGLRenderer({
  canvas,
  antialias: true,
  powerPreference: 'high-performance',
});
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.12;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFShadowMap;

/* --------------------------------------------------------------------------
   Controles
   -------------------------------------------------------------------------- */
const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.055;
controls.rotateSpeed = 0.7;
controls.zoomSpeed = 0.85;
controls.panSpeed = 0.7;
controls.minDistance = 12;
controls.maxDistance = 190;
controls.minPolarAngle = 0.15;
controls.maxPolarAngle = Math.PI / 2 - 0.02;
controls.target.set(0, 15, 0);
controls.autoRotate = true;
controls.autoRotateSpeed = 0.55;

const prefersReducedMotion = window.matchMedia(
  '(prefers-reduced-motion: reduce)',
).matches;

if (prefersReducedMotion) {
  controls.autoRotate = false;
  btnRotate.classList.remove('is-active');
  btnRotate.setAttribute('aria-pressed', 'false');
}

/* --------------------------------------------------------------------------
   Luces
   -------------------------------------------------------------------------- */
const hemi = new THREE.HemisphereLight(0x93b4ff, 0x0a0d13, 1.35);
scene.add(hemi);

const keyLight = new THREE.DirectionalLight(0xfff0dd, 3.1);
keyLight.position.set(38, 62, 44);
keyLight.castShadow = true;
keyLight.shadow.mapSize.set(2048, 2048);
keyLight.shadow.camera.near = 1;
keyLight.shadow.camera.far = 230;
keyLight.shadow.camera.left = -52;
keyLight.shadow.camera.right = 52;
keyLight.shadow.camera.top = 78;
keyLight.shadow.camera.bottom = -22;
keyLight.shadow.bias = -0.0004;
scene.add(keyLight);
scene.add(keyLight.target);

const fillLight = new THREE.DirectionalLight(0x7fa6ff, 1.1);
fillLight.position.set(-48, 26, 32);
scene.add(fillLight);

const rimLight = new THREE.DirectionalLight(0xff4d33, 2.0);
rimLight.position.set(-8, 34, -52);
scene.add(rimLight);

/* --------------------------------------------------------------------------
   Suelo, rejilla y plataforma
   -------------------------------------------------------------------------- */
const floor = new THREE.Mesh(
  new THREE.PlaneGeometry(360, 360),
  new THREE.MeshStandardMaterial({
    color: 0x090d14,
    roughness: 0.96,
    metalness: 0.05,
  }),
);
floor.rotation.x = -Math.PI / 2;
floor.position.y = -0.04;
floor.receiveShadow = true;
scene.add(floor);

const grid = new THREE.GridHelper(260, 52, 0x2a3446, 0x121a26);
grid.material.transparent = true;
grid.material.opacity = 0.5;
grid.position.y = 0.01;
scene.add(grid);

const ring = new THREE.Mesh(
  new THREE.RingGeometry(17.4, 17.7, 160),
  new THREE.MeshBasicMaterial({
    color: 0xe02b35,
    transparent: true,
    opacity: 0.38,
    side: THREE.DoubleSide,
  }),
);
ring.rotation.x = -Math.PI / 2;
ring.position.y = 0.02;
scene.add(ring);

const ringOuter = new THREE.Mesh(
  new THREE.RingGeometry(22.2, 22.32, 160),
  new THREE.MeshBasicMaterial({
    color: 0xe02b35,
    transparent: true,
    opacity: 0.14,
    side: THREE.DoubleSide,
  }),
);
ringOuter.rotation.x = -Math.PI / 2;
ringOuter.position.y = 0.02;
scene.add(ringOuter);

/* --------------------------------------------------------------------------
   Vista inicial (se recalcula con el bounding box del modelo)
   -------------------------------------------------------------------------- */
const HOME = {
  position: camera.position.clone(),
  target: controls.target.clone(),
};

function applyHomeView() {
  camera.position.copy(HOME.position);
  controls.target.copy(HOME.target);
  controls.update();
}

/* --------------------------------------------------------------------------
   Carga del GLB
   -------------------------------------------------------------------------- */
const gltfLoader = new GLTFLoader();
let model = null;
let wireframe = false;
const materials = new Set();

function setLoaderProgress(percent, message) {
  progressEl.style.width = `${Math.min(100, Math.max(0, percent))}%`;
  if (message) detailEl.textContent = message;
}

function hideLoader() {
  loaderEl.classList.add('is-hidden');
}

function showError(error) {
  hideLoader();
  errorEl.hidden = false;
  errorDetail.textContent =
    error?.message ||
    'Comprueba que mazinger.glb existe en web/assets/models y sirve la carpeta por HTTP.';
  console.error('[Mazinger] Error al cargar el GLB:', error);
}

function frameModel(object) {
  const box = new THREE.Box3().setFromObject(object);
  const size = box.getSize(new THREE.Vector3());
  const center = box.getCenter(new THREE.Vector3());
  const maxDim = Math.max(size.x, size.y, size.z);

  // El modelo está apoyado en y=0; ajustamos suelo y plataforma a su base.
  floor.position.y = box.min.y - 0.04;
  grid.position.y = box.min.y + 0.01;
  ring.position.y = box.min.y + 0.02;
  ringOuter.position.y = box.min.y + 0.02;

  const distance = maxDim * 1.95;
  HOME.target.set(center.x, center.y, center.z);
  HOME.position.set(
    center.x + distance * 0.52,
    center.y + distance * 0.22,
    center.z + distance * 0.86,
  );

  camera.near = Math.max(0.1, maxDim * 0.01);
  camera.far = Math.max(400, maxDim * 40);
  camera.updateProjectionMatrix();

  controls.minDistance = maxDim * 0.45;
  controls.maxDistance = maxDim * 6.5;
  controls.target.copy(HOME.target);
  camera.position.copy(HOME.position);
  controls.update();

  keyLight.target.position.copy(center);
  keyLight.target.updateMatrixWorld();

  // La niebla se adapta a la escala del modelo.
  scene.fog.near = maxDim * 2.6;
  scene.fog.far = maxDim * 8.5;
}

gltfLoader.load(
  './assets/models/mazinger.glb',
  (gltf) => {
    model = gltf.scene;
    model.name = 'MZ_Blockout';

    let triangles = 0;
    let meshCount = 0;

    model.traverse((object) => {
      if (!object.isMesh) return;

      meshCount += 1;
      object.castShadow = true;
      object.receiveShadow = true;
      object.frustumCulled = true;

      const geometry = object.geometry;
      if (geometry) {
        const count = geometry.index
          ? geometry.index.count
          : geometry.attributes.position?.count ?? 0;
        triangles += count / 3;
      }

      const list = Array.isArray(object.material)
        ? object.material
        : [object.material];
      for (const material of list) {
        if (!material) continue;
        material.envMapIntensity = 0.9;
        materials.add(material);
      }
    });

    scene.add(model);
    frameModel(model);

    triEl.textContent = Math.round(triangles).toLocaleString('es-CR');
    objEl.textContent = meshCount.toLocaleString('es-CR');

    setLoaderProgress(100, 'Listo');
    window.setTimeout(hideLoader, 350);

    console.info(
      `[Mazinger] GLB cargado: ${meshCount} mallas, ${Math.round(
        triangles,
      )} triángulos.`,
    );
  },
  (event) => {
    if (event.total > 0) {
      const percent = (event.loaded / event.total) * 100;
      setLoaderProgress(percent, `Cargando geometría… ${Math.round(percent)}%`);
    } else {
      setLoaderProgress(45, 'Cargando geometría…');
    }
  },
  showError,
);

/* --------------------------------------------------------------------------
   Interacciones
   -------------------------------------------------------------------------- */
btnRotate.addEventListener('click', () => {
  controls.autoRotate = !controls.autoRotate;
  btnRotate.classList.toggle('is-active', controls.autoRotate);
  btnRotate.setAttribute('aria-pressed', String(controls.autoRotate));
});

btnWire.addEventListener('click', () => {
  wireframe = !wireframe;
  for (const material of materials) {
    material.wireframe = wireframe;
    material.needsUpdate = true;
  }
  btnWire.classList.toggle('is-active', wireframe);
  btnWire.setAttribute('aria-pressed', String(wireframe));
});

btnReset.addEventListener('click', () => {
  applyHomeView();
});

/* --------------------------------------------------------------------------
   Loop y resize
   -------------------------------------------------------------------------- */
const timer = new THREE.Timer();

function animate() {
  requestAnimationFrame(animate);
  timer.update();
  const delta = Math.min(timer.getDelta(), 0.1);
  controls.update(delta);
  renderer.render(scene, camera);
}

function onResize() {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);
}

window.addEventListener('resize', onResize);
animate();
