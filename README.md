# Proyecto Final — Mazinger Z urbano

**Curso:** Sistemas Gráficos · II Semestre 2026
**Profesor:** Ezequiel Aguilar González
**Equipo:** Manuel Becker · David Rodríguez
**Entrega:** 9 de diciembre de 2026 · Microsoft Teams
**Estado:** Blender, GLB y web Three.js listos · pendiente el video demostración (máx. 3 min).

> Este README es la versión actualizada (08-dic-2026). Refleja la estructura real del repositorio tras la limpieza de carpetas. Los entregables nuevos (web y GLB) están en la carpeta [`nuevo/`](nuevo/).

---

## Qué es

Escena 3D estática de **Mazinger Z a escala gigante en una avenida urbana**, modelada en Blender y publicada en una aplicación web con **Three.js** y **OrbitControls**. Incluye humo animado, ojos emisivos con efecto de brillo, edificios con fachada procedural y una cámara de referencia fija que reproduce la imagen de inspiración.

Alcance aprobado: robot estático + edificios + calle + humo. **Sin rig, caminata, combate ni físicas complejas.** (La escena sí tiene pose: piernas abiertas, rodillas y codos flexionados.)

## Estado actual

| Entregable | Estado |
|---|---|
| Estructura de carpetas y repositorio | ✅ |
| Modelo de Mazinger (cabeza, torso, brazos, antebrazos, muslos, pantorrillas) | ✅ |
| Pose: piernas abiertas, rodillas y codos flexionados, pies planos | ✅ |
| Materiales (11 de Mazinger + 5 de entorno) | ✅ |
| Entorno urbano: 10 edificios + calle + aceras + suelo | ✅ |
| Humo simple (21 nubes en Blender; sprites animados en la web) | ✅ |
| Ojos brillantes (material emisivo + bloom) | ✅ |
| GLB finales: `mazinger.glb` y `entorno_urbano.glb` | ✅ |
| Web Three.js con OrbitControls y raycasting | ✅ (probar en el equipo de entrega) |
| Documento final (.md) | ✅ |
| Textura PBR con UV (mapa de rugosidad `T_MZ_Metal_Rugosidad.png`, 10 de 11 materiales de Mazinger) | ✅ |
| Iluminación atmosférica (cielo físico + sol + contraluz cálido + relleno frío) | ✅ |
| Capturas sólida, wireframe y materiales de la escena final | ✅ `docs/03_Capturas/Final_*.png` (falta una captura de la web) |
| Video demostración (máx. 3 min) | ⏳ se trabaja al final |

## Arranque rápido

### Blender

Abrir con **Blender 5.2 LTS**:

- `blender/blockout/MazingerEscena_Blockout2.blend` — **escena final** (Mazinger + edificios + calle + humo + cámara).
- `blender/Partes Unidas/MazingerFinalV2.blend` — Mazinger completo, sin entorno.
- `blender/materiales.blend` — paleta de materiales.

### Web

```powershell
cd nuevo\web
python -m http.server 8000
```

Abrir <http://localhost:8000/>. También sirve `nuevo\web\iniciar_servidor.bat` (doble clic).

> No abrir `index.html` con doble clic: los módulos ES y los GLB necesitan un servidor HTTP. Three.js está vendorizado en `web/lib/three/`, así que no hace falta internet.

## Estructura real del repositorio

```text
.
├─ blender/
│  ├─ Assets para Entorno/        # "Residential Buildings Set" (assets de terceros) + variantes
│  ├─ Partes Unidas/              # MazingerFinal.blend, MazingerFinalV2.blend
│  ├─ blockout/                   # MazingerEscena_Blockout.blend / Blockout2.blend (escena final)
│  ├─ central/                    # solo README (el torso y la cabeza viven en extremidades/)
│  ├─ extremidades/               # Torso.blend, Cabeza Mazinger WIP.blend, MZ_Forearm_L_R.blend, MZ_Piernas_L_R.blend
│  ├─ referencias/                # imágenes de referencia y avances
│  ├─ texturas/                   # T_MZ_Metal_Rugosidad.png (mapa de rugosidad 512×512)
│  └─ materiales.blend            # paleta inicial MAT_MZ_* (referencia de colores)
├─ docs/
│  ├─ 00_Blueprint/               # concepto, enunciado, instrucciones
│  ├─ 01_Informes/                # informe de Fase 2 (histórico) y documento final
│  ├─ 02_Referencias/
│  ├─ 03_Capturas/                # capturas de Blender (Final_*.png = escena final)
│  ├─ 04_Entrega/                 # checklist del ZIP
│  ├─ CREDITOS_LICENCIAS.md · FLUJO_COLABORATIVO.md · NOMENCLATURA.md
│  └─ CHECKLIST_ENUNCIADO.md · CONTEXTO_PRESENTACION.md
├─ nuevo/                         # entregables nuevos (versión final)
│  ├─ web/                        # aplicación Three.js (index.html, css/, js/, lib/three/, assets/models/)
│  └─ exports/models/             # mazinger.glb · entorno_urbano.glb
├─ .gitattributes · .gitignore
├─ CHANGELOG.md
└─ README.md
```

> Ya no existen `exports/`, `web/`, `tools/`, `deliverables/`, `escena_maestra.blend` ni `mz_blockout_completo.blend` en la raíz: se eliminaron o se reemplazaron por lo anterior.

## Convenciones

- **Unidades:** 1 unidad = 1 metro. En la escena Mazinger mide **≈ 85 m** (el modelo base se escaló ×9.05 con el empty `Mazinger_Master`).
- **Ejes (Blender):** +Z arriba, el personaje mira hacia −Y, +X = izquierda del personaje. En Three.js: `(x, y, z) = (x, z, −y)`.
- **Nombres:** las piezas del modelo final usan nombres en español (`Pecho`, `Brazo_Izq`, `Antebrazo_Der`, `Muslo_Izq`, `Pantorrilla_Der`…). Ver [`docs/NOMENCLATURA.md`](docs/NOMENCLATURA.md).
- **Jerarquía:** `Mazinger_Master` (escala) → `Mazinger_Torso_Cabeza_ROOT` y piezas sueltas; el antebrazo es hijo del brazo y la pantorrilla del muslo.

## Interacciones de la web

| Interacción | Cómo |
|---|---|
| Orbitar / zoom / desplazar | Arrastrar · rueda · clic derecho (OrbitControls con amortiguación y límites) |
| Vista de referencia | Botón: la cámara vuelve con animación a la vista fija de la imagen de inspiración |
| Auto-rotar | Casilla |
| Wireframe | Casilla |
| Humo | Casilla (sprites animados) |
| Ojos brillantes | Casilla (emisivo + bloom) |
| Seleccionar pieza | Clic: caja resaltada, nombre, triángulos y material |

## Créditos

- **Mazinger Z** — Go Nagai / Dynamic Planning. Trabajo académico sin fines comerciales.
- **Blender** — Blender Foundation (GPL) · **Three.js r160** — three.js authors (MIT).
- Edificios: *Residential Buildings Set* (assets de terceros; ver [`docs/CREDITOS_LICENCIAS.md`](docs/CREDITOS_LICENCIAS.md)).
