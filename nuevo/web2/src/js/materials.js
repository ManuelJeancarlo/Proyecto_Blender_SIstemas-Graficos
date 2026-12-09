import * as THREE from 'three';

/**
 * Crea el shader procedural para las fachadas de los edificios
 * conservando el acabado de ventanas y reflejos diseñado en la escena.
 */
export function createFacadeMaterial() {
  const mat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    roughness: 0.75,
    metalness: 0.0
  });

  mat.onBeforeCompile = (shader) => {
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vObj; varying vec3 vN;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvObj = position; vN = normal;');

    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vObj; varying vec3 vN; float gWin;')
      .replace(
        '#include <color_fragment>',
        `#include <color_fragment>
        float hf = fract((vObj.x - vObj.z) * 0.25);
        float vf = fract(vObj.y / 3.2);
        gWin = step(0.2, hf) * (1.0 - step(0.8, hf)) * step(0.25, vf) * (1.0 - step(0.75, vf)) * step(abs(vN.y), 0.5);
        diffuseColor.rgb = mix(vec3(0.52, 0.50, 0.47), vec3(0.03, 0.07, 0.16), gWin);`
      )
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor = 0.75 - 0.6 * gWin;')
      .replace('#include <metalnessmap_fragment>', '#include <metalnessmap_fragment>\nmetalnessFactor = 0.35 * gWin;');
  };

  return mat;
}

/**
 * Crea los materiales emisivos especiales (ojos y fuego de pecho)
 * optimizados para interactuar con UnrealBloomPass.
 */
export function createSpecialMaterials() {
  const facadeMat = createFacadeMaterial();

  const eyeMat = new THREE.MeshBasicMaterial({
    color: new THREE.Color(1.0, 0.82, 0.3).multiplyScalar(2.6)
  });

  const breastFireMat = new THREE.MeshStandardMaterial({
    color: 0xdc2626,
    emissive: new THREE.Color(1.0, 0.25, 0.05),
    emissiveIntensity: 0.4,
    roughness: 0.35,
    metalness: 0.2
  });

  return { facadeMat, eyeMat, breastFireMat };
}