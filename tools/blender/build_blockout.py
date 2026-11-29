"""
build_blockout.py
-----------------
Genera el blockout de proporciones de Mazinger Z (low poly, estatico) para el
Proyecto Final de Sistemas Graficos.

Ejecutar desde la raiz del repositorio:

    "C:\\Program Files\\Blender Foundation\\Blender 5.2\\blender.exe" ^
        --background --factory-startup --python tools/blender/build_blockout.py

Salidas:
    blender/blockout/mz_blockout_completo.blend
    blender/central/mz_central.blend
    blender/materiales.blend
    blender/escena_maestra.blend
    exports/models/mazinger.glb
    docs/03_Capturas/blockout_front.png
    docs/03_Capturas/blockout_3q.png
    docs/03_Capturas/blockout_wireframe.png
    docs/03_Capturas/escena_maestra_blockout.png

Convencion de ejes: el personaje mira hacia -Y, +Z es arriba, +X es su
izquierda (vista frontal: la izquierda del personaje queda a la derecha).
Unidades: metros. Altura al casco: 30 m; con cuernos ~31 m.
"""

import bpy
import bmesh
import math
import os

from mathutils import Vector

# ---------------------------------------------------------------------------
# Rutas
# ---------------------------------------------------------------------------
SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(SCRIPT_DIR, "..", ".."))

BLEND_DIR = os.path.join(ROOT, "blender")
BLOCKOUT_DIR = os.path.join(BLEND_DIR, "blockout")
CENTRAL_DIR = os.path.join(BLEND_DIR, "central")
CAPTURES_DIR = os.path.join(ROOT, "docs", "03_Capturas")
EXPORTS_DIR = os.path.join(ROOT, "exports", "models")

for d in (BLOCKOUT_DIR, CENTRAL_DIR, CAPTURES_DIR, EXPORTS_DIR):
    os.makedirs(d, exist_ok=True)

BLOCKOUT_PATH = os.path.join(BLOCKOUT_DIR, "mz_blockout_completo.blend")
CENTRAL_PATH = os.path.join(CENTRAL_DIR, "mz_central.blend")
MATERIALS_PATH = os.path.join(BLEND_DIR, "materiales.blend")
MASTER_PATH = os.path.join(BLEND_DIR, "escena_maestra.blend")
GLB_PATH = os.path.join(EXPORTS_DIR, "mazinger.glb")

# ---------------------------------------------------------------------------
# Proporciones (editar aqui para ajustar el blockout)
# ---------------------------------------------------------------------------
Z_FOOT_TOP = 1.30
Z_KNEE = 7.30
Z_HIP = 13.30
Z_WAIST_BOTTOM = 16.00
Z_WAIST_TOP = 17.60
Z_ABDOMEN_TOP = 20.20
Z_CHEST_TOP = 25.80
Z_NECK_TOP = 26.40
Z_HEAD_TOP = 30.00

X_LEG = 1.95
X_ARM = 5.50
X_SHOULDER = 5.30

W_CHEST_BOTTOM = 6.40
W_CHEST_TOP = 9.20
W_ABDOMEN = 5.20
W_WAIST = 4.80
W_PELVIS = 6.20
W_HEAD = 3.10

# ---------------------------------------------------------------------------
# Utilidades de escena
# ---------------------------------------------------------------------------
def reset_scene():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.context.preferences.filepaths.save_version = 0
    scene = bpy.context.scene
    scene.unit_settings.system = "METRIC"
    scene.unit_settings.scale_length = 1.0
    scene.unit_settings.length_unit = "METERS"
    scene.render.fps = 24
    return scene


def new_collection(name, color="COLOR_01"):
    coll = bpy.data.collections.new(name)
    bpy.context.scene.collection.children.link(coll)
    try:
        coll.color_tag = color
    except Exception:
        pass
    return coll


def child_collection(parent, name, color="COLOR_01"):
    coll = bpy.data.collections.new(name)
    parent.children.link(coll)
    try:
        coll.color_tag = color
    except Exception:
        pass
    return coll


# ---------------------------------------------------------------------------
# Materiales
# ---------------------------------------------------------------------------
PALETTE = {
    "MAT_MZ_Red":       ((0.62, 0.025, 0.035, 1.0), 0.15, 0.38),
    "MAT_MZ_Black":     ((0.018, 0.020, 0.026, 1.0), 0.35, 0.42),
    "MAT_MZ_White":     ((0.78, 0.79, 0.78, 1.0), 0.10, 0.46),
    "MAT_MZ_Blue":      ((0.035, 0.11, 0.34, 1.0), 0.30, 0.35),
    "MAT_MZ_Gray":      ((0.22, 0.23, 0.25, 1.0), 0.75, 0.32),
    "MAT_MZ_Yellow":    ((0.95, 0.62, 0.02, 1.0), 0.10, 0.35),
    "MAT_MZ_Eye":       ((1.0, 0.55, 0.02, 1.0), 0.0, 0.25),
    "MAT_ENV_Ground":   ((0.045, 0.050, 0.058, 1.0), 0.0, 0.85),
    "MAT_ENV_Concrete": ((0.14, 0.15, 0.16, 1.0), 0.0, 0.80),
    "MAT_ENV_Glass":    ((0.025, 0.055, 0.085, 1.0), 0.55, 0.18),
}


def make_material(name, color, metallic=0.0, roughness=0.5, emission=None, emission_strength=0.0):
    mat = bpy.data.materials.get(name)
    if mat is None:
        mat = bpy.data.materials.new(name)
    mat.use_nodes = True
    mat.use_fake_user = True
    mat.diffuse_color = color

    bsdf = mat.node_tree.nodes.get("Principled BSDF")
    if bsdf:
        bsdf.inputs["Base Color"].default_value = color
        bsdf.inputs["Metallic"].default_value = metallic
        bsdf.inputs["Roughness"].default_value = roughness
        if emission is not None:
            try:
                bsdf.inputs["Emission Color"].default_value = (*emission, 1.0)
            except KeyError:
                bsdf.inputs["Emission"].default_value = (*emission, 1.0)
            bsdf.inputs["Emission Strength"].default_value = emission_strength
    return mat


def create_materials():
    mats = {}
    for name, (color, metallic, roughness) in PALETTE.items():
        mats[name] = make_material(name, color, metallic, roughness)
    # Ojos emisivos
    mats["MAT_MZ_Eye"] = make_material(
        "MAT_MZ_Eye", (1.0, 0.55, 0.02, 1.0), 0.0, 0.25,
        emission=(1.0, 0.45, 0.02), emission_strength=6.0,
    )
    return mats


def create_env_materials():
    """Solo los materiales de entorno, para no duplicar la paleta MZ."""
    mats = {}
    for name in ("MAT_ENV_Ground", "MAT_ENV_Concrete", "MAT_ENV_Glass"):
        color, metallic, roughness = PALETTE[name]
        mats[name] = make_material(name, color, metallic, roughness)
    return mats


# ---------------------------------------------------------------------------
# Helpers de malla
# ---------------------------------------------------------------------------
def _finish_mesh(name, bm, coll, mat, loc=(0, 0, 0), rot=(0, 0, 0),
                 bevel=0.0, smooth=False, owner="Manuel", part="body"):
    bm.normal_update()
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    me = bpy.data.meshes.new(name)
    bm.to_mesh(me)
    bm.free()
    me.validate()

    obj = bpy.data.objects.new(name, me)
    coll.objects.link(obj)
    obj.location = loc
    obj.rotation_euler = rot
    if mat is not None:
        me.materials.append(mat)
    if smooth:
        for poly in me.polygons:
            poly.use_smooth = True

    if bevel > 0.0:
        mod = obj.modifiers.new("Bevel", "BEVEL")
        mod.width = bevel
        mod.segments = 2
        mod.limit_method = "ANGLE"
        mod.angle_limit = math.radians(40.0)

    obj["asset_id"] = name
    obj["owner"] = owner
    obj["part"] = part
    obj["status"] = "blockout"
    if mat is not None:
        obj.color = mat.diffuse_color
    return obj


def add_cube(bm, size, center=(0, 0, 0)):
    res = bmesh.ops.create_cube(bm, size=1.0)
    sx, sy, sz = size
    cx, cy, cz = center
    for v in res["verts"]:
        v.co.x = v.co.x * sx + cx
        v.co.y = v.co.y * sy + cy
        v.co.z = v.co.z * sz + cz


def box(name, size, loc, coll, mat, bevel=0.05, top=(1.0, 1.0),
        bottom=(1.0, 1.0), rot=(0, 0, 0), owner="Manuel", part="body"):
    sx, sy, sz = size
    bm = bmesh.new()
    lower = []
    upper = []
    for dx, dy in ((-1, -1), (1, -1), (1, 1), (-1, 1)):
        lower.append(bm.verts.new((dx * sx * 0.5 * bottom[0],
                                   dy * sy * 0.5 * bottom[1],
                                   -sz * 0.5)))
        upper.append(bm.verts.new((dx * sx * 0.5 * top[0],
                                   dy * sy * 0.5 * top[1],
                                   sz * 0.5)))
    bm.faces.new(lower)
    bm.faces.new(upper)
    for i in range(4):
        j = (i + 1) % 4
        bm.faces.new((lower[i], lower[j], upper[j], upper[i]))
    return _finish_mesh(name, bm, coll, mat, loc, rot, bevel,
                        owner=owner, part=part)


def cyl(name, r_bottom, r_top, depth, loc, coll, mat, segments=16,
        rot=(0, 0, 0), bevel=0.0, owner="Manuel", part="body"):
    bm = bmesh.new()
    bmesh.ops.create_cone(
        bm, cap_ends=True, cap_tris=False, segments=segments,
        radius1=r_bottom, radius2=r_top, depth=depth,
    )
    return _finish_mesh(name, bm, coll, mat, loc, rot, bevel,
                        owner=owner, part=part)


def sphere(name, radius, loc, coll, mat, scale=(1, 1, 1), segments=16,
           rings=8, owner="Manuel", part="body"):
    bm = bmesh.new()
    bmesh.ops.create_uvsphere(bm, u_segments=segments, v_segments=rings,
                              radius=radius)
    for v in bm.verts:
        v.co.x *= scale[0]
        v.co.y *= scale[1]
        v.co.z *= scale[2]
    return _finish_mesh(name, bm, coll, mat, loc, smooth=True,
                        owner=owner, part=part)


def prism(name, points, thickness, loc, coll, mat, rot=(0, 0, 0),
          bevel=0.03, owner="Manuel", part="body"):
    """Poligono en el plano XZ, extruido en Y."""
    bm = bmesh.new()
    n = len(points)
    front = [bm.verts.new((x, -thickness * 0.5, z)) for x, z in points]
    back = [bm.verts.new((x, thickness * 0.5, z)) for x, z in points]
    bm.faces.new(front)
    bm.faces.new(back)
    for i in range(n):
        j = (i + 1) % n
        bm.faces.new((front[i], front[j], back[j], back[i]))
    return _finish_mesh(name, bm, coll, mat, loc, rot, bevel,
                        owner=owner, part=part)


def grille(name, loc, coll, mat_dark, mat_light, owner="Manuel"):
    """Rejilla de boca: placa oscura + 5 barras claras en una sola malla."""
    bm = bmesh.new()
    add_cube(bm, (1.45, 0.16, 0.55))
    for x in (-0.56, -0.28, 0.0, 0.28, 0.56):
        add_cube(bm, (0.075, 0.12, 0.46), (x, -0.07, 0.0))
    obj = _finish_mesh(name, bm, coll, mat_dark, loc, bevel=0.02,
                       owner=owner, part="head")
    # Las barras comparten malla; se les asigna un segundo material.
    obj.data.materials.append(mat_light)
    for poly in obj.data.polygons:
        if poly.center.z > -0.2 and abs(poly.center.x) < 0.7:
            # aproximacion: caras de las barras (mas pequeñas que la placa)
            if poly.area < 0.12:
                poly.material_index = 1
    return obj


# ---------------------------------------------------------------------------
# Construccion del personaje
# ---------------------------------------------------------------------------
def build_character(coll_central, coll_limbs, M):
    black = M["MAT_MZ_Black"]
    white = M["MAT_MZ_White"]
    red = M["MAT_MZ_Red"]
    blue = M["MAT_MZ_Blue"]
    gray = M["MAT_MZ_Gray"]
    yellow = M["MAT_MZ_Yellow"]
    eye = M["MAT_MZ_Eye"]

    # ---------------- Cabeza ----------------
    head = "MZ_Head"
    cyl("MZ_Neck", 0.92, 0.82, 0.90, (0, 0, 26.20), coll_central, gray,
        segments=12, part="neck")
    box("MZ_Head_Helmet", (W_HEAD, 3.30, 2.10), (0, 0, 28.85),
        coll_central, black, bevel=0.30, top=(0.90, 0.90), part="head")
    box("MZ_Head_Face", (2.20, 0.45, 1.55), (0, -1.55, 27.65),
        coll_central, white, bevel=0.12, part="head")
    box("MZ_Head_Jaw", (1.90, 1.60, 0.70), (0, -0.70, 26.95),
        coll_central, gray, bevel=0.10, part="head")
    box("MZ_Head_ChinGuard", (1.60, 0.50, 0.50), (0, -1.50, 26.80),
        coll_central, black, bevel=0.06, part="head")
    grille("MZ_Head_MouthGrille", (0, -1.84, 27.05), coll_central,
           gray, white, owner="Manuel")
    box("MZ_Head_Brow", (2.00, 0.35, 0.35), (0, -1.72, 28.38),
        coll_central, black, bevel=0.05, part="head")

    for side, suffix in ((1, "L"), (-1, "R")):
        box(f"MZ_Head_Eye_{suffix}", (0.52, 0.16, 0.30),
            (side * 0.62, -1.84, 28.05), coll_central, eye,
            bevel=0.02, rot=(0, -side * 0.12, 0), part="head")
        box(f"MZ_Head_EyeSocket_{suffix}", (0.68, 0.12, 0.42),
            (side * 0.62, -1.79, 28.05), coll_central, black,
            bevel=0.03, rot=(0, -side * 0.12, 0), part="head")
        cyl(f"MZ_Head_Ear_{suffix}", 0.38, 0.38, 0.40,
            (side * 1.58, 0, 28.50), coll_central, red, segments=12,
            rot=(0, math.radians(90), 0), part="head")
        box(f"MZ_Head_HornBase_{suffix}", (0.85, 0.90, 0.85),
            (side * 1.22, 0, 29.05), coll_central, black,
            bevel=0.10, part="head")
        horn_points = [(0.0, 0.0), (0.55, -0.12), (2.15, 1.35),
                       (1.55, 1.95), (0.55, 0.85)]
        horn_points = [(side * (1.0 + x), z) for x, z in horn_points]
        prism(f"MZ_Head_Horn_{suffix}", horn_points, 0.40,
              (0, 0, 29.00), coll_central, red, bevel=0.04, part="head")

    crest_points = [(-0.32, 0.0), (0.32, 0.0), (0.10, 1.50), (-0.10, 1.50)]
    prism("MZ_Head_Crest", crest_points, 0.28, (0, -1.70, 28.50),
          coll_central, red, bevel=0.03, part="head")

    # ---------------- Torso ----------------
    box("MZ_Torso_Chest", (W_CHEST_BOTTOM, 3.40, Z_CHEST_TOP - Z_ABDOMEN_TOP),
        (0, 0, (Z_ABDOMEN_TOP + Z_CHEST_TOP) * 0.5), coll_central, black,
        bevel=0.14, top=(W_CHEST_TOP / W_CHEST_BOTTOM, 1.235), part="chest")

    # Placas rojas del pecho (dejan una V negra al centro)
    for side, suffix in ((1, "L"), (-1, "R")):
        plate = [(0.90, 2.05), (4.35, 2.05), (4.15, -0.95), (0.12, -2.05)]
        plate = [(side * x, z) for x, z in plate]
        prism(f"MZ_Torso_ChestPlate_{suffix}", plate, 0.50,
              (0, -2.05, 23.00), coll_central, red, bevel=0.05, part="chest")

    # Collar negro
    box("MZ_Torso_Collar", (3.40, 2.60, 0.65), (0, 0, 25.55),
        coll_central, black, bevel=0.10, top=(0.92, 0.92), part="chest")

    # ---------------- Abdomen ----------------
    box("MZ_Torso_Abdomen_Core", (5.00, 2.85, 2.70), (0, 0, 18.90),
        coll_central, black, bevel=0.08, part="abdomen")
    abdomen_segments = [
        ("01", 4.60, 3.00, 0.78, 18.05),
        ("02", 4.90, 3.05, 0.78, 18.90),
        ("03", 5.20, 3.10, 0.78, 19.75),
    ]
    for tag, w, d, h, z in abdomen_segments:
        box(f"MZ_Torso_Abdomen_{tag}", (w, d, h), (0, 0, z),
            coll_central, white, bevel=0.10, part="abdomen")

    # ---------------- Cintura y pelvis ----------------
    box("MZ_Waist", (W_WAIST, 2.90, 1.60), (0, 0, 16.80),
        coll_central, black, bevel=0.12, part="waist")
    box("MZ_Waist_Belt", (5.00, 3.00, 0.32), (0, 0, 17.42),
        coll_central, red, bevel=0.04, part="waist")
    box("MZ_Pelvis", (W_PELVIS, 3.40, 2.70), (0, 0, 14.65),
        coll_central, black, bevel=0.22, bottom=(0.90, 0.95), part="pelvis")
    crotch = [(-1.35, 1.25), (1.35, 1.25), (0.95, -0.90),
              (0.0, -1.35), (-0.95, -0.90)]
    prism("MZ_Waist_Crotch", crotch, 0.50, (0, -1.85, 14.65),
          coll_central, red, bevel=0.05, part="pelvis")

    # ---------------- Extremidades (placeholders para David) ----------------
    for side, suffix in ((1, "L"), (-1, "R")):
        # Hombro
        box(f"MZ_Shoulder_{suffix}", (2.90, 3.30, 2.10),
            (side * X_SHOULDER, 0, 24.70), coll_limbs, black,
            bevel=0.28, top=(0.88, 0.90),
            rot=(0, side * 0.12, 0), owner="David", part="shoulder")
        box(f"MZ_Shoulder_Trim_{suffix}", (2.75, 3.15, 0.55),
            (side * X_SHOULDER, 0, 25.55), coll_limbs, red,
            bevel=0.10, rot=(0, side * 0.12, 0), owner="David",
            part="shoulder")
        box(f"MZ_Shoulder_Stripe_{suffix}", (2.30, 0.28, 0.60),
            (side * X_SHOULDER, -1.72, 24.80), coll_limbs, red,
            bevel=0.05, rot=(0, side * 0.12, 0), owner="David",
            part="shoulder")

        # Brazo
        cyl(f"MZ_UpperArm_{suffix}", 1.00, 1.18, 4.30,
            (side * X_ARM, 0, 21.30), coll_limbs, white, segments=16,
            owner="David", part="upper_arm")
        sphere(f"MZ_Elbow_{suffix}", 1.00, (side * X_ARM, 0, 19.15),
               coll_limbs, gray, segments=16, rings=8, owner="David",
               part="elbow")
        cyl(f"MZ_Forearm_{suffix}", 1.00, 1.35, 4.60,
            (side * X_ARM, 0, 16.85), coll_limbs, blue, segments=16,
            owner="David", part="forearm")
        cyl(f"MZ_Wrist_{suffix}", 1.05, 1.05, 0.50,
            (side * X_ARM, 0, 14.40), coll_limbs, gray, segments=12,
            owner="David", part="wrist")
        box(f"MZ_Hand_{suffix}", (1.90, 1.80, 2.00),
            (side * X_ARM, -0.10, 13.40), coll_limbs, black,
            bevel=0.24, owner="David", part="hand")
        box(f"MZ_Hand_Knuckles_{suffix}", (1.70, 0.50, 0.70),
            (side * X_ARM, -1.05, 13.70), coll_limbs, black,
            bevel=0.10, owner="David", part="hand")

        # Pierna
        sphere(f"MZ_HipJoint_{suffix}", 1.10, (side * X_LEG, 0, 13.50),
               coll_limbs, gray, segments=16, rings=8, owner="David",
               part="hip")
        cyl(f"MZ_Thigh_{suffix}", 1.05, 1.35, 6.00,
            (side * X_LEG, 0, 10.30), coll_limbs, white, segments=16,
            owner="David", part="thigh")
        sphere(f"MZ_Knee_{suffix}", 1.10, (side * X_LEG, 0, 7.30),
               coll_limbs, blue, segments=16, rings=8, owner="David",
               part="knee")
        box(f"MZ_KneeGuard_{suffix}", (1.70, 0.70, 1.70),
            (side * X_LEG, -1.00, 6.90), coll_limbs, blue,
            bevel=0.15, owner="David", part="knee")
        cyl(f"MZ_Shin_{suffix}", 0.95, 1.25, 6.00,
            (side * X_LEG, 0, 4.30), coll_limbs, blue, segments=16,
            owner="David", part="shin")
        cyl(f"MZ_Ankle_{suffix}", 0.80, 0.80, 0.70,
            (side * X_LEG, 0, 1.35), coll_limbs, gray, segments=12,
            owner="David", part="ankle")
        box(f"MZ_Foot_{suffix}", (2.20, 4.50, 1.30),
            (side * X_LEG, -0.75, 0.70), coll_limbs, blue,
            bevel=0.18, owner="David", part="foot")
        box(f"MZ_Foot_Sole_{suffix}", (2.30, 4.60, 0.25),
            (side * X_LEG, -0.75, 0.125), coll_limbs, black,
            bevel=0.03, owner="David", part="foot")
        box(f"MZ_Foot_ToeCap_{suffix}", (2.00, 0.60, 0.50),
            (side * X_LEG, -2.75, 0.75), coll_limbs, gray,
            bevel=0.08, owner="David", part="foot")


# ---------------------------------------------------------------------------
# Entorno / referencia
# ---------------------------------------------------------------------------
def build_ground(coll, M):
    box("ENV_Ground_Blockout", (120, 120, 0.20), (0, 0, -0.10),
        coll, M["MAT_ENV_Ground"], bevel=0.0, owner="David", part="environment")


def build_scale_reference(coll, M):
    cyl("REF_Human_Body", 0.22, 0.22, 1.30, (8.5, 0, 0.75),
        coll, M["MAT_MZ_Gray"], segments=8, owner="Manuel", part="reference")
    sphere("REF_Human_Head", 0.17, (8.5, 0, 1.60), coll,
           M["MAT_MZ_Gray"], segments=12, rings=6, owner="Manuel",
           part="reference")
    for obj in coll.objects:
        obj.hide_render = True


def build_buildings(coll, M):
    concrete = M["MAT_ENV_Concrete"]
    glass = M["MAT_ENV_Glass"]
    specs = [
        ("ENV_Building_01", (16, 16, 30), (38, 20, 15)),
        ("ENV_Building_02", (14, 14, 26), (-40, 18, 13)),
        ("ENV_Building_03", (12, 12, 18), (36, -18, 9)),
        ("ENV_Building_04", (12, 12, 20), (-34, -22, 10)),
    ]
    for name, size, loc in specs:
        box(name, size, loc, coll, concrete, bevel=0.20,
            owner="David", part="environment")
        # Banda de ventanas simple en la cara frontal (-Y)
        box(f"{name}_Glass", (size[0] * 0.86, 0.25, size[2] * 0.72),
            (loc[0], loc[1] - size[1] * 0.5 - 0.12, loc[2] * 0.98),
            coll, glass, bevel=0.03, owner="David", part="environment")
        # Remate de azotea
        box(f"{name}_Roof", (size[0] * 0.55, size[1] * 0.55, 1.2),
            (loc[0], loc[1], loc[2] + size[2] * 0.5 + 0.6),
            coll, concrete, bevel=0.08, owner="David", part="environment")


# ---------------------------------------------------------------------------
# Camaras / luces / render
# ---------------------------------------------------------------------------
def look_at(obj, target):
    direction = Vector(target) - obj.location
    obj.rotation_euler = direction.to_track_quat("-Z", "Y").to_euler()


def add_camera(name, loc, target, lens=60.0, ortho=None):
    data = bpy.data.cameras.new(name)
    data.lens = lens
    data.sensor_width = 36.0
    if ortho is not None:
        data.type = "ORTHO"
        data.ortho_scale = ortho
        data.sensor_fit = "VERTICAL"
    obj = bpy.data.objects.new(name, data)
    bpy.context.scene.collection.objects.link(obj)
    obj.location = loc
    look_at(obj, target)
    return obj


def add_sun(name, loc, target, energy, color=(1, 1, 1), angle=0.15):
    data = bpy.data.lights.new(name, "SUN")
    data.energy = energy
    data.color = color
    data.angle = angle
    obj = bpy.data.objects.new(name, data)
    bpy.context.scene.collection.objects.link(obj)
    obj.location = loc
    look_at(obj, target)
    return obj


def setup_world(scene, color=(0.018, 0.022, 0.032), strength=1.0):
    world = bpy.data.worlds.new("W_Blockout")
    world.use_nodes = True
    bg = world.node_tree.nodes.get("Background")
    bg.inputs["Color"].default_value = (*color, 1.0)
    bg.inputs["Strength"].default_value = strength
    scene.world = world
    return world


def setup_render(scene, res=(900, 1200), samples=48):
    scene.render.engine = "BLENDER_EEVEE"
    scene.render.resolution_x, scene.render.resolution_y = res
    scene.render.resolution_percentage = 100
    scene.render.image_settings.file_format = "PNG"
    scene.render.image_settings.color_mode = "RGB"
    scene.render.film_transparent = False
    try:
        scene.eevee.taa_render_samples = samples
    except Exception:
        pass
    try:
        scene.eevee.use_raytracing = True
    except Exception:
        pass
    try:
        scene.view_settings.view_transform = "AgX"
        scene.view_settings.look = "AgX - Medium High Contrast"
    except Exception:
        pass


def setup_lights():
    add_sun("LGT_Key", (32, -42, 52), (0, 0, 15), 4.2,
            color=(1.0, 0.95, 0.88), angle=0.12)
    add_sun("LGT_Fill", (-38, -28, 24), (0, 0, 14), 1.6,
            color=(0.68, 0.78, 1.0), angle=0.30)
    add_sun("LGT_FrontFill", (0, -46, 26), (0, 0, 15), 0.9,
            color=(0.92, 0.94, 1.0), angle=0.40)
    add_sun("LGT_Rim", (0, 42, 38), (0, 0, 18), 3.2,
            color=(1.0, 0.86, 0.70), angle=0.20)


def render_to(scene, camera, filepath, res=(900, 1200)):
    scene.camera = camera
    scene.render.resolution_x, scene.render.resolution_y = res
    scene.render.filepath = filepath
    bpy.ops.render.render(write_still=True)
    print("RENDER:", filepath)


# ---------------------------------------------------------------------------
# Guardado / exportacion
# ---------------------------------------------------------------------------
def save_blend(path):
    bpy.ops.wm.save_as_mainfile(filepath=path, check_existing=False)
    print("SAVED:", path)


def export_glb(collection_names, path):
    bpy.ops.object.select_all(action="DESELECT")
    for name in collection_names:
        coll = bpy.data.collections.get(name)
        if not coll:
            continue
        for obj in coll.all_objects:
            if obj.type == "MESH":
                obj.select_set(True)
    bpy.ops.export_scene.gltf(
        filepath=path,
        export_format="GLB",
        use_selection=True,
        export_apply=True,
        export_animations=False,
        export_cameras=False,
        export_lights=False,
    )
    print("EXPORTED:", path)


# ---------------------------------------------------------------------------
# Flujo principal
# ---------------------------------------------------------------------------
def build_blockout_scene():
    scene = reset_scene()
    scene["project"] = "Mazinger Z urbano - Proyecto Final Sistemas Graficos"
    scene["phase"] = "Fase 2 - Blockout de proporciones"
    scene["version"] = "v001"
    scene["units"] = "metros"
    scene["naming"] = "MZ_<Parte>_<Lado> / ENV_<Elemento>_<NN>"

    M = create_materials()

    root = new_collection("MZ_Blockout", "COLOR_04")
    central = child_collection(root, "MZ_Central", "COLOR_01")
    limbs = child_collection(root, "MZ_Extremidades", "COLOR_03")
    env = new_collection("ENV_Blockout", "COLOR_05")
    ref = new_collection("REF", "COLOR_08")
    cam_lights = new_collection("CAM_Lights", "COLOR_06")

    build_character(central, limbs, M)
    build_ground(env, M)
    build_scale_reference(ref, M)

    setup_world(scene)
    setup_render(scene)
    setup_lights()

    cam_front = add_camera("CAM_Front", (0, -80, 15.5), (0, 0, 15.5),
                           ortho=35.0)
    cam_3q = add_camera("CAM_ThreeQuarter", (34, -56, 23), (0, 0, 15.5),
                        lens=65.0)
    # Mover camaras y luces a la coleccion CAM_Lights
    for obj in list(bpy.context.scene.collection.objects):
        if obj.type in {"CAMERA", "LIGHT"}:
            cam_lights.objects.link(obj)
            bpy.context.scene.collection.objects.unlink(obj)

    scene.camera = cam_3q
    return scene, M, central, limbs, env, ref, cam_lights, cam_front, cam_3q


def main():
    # ------------------------------------------------------------------
    # 1. Blockout completo
    # ------------------------------------------------------------------
    (scene, M, central, limbs, env, ref, cam_lights,
     cam_front, cam_3q) = build_blockout_scene()

    save_blend(BLOCKOUT_PATH)
    export_glb(["MZ_Blockout"], GLB_PATH)

    render_to(scene, cam_3q, os.path.join(CAPTURES_DIR, "blockout_3q.png"),
              res=(900, 1200))
    render_to(scene, cam_front, os.path.join(CAPTURES_DIR, "blockout_front.png"),
              res=(900, 1200))

    # ------------------------------------------------------------------
    # 2. Wireframe (solo preview, no se guarda)
    # ------------------------------------------------------------------
    wire_mat = make_material("MAT_Preview_Wire", (0.005, 0.005, 0.005, 1.0),
                             0.0, 1.0)
    env.hide_render = True
    ref.hide_render = True
    for obj in bpy.data.collections["MZ_Blockout"].all_objects:
        if obj.type != "MESH":
            continue
        for mod in list(obj.modifiers):
            if mod.type == "BEVEL":
                mod.show_render = False
                mod.show_viewport = False
        wire = obj.modifiers.new("WirePreview", "WIREFRAME")
        wire.thickness = 0.045
        wire.use_replace = True
        obj.data.materials.clear()
        obj.data.materials.append(wire_mat)

    setup_world(scene, color=(1.0, 1.0, 1.0), strength=1.2)
    for light in [o for o in bpy.data.objects if o.type == "LIGHT"]:
        light.hide_render = True
    add_sun("LGT_Wire", (20, -30, 40), (0, 0, 15), 2.0, angle=0.5)
    render_to(scene, cam_3q,
              os.path.join(CAPTURES_DIR, "blockout_wireframe.png"),
              res=(900, 1200))

    # ------------------------------------------------------------------
    # 3. mz_central.blend (solo partes de Manuel)
    # ------------------------------------------------------------------
    bpy.ops.wm.open_mainfile(filepath=BLOCKOUT_PATH)
    scene = bpy.context.scene
    limb_coll = bpy.data.collections.get("MZ_Extremidades")
    if limb_coll:
        for obj in list(limb_coll.all_objects):
            bpy.data.objects.remove(obj, do_unlink=True)
        bpy.data.collections.remove(limb_coll)
    ref_coll = bpy.data.collections.get("REF")
    if ref_coll:
        for obj in list(ref_coll.all_objects):
            bpy.data.objects.remove(obj, do_unlink=True)
        bpy.data.collections.remove(ref_coll)
    scene["phase"] = "Fase 2 - Central (cabeza, torso, abdomen, cintura)"
    scene["version"] = "v001"
    save_blend(CENTRAL_PATH)

    # ------------------------------------------------------------------
    # 4. materiales.blend (paleta + tablero de muestras)
    # ------------------------------------------------------------------
    scene = reset_scene()
    M2 = create_materials()
    board = new_collection("MAT_Board", "COLOR_02")
    build_ground(board, M2)
    labels = [
        ("MAT_MZ_Red", -8.5), ("MAT_MZ_Black", -5.1),
        ("MAT_MZ_White", -1.7), ("MAT_MZ_Blue", 1.7),
        ("MAT_MZ_Gray", 5.1), ("MAT_MZ_Yellow", 8.5),
    ]
    for i, (mat_name, x) in enumerate(labels):
        cyl(f"MAT_Pedestal_{i+1:02d}", 0.45, 0.45, 2.4, (x, 0, 1.2),
            board, M2["MAT_MZ_Gray"], segments=12, owner="Manuel",
            part="material")
        sphere(f"MAT_Sample_{i+1:02d}", 0.85, (x, 0, 2.9), board,
               M2[mat_name], segments=24, rings=12, owner="Manuel",
               part="material")
        curve = bpy.data.curves.new(name=f"TXT_{mat_name}", type="FONT")
        curve.body = mat_name
        curve.align_x = "CENTER"
        curve.align_y = "CENTER"
        curve.size = 0.26
        curve.extrude = 0.01
        txt = bpy.data.objects.new(f"TXT_{mat_name}", curve)
        board.objects.link(txt)
        txt.location = (x, -0.7, 0.28)
        txt.rotation_euler = (math.radians(90), 0, 0)
        txt.data.materials.append(M2["MAT_MZ_White"])

    setup_world(scene)
    setup_render(scene, res=(1600, 700), samples=32)
    setup_lights()
    cam_mat = add_camera("CAM_Materials", (0, -26, 3.6), (0, 0, 2.6),
                         lens=40.0)
    scene.camera = cam_mat
    save_blend(MATERIALS_PATH)
    render_to(scene, cam_mat,
              os.path.join(CAPTURES_DIR, "materiales_palette.png"),
              res=(1400, 700))

    # ------------------------------------------------------------------
    # 5. escena_maestra.blend (Link del blockout + entorno placeholder)
    # ------------------------------------------------------------------
    scene = reset_scene()
    scene["project"] = "Mazinger Z urbano - Proyecto Final Sistemas Graficos"
    scene["phase"] = "Fase 2 - Escena maestra (blockout)"
    scene["version"] = "v001"
    scene["workflow"] = "Link de mz_blockout_completo.blend; Append solo en copia final"

    # Link de la coleccion MZ_Blockout
    with bpy.data.libraries.load(BLOCKOUT_PATH, link=True) as (data_from, data_to):
        data_to.collections = ["MZ_Blockout"]
    linked = data_to.collections[0]
    scene.collection.children.link(linked)

    # Materiales para el entorno de la escena maestra
    M3 = create_env_materials()
    env = new_collection("ENV_Blockout", "COLOR_05")
    build_ground(env, M3)
    build_buildings(env, M3)

    setup_world(scene)
    setup_render(scene, res=(1280, 800), samples=48)
    setup_lights()
    cam_master = add_camera("CAM_Master", (52, -74, 28), (0, 0, 15),
                            lens=55.0)
    scene.camera = cam_master

    save_blend(MASTER_PATH)
    try:
        bpy.ops.file.make_paths_relative()
        bpy.ops.wm.save_mainfile()
    except Exception as exc:
        print("WARN relative paths:", exc)

    render_to(scene, cam_master,
              os.path.join(CAPTURES_DIR, "escena_maestra_blockout.png"),
              res=(1280, 800))

    print("DONE")


if __name__ == "__main__":
    main()
