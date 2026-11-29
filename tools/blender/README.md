# build_blockout.py

Genera el blockout completo de Mazinger Z y todos los archivos derivados.

## Ejecutar

Desde la raíz del repositorio:

```powershell
& "C:\Program Files\Blender Foundation\Blender 5.2\blender.exe" `
  --background --factory-startup `
  --python tools/blender/build_blockout.py
```

Duración aproximada: 20–30 segundos (incluye cinco renders EEVEE).

## Salidas

```text
blender/blockout/mz_blockout_completo.blend
blender/central/mz_central.blend
blender/materiales.blend
blender/escena_maestra.blend
exports/models/mazinger.glb
docs/03_Capturas/blockout_3q.png
docs/03_Capturas/blockout_front.png
docs/03_Capturas/blockout_wireframe.png
docs/03_Capturas/materiales_palette.png
docs/03_Capturas/escena_maestra_blockout.png
```

## Dónde ajustar

- **Proporciones:** constantes al inicio del archivo (`Z_*`, `X_*`, `W_*`).
- **Colores:** diccionario `PALETTE`.
- **Piezas:** funciones `build_character`, `build_buildings`, `build_scale_reference`.
- **Cámaras y luces:** `setup_lights`, `add_camera`, `render_to`.
- **Resolución:** `setup_render` y las llamadas a `render_to`.

## Notas

- El script usa `bpy.ops.wm.read_factory_settings(use_empty=True)`, así que no depende de la escena abierta.
- Guarda con `save_version = 0` para no generar `.blend1`.
- El GLB se exporta solo con la colección `MZ_Blockout`, sin cámaras ni luces.
- El wireframe se genera en memoria después de guardar el `.blend`; no modifica los archivos.
- La escena maestra enlaza `MZ_Blockout` con Link y convierte las rutas a relativas.

## Requisitos

- Blender 5.2 LTS.
- EEVEE disponible en modo headless (probado en Windows).

---

# verify_blend.py

Auditoría de los `.blend` del proyecto. No modifica nada: abre cada archivo en modo
lectura y reporta.

```powershell
& "C:\Program Files\Blender Foundation\Blender 5.2\blender.exe" `
  --background --factory-startup `
  --python tools/blender/verify_blend.py
```

## Qué revisa

| Comprobación | Detalle |
|---|---|
| Rutas absolutas | Imágenes y librerías deben usar `//` (relativas). |
| Librerías enlazadas | Muestra la ruta y si es relativa. |
| Conteos | Objetos, mallas, triángulos, materiales, cámaras y luces. |
| Nombres | Todo objeto debe empezar por `MZ_`, `ENV_`, `MAT_`, `REF_`, `CAM_`, `LGT_`, `T_` o `TXT_`. |
| Materiales | Lista los materiales presentes. |

## Resultado esperado (v001)

```text
blockout/mz_blockout_completo.blend   75 objetos · 69 mallas · 2 904 tris
central/mz_central.blend              37 objetos · 31 mallas ·   540 tris
materiales.blend                      24 objetos · 13 mallas · 3 444 tris
escena_maestra.blend                  84 objetos · 79 mallas · 2 900 tris
                                      librería //blockout/mz_blockout_completo.blend (relativa)
```

> Los triángulos del `.blend` no incluyen el modificador Bevel. Al exportar el GLB
> se aplican los modificadores y el conteo sube (7 584 en `mazinger.glb`).

