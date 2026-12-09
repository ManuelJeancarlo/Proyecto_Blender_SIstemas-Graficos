# Contexto del proyecto para generar la presentación

> Pásale este archivo a la herramienta o persona que arme la presentación. Incluye resumen, cifras, estructura de carpetas, qué mostrar y propuesta de diapositivas.

## Datos clave

- **Título:** Mazinger Z urbano — el gigante y la ciudad.
- **Curso:** Sistemas Gráficos · II-2026 · Prof. Ezequiel Aguilar González.
- **Equipo:** Manuel Becker · David Rodríguez. **Entrega:** 9-dic-2026 (Teams).
- **Herramientas:** Blender 5.2 LTS · Three.js r160 · glTF/GLB · Git/GitHub · Trello.
- **Idea:** Mazinger Z gigante (≈ 85 m) de pie en una avenida entre edificios (hasta 105 m), con humo y ojos brillantes, publicado en una web interactiva.
- **Alcance:** escena estática con pose; sin rig, caminata ni físicas.

## Cifras

| Dato | Valor |
|---|---|
| Mazinger | 22 mallas · 11 942 triángulos · 11 materiales · UV + mapa de rugosidad · GLB 0.92 MB |
| Entorno | 14 mallas · 93 888 triángulos · 5 materiales · GLB 5.79 MB |
| Edificios | 10 (18–105 m) · calle 50 m · aceras y suelo |
| Humo | 21 nubes (Blender) · sprites animados (web) |
| Pose | piernas abiertas 12°, muslos 10°, antebrazos 40° y 55° |
| Proporciones | pecho +25 %, brazos −15 %, antebrazos +20 %, suelas aplanadas (22° → 0°) |

## Estructura actual del repositorio

```text
blender/        Assets para Entorno · Partes Unidas · blockout (escena final) · central · extremidades · referencias · materiales.blend
docs/           00_Blueprint · 01_Informes · 02_Referencias · 03_Capturas · 04_Entrega · CREDITOS · FLUJO · NOMENCLATURA
nuevo/          web/ (Three.js, versión final) · exports/models/ (GLB)
blender/texturas/  T_MZ_Metal_Rugosidad.png
CHANGELOG.md · README.md
```

## Qué mostrar (material disponible)

- Referencias: `docs/02_Referencias/` y `blender/referencias/`.
- Avance de extremidades y cabeza: `blender/referencias/Avance Extremidades 1–5`, `CABEZAWIP.PNG`.
- Capturas de Blender: `docs/03_Capturas/` (de noviembre a diciembre) y las finales `Final_*.png` (escena y frente de Mazinger en sólido, wireframe y materiales).
- Web: ejecutar `nuevo/web` y capturar la vista de referencia, el wireframe y la selección de una pieza.

## Propuesta de diapositivas (≈ 12)

1. **Portada:** título, curso, equipo, fecha.
2. **Idea y narrativa:** el gigante y la ciudad; imagen de referencia.
3. **Alcance y herramientas:** qué incluye y qué no (sin rig ni físicas).
4. **Moodboard y referencias.**
5. **Modelado por partes:** torso, cabeza, brazos, piernas; trabajo en archivos separados y unión.
6. **De pieza rígida a articulada:** codos y rodillas, jerarquía y orígenes.
7. **Proporciones y pose:** antes/después y medidas contra la referencia.
8. **Materiales y texturas:** paleta, UV y mapa de rugosidad, ojos emisivos y fachada procedural.
9. **Entorno y composición:** edificios, calle, humo y cámara.
10. **Optimización y exportación:** GLB, cifras, qué no viaja a glTF y cómo se resuelve.
11. **Three.js:** estructura, luces, cámara fija, OrbitControls, bloom, humo, raycasting (demostración).
12. **Desafíos y aprendizajes · cierre:** limitaciones, mejoras futuras y créditos.

## Mensajes clave

- Se pasó de piezas sueltas de dos autores a un personaje posable con jerarquía.
- Las decisiones se tomaron midiendo contra la referencia.
- Lo que Blender no exporta (procedural, emisivo) se recreó en Three.js por nombre.
- La web es portátil: Three.js incluido, rutas relativas y servidor local.

## Pendiente

- Video demostración (máx. 3 min): se trabaja al final.
- Captura de la web en funcionamiento y prueba en otro equipo (ver `CHECKLIST_ENUNCIADO.md`).
