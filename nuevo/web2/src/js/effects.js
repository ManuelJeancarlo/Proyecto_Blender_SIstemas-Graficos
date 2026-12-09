import * as THREE from 'three';

const PUFFS = [
  [14, 2, -2, 5], [18, 5, -6, 6], [10, 8, -8, 5.5], [16, 10, 0, 4.5], [20, 3, 4, 4],
  [-14, 2, -2, 5], [-18, 5.5, -6, 6], [-10, 8, -8, 5], [-16, 10, 0, 4.5], [-20, 3, 4, 4],
  [-6, 2.5, 22, 5], [8, 3, 28, 6], [0, 4, 40, 7], [-12, 2, 34, 5], [14, 2, 18, 4.5],
  [14, 14, -6, 4], [15, 20, -7, 3.5], [16, 26, -8, 3],
  [-14, 14, -6, 4], [-15, 20, -7, 3.5], [-16, 26, -8, 3]
];

/**
 * Crea el sistema de partículas de humo atmosférico en la ciudad
 * y las marcas viales de la avenida.
 */
export function createEnvironmentEffects(scene) {
  // Líneas amarillas de la calle
  const lineMat = new THREE.MeshBasicMaterial({ color: 0xd9c24a });
  const lineGeo = new THREE.PlaneGeometry(0.8, 6);
  const roadGroup = new THREE.Group();
  roadGroup.name = 'Marcas_Viales';

  for (let z = -200; z <= 200; z += 14) {
    const line = new THREE.Mesh(lineGeo, lineMat);
    line.rotation.x = -Math.PI / 2;
    line.position.set(0, 0.04, z);
    roadGroup.add(line);
  }
  scene.add(roadGroup);

  // Textura procedural radial para humo suave
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 128;
  const ctx = canvas.getContext('2d');
  const grad = ctx.createRadialGradient(64, 64, 4, 64, 64, 62);
  grad.addColorStop(0, 'rgba(255,255,255,0.9)');
  grad.addColorStop(0.5, 'rgba(255,255,255,0.35)');
  grad.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 128, 128);

  const smokeTex = new THREE.CanvasTexture(canvas);
  const smokeGroup = new THREE.Group();
  smokeGroup.name = 'Sistema_Humo';

  const sprites = PUFFS.map(([x, y, z, r], i) => {
    const sprite = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: smokeTex,
        color: 0xc4c6ca,
        transparent: true,
        depthWrite: false,
        opacity: 0.4
      })
    );
    sprite.userData = {
      x,
      y,
      z,
      r,
      ph: (i * 0.173) % 1,
      sp: 0.04 + (i % 5) * 0.01
    };
    sprite.position.set(x, y, z);
    sprite.scale.setScalar(r * 3.2);
    smokeGroup.add(sprite);
    return sprite;
  });

  scene.add(smokeGroup);

  return {
    smokeGroup,
    update(elapsedTime) {
      if (!smokeGroup.visible) return;
      for (const s of sprites) {
        const d = s.userData;
        const f = (elapsedTime * d.sp + d.ph) % 1;
        s.position.set(
          d.x + Math.sin(elapsedTime * 0.3 + d.ph * 6) * 0.8,
          d.y + f * d.r * 1.8,
          d.z
        );
        s.scale.setScalar(d.r * (2.6 + f * 1.6));
        s.material.opacity = 0.42 * Math.sin(Math.PI * f);
      }
    }
  };
}
