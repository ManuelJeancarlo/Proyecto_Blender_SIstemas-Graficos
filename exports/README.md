# Exports

Assets exportados desde Blender para la web y para la entrega.

## Estructura

```text
exports/
└─ models/
   ├─ mazinger.glb          (personaje; versión actual: blockout v001)
   └─ entorno_urbano.glb    (pendiente, David)
```

## Convención

- Nombres finales: `mazinger.glb` y `entorno_urbano.glb`.
- Sin sufijos de versión en el nombre; la versión va en el commit/tag.
- Exportar solo la colección del activo (no cámaras, luces ni suelo de estudio).
- GLB, Y arriba, escala 1, modificadores aplicados.
- Copiar el GLB final a `web/assets/models/` para el visor.

## Ajustes de exportación recomendados

```text
Format: glTF Binary (.glb)
Include: Selected Objects
Transform: +Y Up
Apply Modifiers: On
Cameras / Lights: Off
Animations: Off (el proyecto es estático)
Materials: Export
```

## Verificación

1. Abrir el GLB en el visor (`web/`).
2. Revisar escala, orientación y materiales.
3. Confirmar el conteo de triángulos en la ficha técnica del visor.
4. Probar en otra computadora antes de la entrega.
