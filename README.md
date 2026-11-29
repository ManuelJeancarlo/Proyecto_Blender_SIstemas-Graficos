# Proyecto Final — Mazinger Z urbano

**Curso:** Sistemas Gráficos · II Semestre 2026
**Profesor:** Ezequiel Aguilar González
**Equipo:** Manuel Becker · David Rodríguez
**Entrega:** 9 de diciembre de 2026 · Microsoft Teams
**Estado:** blockout de proporciones completado (v001).

---

## Qué es

Una escena 3D estática y **low poly** de Mazinger Z a escala gigante en un entorno urbano, con humo simple obligatorio y fuego opcional. El modelo se exporta a GLB y se presenta en una aplicación web con **Three.js** y **OrbitControls**.

Alcance aprobado: robot estático + edificio + suelo urbano sencillo + humo. **Sin rig, caminata, combate ni físicas complejas.**

## Estado actual

| Entregable | Estado |
|---|---|
| Estructura de carpetas, repo y versiones (P2-02) | ✅ |
| Blockout completo de proporciones (P2-04) | ✅ |
| Cabeza, torso, pecho, abdomen y cintura (P2-05) | 🟡 blockout listo; falta detalle |
| Extremidades (David) | ⏳ |
| Entorno urbano (David) | ⏳ |
| Materiales PBR y texturas | ⏳ |
| Humo / fuego | ⏳ |
| GLB finales + web + informe + video | ⏳ |

## Arranque rápido

### Blender

Abrir con **Blender 5.2 LTS**:

- `blender/blockout/mz_blockout_completo.blend` — referencia de proporciones de todo el cuerpo.
- `blender/central/mz_central.blend` — partes de Manuel (P2-05).
- `blender/escena_maestra.blend` — integración por Link + entorno placeholder.
- `blender/materiales.blend` — paleta `MAT_MZ_*`.

### Regenerar el blockout

```powershell
& "C:\Program Files\Blender Foundation\Blender 5.2\blender.exe" `
  --background --factory-startup `
  --python tools/blender/build_blockout.py
```

Genera los `.blend`, el GLB y las capturas de `docs/03_Capturas/`.

### Web

```powershell
python -m http.server 8000
```

Abrir <http://localhost:8000/web/>.

> No abrir `index.html` con doble clic: los módulos ES y el GLB necesitan un servidor HTTP.

## Estructura

```text
.
├─ blender/
│  ├─ blockout/mz_blockout_completo.blend   # referencia de proporciones
│  ├─ central/mz_central.blend              # Manuel: cabeza, torso, abdomen, cintura
│  ├─ extremidades/                         # David: brazos y piernas
│  ├─ entorno/                              # David: entorno urbano
│  ├─ materiales.blend                      # paleta MAT_MZ_*
│  └─ escena_maestra.blend                  # integración por Link
├─ exports/
│  └─ models/mazinger.glb                   # blockout v001
├─ web/
│  ├─ index.html
│  ├─ css/style.css
│  ├─ js/main.js
│  ├─ lib/three/                            # Three.js 0.187 vendorizado
│  └─ assets/models/mazinger.glb
├─ docs/
│  ├─ 00_Blueprint/                         # concepto y alcance
│  ├─ 01_Informes/                          # informe de Fase 2
│  ├─ 02_Referencias/                       # moodboard y créditos
│  ├─ 03_Capturas/                          # renders y capturas
│  ├─ 04_Entrega/                           # checklist del ZIP
│  ├─ FLUJO_COLABORATIVO.md
│  └─ NOMENCLATURA.md
├─ tools/blender/build_blockout.py
├─ tools/blender/verify_blend.py
├─ deliverables/                            # staging del ZIP final
├─ .gitattributes
├─ .gitignore
├─ CHANGELOG.md
└─ README.md
```

## Tarjetas de Trello

| Código | Tarea | Responsable | Estado |
|---|---|---|---|
| P2-02 | Crear estructura de carpetas, repositorio y versiones | Manuel | ✅ |
| P2-04 | Construir blockout completo | Manuel | ✅ |
| P2-05 | Modelar cabeza, torso, pecho, abdomen y cintura | Manuel | 🟡 vence 1 dic |

## Convenciones

- **Unidades:** 1 unidad = 1 metro. Mazinger mide 30 m (≈31 m con cuernos).
- **Ejes:** +Z arriba, personaje mira hacia −Y, +X = izquierda del personaje.
- **Nombres:** `MZ_Head_Helmet`, `MZ_Forearm_L/R`, `ENV_Building_01`, `MAT_MZ_Red`, `T_MZ_Body_BaseColor_1024.png`.
- **Archivos:** `mz_central.blend`, `mz_extremidades.blend`, `entorno_urbano.blend`, `materiales.blend`, `escena_maestra.blend`.
- **Versiones:** en commits y tags (`fase2-blockout-v001`), no en el nombre del archivo.

Ver [`docs/NOMENCLATURA.md`](docs/NOMENCLATURA.md) y [`docs/FLUJO_COLABORATIVO.md`](docs/FLUJO_COLABORATIVO.md).

## Flujo colaborativo

1. Cada quien edita **solo su** `.blend`.
2. La integración se hace por **Link** en `escena_maestra.blend`.
3. Para la entrega se hace una copia consolidada con **Append** y se empaquetan los recursos.
4. Nunca editar el mismo `.blend` al mismo tiempo.
5. GitHub para web, documentación y assets; carpeta compartida con historial para los `.blend` pesados.

## Capturas

| Vista | Archivo |
|---|---|
| 3/4 sólida | `docs/03_Capturas/blockout_3q.png` |
| Frontal ortográfica | `docs/03_Capturas/blockout_front.png` |
| Wireframe | `docs/03_Capturas/blockout_wireframe.png` |
| Materiales | `docs/03_Capturas/materiales_palette.png` |
| Escena maestra | `docs/03_Capturas/escena_maestra_blockout.png` |
| Visor Three.js | `docs/03_Capturas/web_viewer.png` |

## Entregables finales

- Archivos `.blend` finales.
- `mazinger.glb` y `entorno_urbano.glb`.
- Web Three.js funcional con OrbitControls.
- Informe PDF (1–2 páginas de Fase 2; documento final de máximo 5 páginas).
- Capturas sólidas y wireframe.
- Créditos y licencias.
- `Demo_Fase2_Becker_Rodriguez.mp4` (máximo 3 minutos).
- ZIP único: `MazingerZ_Fase2_Becker_Rodriguez.zip`.

Ver [`docs/04_Entrega/README.md`](docs/04_Entrega/README.md).

## Créditos

- **Mazinger Z / Mazinkaiser** — Go Nagai / Dynamic Planning. Trabajo académico sin fines comerciales.
- **Blender** — Blender Foundation (GPL).
- **Three.js** — three.js authors (MIT).
- Referencia visual en `docs/02_Referencias/`.
