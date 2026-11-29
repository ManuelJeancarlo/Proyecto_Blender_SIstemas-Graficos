# Tools

Scripts reproducibles del proyecto.

```text
tools/
└─ blender/
   ├─ build_blockout.py
   ├─ verify_blend.py
   └─ README.md
```

## Filosofía

Los archivos `.blend` se pueden editar a mano, pero el blockout se genera con un script para poder repetirlo, ajustar proporciones y revisar el historial. Cualquier cambio estructural debe reflejarse también en el script.

## Requisitos

- Blender 5.2 LTS instalado.
- Python incluido con Blender.
- PowerShell (Windows) para los comandos de ejemplo.
