# Changelog

Formato basado en [Keep a Changelog](https://keepachangelog.com/es-ES/1.1.0/).
Versionado: `v0.x.y` durante producción; tags `fase2-*` para entregas.

## [v0.1.0] — 2026-11-29

### Añadido

- Estructura del repositorio: `blender/`, `exports/`, `web/`, `docs/`, `tools/`, `deliverables/`.
- Blockout completo de Mazinger Z en `blender/blockout/mz_blockout_completo.blend`.
  - Cabeza, cuernos, rostro, rejilla, ojos emisivos.
  - Torso, placas rojas del pecho, abdomen segmentado, cintura, pelvis y crotch.
  - Extremidades placeholder con nombres definitivos para David.
  - Suelo, cámara 3/4, cámara frontal, luces y referencia humana de 1.80 m.
- `blender/central/mz_central.blend` con las partes de Manuel (P2-05).
- `blender/materiales.blend` con la paleta `MAT_MZ_*` y tablero de muestras.
- `blender/escena_maestra.blend` con Link del blockout y edificios placeholder.
- Exportación `exports/models/mazinger.glb` (67 mallas, 7 584 triángulos).
- Visor Three.js 0.187 con OrbitControls, auto-rotación, wireframe, reset y ficha técnica.
  - Three.js vendorizado en `web/lib/three/` (incluye `three.core.js`): el visor funciona sin CDN ni internet.
- Script reproducible `tools/blender/build_blockout.py`.
- Script de auditoría `tools/blender/verify_blend.py` (rutas relativas, conteos y nombres).
- Capturas: 3/4, frontal, wireframe, materiales, escena maestra y visor web.
- Documentación: blueprint, informe de Fase 2, nomenclatura, flujo colaborativo y checklists.

### Notas

- El blockout usa Bevel no destructivo; el GLB se exporta con modificadores aplicados.
- El modelo está pensado como referencia de proporciones, no como entrega final.
- Las extremidades se reemplazarán por el archivo de David y se enlazarán en la escena maestra.
