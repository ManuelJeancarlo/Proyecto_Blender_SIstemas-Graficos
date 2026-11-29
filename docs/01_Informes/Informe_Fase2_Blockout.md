# Informe de progreso — Fase 2 (borrador)

**Proyecto:** Mazinger Z urbano
**Equipo:** Manuel Becker · David Rodríguez
**Curso:** Sistemas Gráficos — II Semestre 2026
**Fecha:** 29 de noviembre de 2026
**Versión:** blockout v001

> Borrador de 1–2 páginas para revisar y convertir a PDF antes de la entrega.

## 1. Trabajo realizado

Se definió el alcance definitivo del proyecto: una escena estática y low poly de Mazinger Z a escala gigante en un entorno urbano, con humo simple obligatorio y fuego opcional. Se estableció la estructura del repositorio, la nomenclatura de archivos, objetos, materiales y texturas, y el flujo colaborativo entre los dos integrantes.

Se construyó el **blockout completo de proporciones** en Blender 5.2 con unidades métricas (1 unidad = 1 m). El personaje mide 30 m hasta el casco y aproximadamente 31 m con los cuernos. El blockout incluye:

- Cabeza: casco, rostro, mandíbula, rejilla de boca, ojos emisivos, cuernos, cresta y orejas.
- Torso: pecho, placas rojas en V, collar y abdomen segmentado en tres bloques.
- Cintura y pelvis: cinturón rojo, pelvis negra y pieza roja frontal.
- Extremidades: hombros, brazos, antebrazos, manos, caderas, muslos, rodillas, espinillas y pies como **placeholders** para que David los desarrolle.
- Materiales base: `MAT_MZ_Red`, `MAT_MZ_Black`, `MAT_MZ_White`, `MAT_MZ_Blue`, `MAT_MZ_Gray`, `MAT_MZ_Yellow` y `MAT_MZ_Eye`.
- Cámaras y luces de estudio para las capturas de avance.

El blockout se exportó a `exports/models/mazinger.glb` y se implementó un primer visor web en Three.js 0.187 con OrbitControls, auto-rotación, modo wireframe y reinicio de vista.

## 2. Decisiones técnicas

- **Blockout por volúmenes primitivos** (cajas, cilindros, esferas y prismas) con modificador Bevel no destructivo. Esto permite ajustar proporciones rápido sin comprometer la topología final.
- **Nombres estables** desde el primer día (`MZ_Head_Helmet`, `MZ_Forearm_L`, `MZ_Torso_ChestPlate_R`, etc.) para que el Link y la exportación no dependan de renombres posteriores.
- **Archivos separados por responsable** y escena maestra con Link, siguiendo la guía del curso.
- **GLB con Y arriba y frente hacia +Z**, de modo que el visor web no necesita rotaciones manuales.
- **Three.js vendorizado** en `web/lib/three/` para que el prototipo no dependa de una ruta personal ni de un CDN en la entrega final.

## 3. Capturas

| Captura | Archivo |
|---|---|
| Vista 3/4 sólida | `docs/03_Capturas/blockout_3q.png` |
| Vista frontal ortográfica | `docs/03_Capturas/blockout_front.png` |
| Wireframe | `docs/03_Capturas/blockout_wireframe.png` |
| Paleta de materiales | `docs/03_Capturas/materiales_palette.png` |
| Escena maestra con edificios | `docs/03_Capturas/escena_maestra_blockout.png` |
| Visor Three.js | `docs/03_Capturas/web_viewer.png` |

## 4. Desafíos y soluciones

| Desafío | Solución |
|---|---|
| Mantener proporciones coherentes entre las partes de Manuel y David | Blockout completo como referencia única, con alturas y anchos documentados en el script. |
| Evitar editar el mismo `.blend` | Archivos separados y escena maestra con Link. |
| Que el modelo se vea “Mazinger” con pocos polígonos | Silueta, V roja del pecho, cuernos, rejilla de boca y paleta de cuatro colores. |
| Exportar sin depender de rutas absolutas | Exportación desde Blender con selección, rutas relativas y visor con `./assets/models/mazinger.glb`. |
| Peso y rendimiento | 67 mallas y 7 584 triángulos en el GLB (2 904 triángulos base antes de aplicar los biseles); sin subdivisiones ni texturas pesadas todavía. |

## 5. Próximos pasos

1. David: modelar extremidades y entorno urbano a partir del blockout.
2. Manuel: refinar cabeza, pecho, abdomen y cintura; agregar detalles y biseles finales.
3. Integrar en `escena_maestra.blend` mediante Link.
4. Aplicar materiales PBR y texturas 1024.
5. Agregar humo simple y, si el tiempo alcanza, fuego.
6. Exportar `mazinger.glb` y `entorno_urbano.glb` definitivos.
7. Completar el visor Three.js con raycasting y toggle de humo.
8. Grabar el video de evidencia y preparar el ZIP único.
