# Checklist contra el enunciado (documento maestro)

Revisión del estado del proyecto frente a `Enunciado_ProyectoFinal.pdf` (8-dic-2026).

## Entrega final — Fase 3

| Requisito del enunciado | Estado | Dónde / observación |
|---|---|---|
| Carpeta con todos los `.blend` finales | ✅ | `blender/` (escena final: `blockout/MazingerEscena_Blockout2.blend`) |
| Carpeta con activos exportados (`.glb`, texturas optimizadas) | ✅ GLB · ⚠️ texturas | `nuevo/exports/models/`. No hay texturas de imagen: materiales por color/procedurales |
| Código fuente Three.js (HTML, CSS, JS) | ✅ | `nuevo/web/` |
| App funcional y desplegable en servidor local | ✅ (por probar en otro equipo) | `python -m http.server 8000` o `iniciar_servidor.bat` |
| Video demostración (máx. 3 min) | ⏳ | Se trabaja al final, a confirmación del equipo |
| Documento final (máx. 5 páginas) | ✅ | `nuevo/docs/01_Informes/Documento_Final.md` (convertir a PDF si se exige) |

## Contenido del documento final

| Sección pedida | Estado |
|---|---|
| Introducción | ✅ |
| Diseño y desarrollo en Blender | ✅ |
| Optimización y exportación (justificación del formato) | ✅ GLB |
| Desarrollo en Three.js (estructura, carga, luces, cámaras, interacción, rendimiento) | ✅ |
| Conclusiones y aprendizajes | ✅ |
| Bibliografía | ✅ |

## Requisitos técnicos

| Requisito | Estado |
|---|---|
| OrbitControls | ✅ |
| Interactividad básica y avanzada (selección, controles) | ✅ raycasting, casillas, vista animada |
| Escena iluminada en Blender | ✅ básica (luz solar) |
| Optimización de polígonos, nombres, modificadores aplicados | ✅ |
| Texturas UV / PBR | ⚠️ no hay mapas de imagen |
| Animación / rig | — fuera del alcance aprobado |
| Control de versiones (Git/GitHub) | ✅ |

## Fases anteriores

| Fase | Estado |
|---|---|
| 0 — Blueprint, referencias, bocetos | ✅ `docs/00_Blueprint/`, `docs/02_Referencias/` (bocetos a mano: confirmar si existen) |
| 1 — `.blend` ≥ 70 %, informe, texturas ≥ 50 % | ✅ modelos · ⚠️ UV/imagen |
| 2 — GLB, prototipo Three.js, informe | ✅ (`Informe_Fase2_Blockout.md` histórico) |

## Rúbrica: puntos a reforzar

1. **Texturas PBR / UV** (Fase 2 «Excelente»): añadir al menos un mapa de imagen (por ejemplo base color y roughness del cuerpo) o justificar el enfoque procedural en el video.
2. **Capturas sólida y wireframe actualizadas** de la escena final y del visor web (`docs/03_Capturas/`).
3. **Iluminación atmosférica** en Blender: más allá de la luz solar (HDRI, luz de relleno, bruma).
4. **Probar el ZIP descomprimido** en otra computadora.
5. **Confirmar autor y licencia** del *Residential Buildings Set* y de las imágenes de referencia.
6. **Video:** mostrar Blender y la web, navegar todas las interacciones y explicar decisiones de diseño y técnicas.
