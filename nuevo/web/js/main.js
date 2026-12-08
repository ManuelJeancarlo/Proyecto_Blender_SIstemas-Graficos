/* Mazinger Z urbano — visor Three.js
 * Proyecto Final · Sistemas Gráficos (II Semestre 2026)
 * Carga mazinger.glb + entorno_urbano.glb, cámara con OrbitControls, humo animado,
 * ojos emisivos con bloom, wireframe y selección de piezas por raycasting.
 * Ejes: Blender (Z arriba) -> glTF/Three.js (Y arriba): (x, y, z)_three = (x, z, -y)_blender.
 */
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';

// ---------------------------------------------------------------- configuración
const MODELS = ['./assets/models/mazinger.glb', './assets/models/entorno_urbano.glb'];
const SKY = 0x9fb6d4;
// Cámara de referencia (misma que Camera_Escena de Blender)
const REF = { pos: new THREE.Vector3(-14, 95, 150), target: new THREE.Vector3(0, 55, 0), fov: 54.9, aspect: 0.8 };
// Bolas de humo (x, y, z, radio) en coordenadas de Three.js
const PUFFS = [[14,2,-2,5],[18,5,-6,6],[10,8,-8,5.5],[16,10,0,4.5],[20,3,4,4],[-14,2,-2,5],[-18,5.5,-6,6],[-10,8,-8,5],
  [-16,10,0,4.5],[-20,3,4,4],[-6,2.5,22,5],[8,3,28,6],[0,4,40,7],[-12,2,34,5],[14,2,18,4.5],
  [14,14,-6,4],[15,20,-7,3.5],[16,26,-8,3],[-14,14,-6,4],[-15,20,-7,3.5],[-16,26,-8,3]];

// ---------------------------------------------------------------- escena base
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
document.body.appendChild(renderer.domElement);

const scene = new THREE.Scene();
scene.background = new THREE.Color(SKY);
scene.fog = new THREE.FogExp2(SKY, 0.0035);

const camera = new THREE.PerspectiveCamera(REF.fov, innerWidth / innerHeight, 0.5, 2500);
camera.position.copy(REF.pos);

// Luces: hemisférica (cielo/suelo) + sol con sombras
scene.add(new THREE.HemisphereLight(0xd6e6ff, 0x4a4f55, 1.1));
const sun = new THREE.DirectionalLight(0xfff0d8, 2.6);
sun.position.set(-90, 170, 120);
sun.target.position.set(0, 30, 0);
sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048);
Object.assign(sun.shadow.camera, { left: -140, right: 140, top: 140, bottom: -140, near: 10, far: 600 });
sun.shadow.bias = -0.0005;
scene.add(sun, sun.target);

// ---------------------------------------------------------------- controles
const controls = new OrbitControls(camera, renderer.domElement);
controls.target.copy(REF.target);
controls.enableDamping = true;
controls.dampingFactor = 0.08;
controls.minDistance = 30;
controls.maxDistance = 450;
controls.maxPolarAngle = Math.PI * 0.49;   // no bajar de la calle
controls.autoRotateSpeed = 0.6;
controls.update();

// ---------------------------------------------------------------- post-proceso (bloom)
const composer = new EffectComposer(renderer);
composer.addPass(new RenderPass(scene, camera));
const bloom = new UnrealBloomPass(new THREE.Vector2(innerWidth, innerHeight), 0.9, 0.55, 0.85);
composer.addPass(bloom);
composer.addPass(new OutputPass());

// ---------------------------------------------------------------- materiales
/** Fachada procedural: rejilla de ventanas en coordenadas locales (equivale al material de Blender). */
function createFacadeMaterial() {
  const mat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.75, metalness: 0 });
  mat.onBeforeCompile = (sh) => {
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vObj; varying vec3 vN;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvObj = position; vN = normal;');
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vObj; varying vec3 vN; float gWin;')
      .replace('#include <color_fragment>', '#include <color_fragment>\n' +
        'float hf = fract((vObj.x - vObj.z) * 0.25); float vf = fract(vObj.y / 3.2);\n' +
        'gWin = step(0.2,hf)*(1.0-step(0.8,hf))*step(0.25,vf)*(1.0-step(0.75,vf))*step(abs(vN.y),0.5);\n' +
        'diffuseColor.rgb = mix(vec3(0.52,0.50,0.47), vec3(0.03,0.07,0.16), gWin);')
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor = 0.75 - 0.6*gWin;')
      .replace('#include <metalnessmap_fragment>', '#include <metalnessmap_fragment>\nmetalnessFactor = 0.35*gWin;');
  };
  return mat;
}
const facadeMat = createFacadeMaterial();
const EYE_ON = new THREE.Color(1.0, 0.82, 0.3).multiplyScalar(2.6);
const EYE_OFF = new THREE.Color(0.55, 0.45, 0.15);
const eyeMat = new THREE.MeshBasicMaterial({ color: EYE_ON });

// ---------------------------------------------------------------- carga de modelos
const world = new THREE.Group();
scene.add(world);
const loaderEl = document.getElementById('loader');
const fillEl = document.getElementById('loader-fill');
const progress = MODELS.map(() => 0);

function onModelLoaded(gltf) {
  gltf.scene.traverse((o) => {
    if (!o.isMesh) return;
    // Sustituye por nombre los materiales que no viajan en el GLB
    const swap = (m) => (m.name === 'Fachada_Procedural' ? facadeMat : m.name === 'Ojos_Brillantes' ? eyeMat : m);
    o.material = Array.isArray(o.material) ? o.material.map(swap) : swap(o.material);
    o.castShadow = true;
    o.receiveShadow = true;
  });
  world.add(gltf.scene);
}

const gltfLoader = new GLTFLoader();
Promise.all(MODELS.map((url, i) => new Promise((resolve, reject) => {
  gltfLoader.load(url, (g) => { onModelLoaded(g); resolve(); },
    (e) => { if (e.total) { progress[i] = e.loaded / e.total; fillEl.style.width = (100 * progress.reduce((a, b) => a + b) / MODELS.length) + '%'; } },
    reject);
}))).then(() => {
  addRoadMarks();
  showStats();
  loaderEl.style.opacity = 0;
  setTimeout(() => loaderEl.remove(), 700);
}).catch((err) => {
  document.getElementById('loader-text').textContent = 'Error al cargar los modelos. ¿Estás usando un servidor local? ' + err;
});

/** Líneas amarillas discontinuas de la calle. */
function addRoadMarks() {
  const mat = new THREE.MeshBasicMaterial({ color: 0xd9c24a });
  const geo = new THREE.PlaneGeometry(0.8, 6);
  for (let z = -200; z <= 200; z += 14) {
    const m = new THREE.Mesh(geo, mat);
    m.rotation.x = -Math.PI / 2;
    m.position.set(0, 0.04, z);
    scene.add(m);
  }
}

function showStats() {
  let tris = 0, meshes = 0;
  world.traverse((o) => {
    if (o.isMesh) { meshes++; tris += (o.geometry.index ? o.geometry.index.count : o.geometry.attributes.position.count) / 3; }
  });
  document.getElementById('stats').textContent = `${meshes} mallas · ${Math.round(tris).toLocaleString('es')} triángulos`;
}

// ---------------------------------------------------------------- humo
const smokeCanvas = document.createElement('canvas');
smokeCanvas.width = smokeCanvas.height = 128;
const sctx = smokeCanvas.getContext('2d');
const grad = sctx.createRadialGradient(64, 64, 4, 64, 64, 62);
grad.addColorStop(0, 'rgba(255,255,255,0.9)');
grad.addColorStop(0.5, 'rgba(255,255,255,0.35)');
grad.addColorStop(1, 'rgba(255,255,255,0)');
sctx.fillStyle = grad;
sctx.fillRect(0, 0, 128, 128);
const smokeTex = new THREE.CanvasTexture(smokeCanvas);
const smokeGroup = new THREE.Group();
scene.add(smokeGroup);
PUFFS.forEach(([x, y, z, r], i) => {
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: smokeTex, color: 0xc4c6ca, transparent: true, depthWrite: false, opacity: 0.4 }));
  s.userData = { x, y, z, r, phase: (i * 0.173) % 1, speed: 0.04 + (i % 5) * 0.01 };
  smokeGroup.add(s);
});
/** Cada nube sube, crece y se desvanece en bucle. */
function updateSmoke(t) {
  for (const s of smokeGroup.children) {
    const d = s.userData, f = (t * d.speed + d.phase) % 1;
    s.position.set(d.x + Math.sin(t * 0.3 + d.phase * 6) * 0.8, d.y + f * d.r * 1.8, d.z);
    s.scale.setScalar(d.r * (2.6 + f * 1.6));
    s.material.opacity = 0.42 * Math.sin(Math.PI * f);
  }
}

// ---------------------------------------------------------------- interfaz
const $ = (id) => document.getElementById(id);
let flyTo = null;   // animación suave hacia la vista de referencia

$('btn-ref').onclick = () => {
  flyTo = { t: 0, fromPos: camera.position.clone(), fromTarget: controls.target.clone() };
  $('chk-rotate').checked = false;
  controls.autoRotate = false;
};
$('chk-rotate').onchange = (e) => { controls.autoRotate = e.target.checked; };
$('chk-smoke').onchange = (e) => { smokeGroup.visible = e.target.checked; };
$('chk-eyes').onchange = (e) => { eyeMat.color.copy(e.target.checked ? EYE_ON : EYE_OFF); bloom.enabled = e.target.checked; };
$('chk-wire').onchange = (e) => {
  world.traverse((o) => {
    if (!o.isMesh) return;
    (Array.isArray(o.material) ? o.material : [o.material]).forEach((m) => { m.wireframe = e.target.checked; });
  });
};

// ---------------------------------------------------------------- selección (raycasting)
const raycaster = new THREE.Raycaster();
const pointer = new THREE.Vector2();
let downAt = null, helper = null;
renderer.domElement.addEventListener('pointerdown', (e) => { downAt = [e.clientX, e.clientY]; });
renderer.domElement.addEventListener('pointerup', (e) => {
  if (!downAt || Math.hypot(e.clientX - downAt[0], e.clientY - downAt[1]) > 4) return;   // fue un arrastre, no un clic
  pointer.set((e.clientX / innerWidth) * 2 - 1, -(e.clientY / innerHeight) * 2 + 1);
  raycaster.setFromCamera(pointer, camera);
  const hit = raycaster.intersectObjects(world.children, true).find((h) => h.object.isMesh);
  if (helper) { scene.remove(helper); helper = null; }
  if (!hit) { $('info').textContent = 'Haz clic en una pieza para ver su información.'; return; }
  const o = hit.object;
  const tris = Math.round((o.geometry.index ? o.geometry.index.count : o.geometry.attributes.position.count) / 3);
  $('info').innerHTML = `<b>${o.name || 'Pieza sin nombre'}</b><br>Triángulos: ${tris.toLocaleString('es')}<br>Material: ${[].concat(o.material).map((m) => m.name).join(', ')}`;
  helper = new THREE.BoxHelper(o, 0xffe066);
  scene.add(helper);
});

// ---------------------------------------------------------------- tamaño y bucle
function resize() {
  const a = innerWidth / innerHeight;
  // Mantiene el encuadre horizontal de la referencia (4:5) en pantallas más estrechas
  camera.fov = a >= REF.aspect ? REF.fov : 2 * Math.atan(Math.tan(REF.fov * Math.PI / 360) * REF.aspect / a) * 180 / Math.PI;
  camera.aspect = a;
  camera.updateProjectionMatrix();
  renderer.setSize(innerWidth, innerHeight);
  composer.setSize(innerWidth, innerHeight);
}
addEventListener('resize', resize);
resize();

const clock = new THREE.Clock();
renderer.setAnimationLoop(() => {
  const t = clock.getElapsedTime();
  if (flyTo) {
    flyTo.t = Math.min(flyTo.t + 0.02, 1);
    const k = 1 - Math.pow(1 - flyTo.t, 3);
    camera.position.lerpVectors(flyTo.fromPos, REF.pos, k);
    controls.target.lerpVectors(flyTo.fromTarget, REF.target, k);
    if (flyTo.t >= 1) flyTo = null;
  }
  updateSmoke(t);
  if (helper) helper.update();
  controls.update();
  composer.render();
});
