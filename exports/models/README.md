# Modelos exportados

## `mazinger.glb` (actual)

- **Versión:** blockout v001.
- **Contenido:** cuerpo completo de Mazinger Z con extremidades placeholder.
- **Mallas:** 67.
- **Triángulos:** 7 584.
- **Altura:** ≈31 m con cuernos.
- **Origen:** pies en `(0, 0, 0)`, frente hacia `+Z` en glTF.
- **Materiales:** `MAT_MZ_Red`, `MAT_MZ_Black`, `MAT_MZ_White`, `MAT_MZ_Blue`, `MAT_MZ_Gray`, `MAT_MZ_Yellow`, `MAT_MZ_Eye`.

Este archivo se reemplaza cuando el modelo final esté consolidado. El nombre se mantiene estable para que el visor no cambie.

## `entorno_urbano.glb` (pendiente)

- Responsable: David.
- Debe incluir suelo, edificios y props.
- Escala 1 unidad = 1 m; Mazinger mide 30 m.
- Exportar solo la colección del entorno.

## Regenerar `mazinger.glb`

El blockout se exporta automáticamente al ejecutar:

```powershell
& "C:\Program Files\Blender Foundation\Blender 5.2\blender.exe" `
  --background --factory-startup `
  --python tools/blender/build_blockout.py
```

Luego copiar a la web:

```powershell
Copy-Item exports/models/mazinger.glb web/assets/models/mazinger.glb -Force
```
