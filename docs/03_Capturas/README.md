# 03 — Capturas

Capturas generadas con Blender 5.2 (EEVEE) y el visor Three.js.

| Archivo | Descripción | Uso |
|---|---|---|
| `blockout_3q.png` | Vista 3/4 sólida del blockout completo. | Portada / informe. |
| `blockout_front.png` | Vista frontal ortográfica. | Proporciones. |
| `blockout_wireframe.png` | Wireframe del blockout completo. | Topología / informe. |
| `materiales_palette.png` | Tablero de materiales `MAT_MZ_*`. | Materiales. |
| `escena_maestra_blockout.png` | Escena maestra con edificios placeholder. | Composición / escala. |
| `web_viewer.png` | Captura del visor Three.js (1936×1168). | Fase 2 / web. |

## Regenerar

Las cinco primeras se regeneran con:

```powershell
& "C:\Program Files\Blender Foundation\Blender 5.2\blender.exe" `
  --background --factory-startup `
  --python tools/blender/build_blockout.py
```

La captura del visor se toma con el navegador a 1600×900 aproximadamente.

## Convención

- Sin espacios ni acentos.
- Formato PNG.
- Resolución mínima 1280 px de ancho.
- Incluir la fecha en el informe, no en el nombre del archivo.
