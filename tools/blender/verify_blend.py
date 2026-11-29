"""
verify_blend.py — Auditoría rápida de los .blend del proyecto.

Uso:
    & "C:\\Program Files\\Blender Foundation\\Blender 5.2\\blender.exe" ^
        --background --factory-startup ^
        --python tools/blender/verify_blend.py

Comprueba, para cada archivo:
  - rutas absolutas (deben ser relativas)
  - librerías enlazadas y si son relativas
  - cantidad de objetos, mallas, materiales y luces/cámaras
  - nombres fuera de la convención (MZ_, ENV_, MAT_, REF_, CAM_, LGT_)
  - triángulos totales

No modifica nada: solo abre en modo lectura y reporta.
"""

import os
import sys

import bpy

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

FILES = [
    os.path.join(ROOT, "blender", "blockout", "mz_blockout_completo.blend"),
    os.path.join(ROOT, "blender", "central", "mz_central.blend"),
    os.path.join(ROOT, "blender", "materiales.blend"),
    os.path.join(ROOT, "blender", "escena_maestra.blend"),
]

PREFIXES = ("MZ_", "ENV_", "MAT_", "REF_", "CAM_", "LGT_", "T_", "TXT_")
IGNORED = {"Collection", "Scene Collection", "World", "Render Layers"}


def is_absolute(path):
    if not path:
        return False
    # En Blender las rutas relativas empiezan por "//".
    if path.startswith("//"):
        return False
    return os.path.isabs(path)


def triangles(obj):
    if obj.type != "MESH" or obj.data is None:
        return 0
    mesh = obj.data
    mesh.calc_loop_triangles()
    return len(mesh.loop_triangles)


def audit(path):
    print("\n" + "=" * 78)
    print("ARCHIVO:", path)
    if not os.path.exists(path):
        print("  !! NO EXISTE")
        return False

    bpy.ops.wm.open_mainfile(filepath=path)

    ok = True
    objects = list(bpy.data.objects)
    meshes = [o for o in objects if o.type == "MESH"]
    tris = sum(triangles(o) for o in meshes)

    print(f"  objetos      : {len(objects)}")
    print(f"  mallas       : {len(meshes)}")
    print(f"  triángulos   : {tris}")
    print(f"  materiales   : {len(bpy.data.materials)}")
    print(f"  cámaras      : {len([o for o in objects if o.type == 'CAMERA'])}")
    print(f"  luces        : {len([o for o in objects if o.type == 'LIGHT'])}")

    # Rutas absolutas
    absolute = []
    if is_absolute(bpy.data.filepath) is False:
        pass
    for image in bpy.data.images:
        if is_absolute(image.filepath):
            absolute.append(("imagen", image.name, image.filepath))
    for lib in bpy.data.libraries:
        if is_absolute(lib.filepath):
            absolute.append(("librería", lib.name, lib.filepath))

    if absolute:
        ok = False
        print("  RUTAS ABSOLUTAS:")
        for kind, name, fp in absolute:
            print(f"    - {kind} {name}: {fp}")
    else:
        print("  rutas        : relativas / sin recursos externos  OK")

    # Librerías
    if bpy.data.libraries:
        print("  librerías enlazadas:")
        for lib in bpy.data.libraries:
            print(f"    - {lib.filepath}  (relativa={not is_absolute(lib.filepath)})")

    # Nombres fuera de convención
    bad = [
        o.name
        for o in objects
        if not o.name.startswith(PREFIXES) and o.name not in IGNORED
    ]
    if bad:
        print(f"  nombres fuera de convención ({len(bad)}):")
        for name in bad[:20]:
            print("    -", name)
    else:
        print("  nombres      : todos con prefijo válido  OK")

    # Materiales
    mats = [m.name for m in bpy.data.materials]
    if mats:
        print("  materiales   :", ", ".join(sorted(mats)[:12]))
        if len(mats) > 12:
            print(f"                 … y {len(mats) - 12} más")

    return ok


def main():
    print("AUDITORÍA DE ARCHIVOS .BLEND")
    print("Blender:", bpy.app.version_string)
    results = {}
    for path in FILES:
        try:
            results[path] = audit(path)
        except Exception as exc:  # noqa: BLE001
            print(f"  ERROR al auditar: {exc}")
            results[path] = False

    print("\n" + "=" * 78)
    print("RESUMEN")
    for path, ok in results.items():
        print(f"  {'OK  ' if ok else 'REVISAR'}  {os.path.relpath(path, ROOT)}")
    print("=" * 78)


if __name__ == "__main__":
    main()
    sys.exit(0)
