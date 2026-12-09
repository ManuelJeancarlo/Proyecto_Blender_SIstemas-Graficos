# Checklist contra el enunciado (documento maestro)

Revisión del estado del proyecto frente a `docs/00_Blueprint/Enunciado_ProyectoFinal.pdf` (8-dic-2026, tras actualizar texturas, luces y capturas).

## Entrega final — Fase 3

| Requisito del enunciado | Estado | Dónde / observación |
|---|---|---|
| Carpeta con todos los `.blend` finales | ✅ | `blender/` (escena final: `blockout/MazingerEscena_Blockout2.blend`) |
| Carpeta con activos exportados (`.glb`, texturas optimizadas) | ✅ | `nuevo/exports/models/` (copias en `nuevo/web/assets/models/`); textura en `blender/texturas/` y embebida en `mazinger.glb` |
| Código fuente Three.js (HTML, CSS, JS) | ✅ | `nuevo/web/` (`index.html`, `css/`, `js/main.js`, `lib/three/`, `assets/models/`) |
| App funcional y desplegable en servidor local | ✅ por probar en otro equipo | `python -m http.server 8000` o `iniciar_servidor.bat` |
| Video demostración (máx. 3 min) | ⏳ | Se trabaja al final, cuando el equipo lo confirme |
| Documento final (máx. 5 páginas) | ✅ | `docs/01_Informes/Documento_Final.md` (convertir a PDF si se exige) |

## Documento final: secciones pedidas

Introducción ✅ · Diseño y desarrollo en Blender ✅ · Optimización y exportación (justificación del formato) ✅ · Desarrollo en Three.js ✅ · Conclusiones ✅ · Bibliografía ✅.

## Requisitos técnicos

| Requisito | Estado |
|---|---|
| OrbitControls | ✅ |
| Interactividad básica y avanzada | ✅ raycasting, casillas, vista de referencia animada |
| Escena iluminada en Blender | ✅ cielo físico + sol + contraluz + relleno |
| Optimización: polígonos, nombres, modificadores aplicados | ✅ (≈ 12 k triángulos el personaje, ≈ 94 k el entorno) |
| Texturas UV / PBR | ✅ sencillo: UV por proyección en caja + mapa de rugosidad en 10 de 11 materiales de Mazinger |
| Animación / rig | — fuera del alcance aprobado |
| Control de versiones (Git/GitHub) | ✅ |

## Fases anteriores

| Fase | Estado |
|---|---|
| 0 — Blueprint, referencias, bocetos | ✅ `docs/00_Blueprint/`, `docs/02_Referencias/`; bocetos a mano: confirmar si existen |
| 1 — `.blend` ≥ 70 %, informe, texturas ≥ 50 % | ✅ |
| 2 — GLB, prototipo Three.js, informe | ✅ (`Informe_Fase2_Blockout.md` es histórico, a escala 30 m) |

## Rúbrica: autoevaluación y qué falta

Estimación del equipo, no una nota.

| Criterio | Nivel estimado | Lo que más falta |
|---|---|---|
| Fase 0 — Blueprint | Notable–Excelente | Confirmar bocetos a mano |
| Fase 1 — Modelado | Notable | UV por caja (puede estirar en curvas); topología no auditada |
| Fase 2 — Acabado y prototipo | Notable | PBR parcial: solo rugosidad (sin color ni normales) |
| Calidad de modelado y assets | Notable | Detalle básico; edificios de terceros con material propio; sin mapas de normales |
| Calidad de escena y animación | Satisfactorio–Notable | No hay animación de personaje (el humo sí se anima en la web); iluminación mejorada pero sencilla |
| Implementación en Three.js | Notable | Probar en otro equipo; `main.js` está en un solo módulo (se puede dividir) |
| Interactividad en Three.js | Notable–Excelente | — |
| Documentación y presentación | Satisfactorio (a la espera del video) | **Video**, captura de la web y capturas dentro del documento |

### Orden de prioridad (aparte del blueprint)

1. **Documentación y presentación:** el video (máx. 3 min) y una captura de la web funcionando.
2. **Escena y animación:** si hay tiempo, una animación simple (por ejemplo, rotación suave del humo o del contraluz) o justificar que la escena es estática por alcance.
3. **Modelado y PBR:** añadir un mapa de color o de normales a una pieza.
4. **Three.js:** prueba del ZIP descomprimido en otra computadora.

## Pendientes finales

- [ ] Video demostración.
- [ ] Captura de la web (vista de referencia y wireframe).
- [ ] Probar el ZIP en otra computadora.
- [ ] Confirmar autor y licencia del *Residential Buildings Set* y de las referencias.
