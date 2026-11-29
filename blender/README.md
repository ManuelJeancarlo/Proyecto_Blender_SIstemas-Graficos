# Blender

Archivos fuente del proyecto. **Blender 5.2 LTS**, unidades métricas (1 unidad = 1 m), rutas relativas.

## Archivos

| Archivo | Responsable | Uso |
|---|---|---|
| `blockout/mz_blockout_completo.blend` | Ambos | Referencia de proporciones; incluye todo el cuerpo con extremidades placeholder. |
| `central/mz_central.blend` | Manuel | Cabeza, cuello, torso, pecho, abdomen, cintura y pelvis. |
| `extremidades/mz_extremidades.blend` | David | Hombros, brazos, manos, caderas, piernas y pies. |
| `entorno/entorno_urbano.blend` | David | Edificios, suelo y props urbanos. |
| `materiales.blend` | Manuel | Paleta `MAT_MZ_*` y tablero de muestras. |
| `escena_maestra.blend` | Manuel | Integración por Link + cámara, luces y entorno placeholder. |

## Cómo abrir

1. Abrir Blender 5.2.
2. `File > Open` y elegir el `.blend`.
3. En `escena_maestra.blend`, si Blender pide reubicar la librería, seleccionar `blender/blockout/mz_blockout_completo.blend` (la ruta ya es relativa).

## Colecciones

```text
MZ_Blockout
├─ MZ_Central          (Manuel)
└─ MZ_Extremidades     (David)
ENV_Blockout           (David)
CAM_Lights
REF                    (referencia de escala, no se renderiza)
```

## Reglas

- No editar el archivo del compañero.
- Guardar con `Ctrl+S`; los `.blend1` están ignorados por Git.
- Mantener el origen en el mundo (0, 0, 0) y la escala aplicada.
- No cambiar los nombres de los objetos existentes: el Link y la exportación dependen de ellos.
- Para la entrega final, aplicar modificadores y empaquetar recursos en una copia consolidada.

## Regenerar el blockout

El blockout es reproducible con:

```powershell
& "C:\Program Files\Blender Foundation\Blender 5.2\blender.exe" `
  --background --factory-startup `
  --python tools/blender/build_blockout.py
```

Ver `tools/blender/README.md`.
