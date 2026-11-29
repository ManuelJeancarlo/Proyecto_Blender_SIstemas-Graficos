# Blockout completo

**Archivo:** `mz_blockout_completo.blend`
**Versión:** v001
**Propósito:** fijar las proporciones del personaje antes de modelar en detalle.

## Contenido

- Cuerpo completo de Mazinger Z a 30 m (≈31 m con cuernos).
- Cabeza, torso, pecho, abdomen, cintura y pelvis modelados como volúmenes.
- Extremidades como **placeholders** para David, con los nombres definitivos.
- Suelo de blockout, cámara 3/4, cámara frontal ortográfica y luces de estudio.
- Referencia humana de 1.80 m en la colección `REF` (oculta en render).

## Proporciones clave

| Zona | Altura / medida |
|---|---|
| Altura al casco | 30.00 m |
| Altura con cuernos | ≈31.0 m |
| Pie a rodilla | 7.30 m |
| Cadera | 13.30 m |
| Cintura | 16.00–17.60 m |
| Abdomen | 17.60–20.20 m |
| Pecho | 20.20–25.80 m |
| Cuello | 25.80–26.40 m |
| Cabeza | 26.40–30.00 m |
| Ancho de hombros (con hombreras) | ≈14 m |
| Ancho de pecho (base / arriba) | 6.4 / 9.2 m |

## Uso

- Abrir para comparar silueta y proporciones.
- No es el archivo de producción final; sirve como referencia para `mz_central.blend` y `mz_extremidades.blend`.
- Las capturas están en `docs/03_Capturas/`.

## Regenerar

```powershell
& "C:\Program Files\Blender Foundation\Blender 5.2\blender.exe" `
  --background --factory-startup `
  --python tools/blender/build_blockout.py
```
