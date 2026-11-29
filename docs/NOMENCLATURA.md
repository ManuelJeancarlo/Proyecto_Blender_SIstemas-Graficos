# Nomenclatura del proyecto

Convención basada en la guía del curso y en los ejemplos dados por el profesor:

```text
MZ_Head_Helmet
MZ_Forearm_L / MZ_Forearm_R
ENV_Building_01
MAT_MZ_Red
T_MZ_Body_BaseColor_1024.png
```

## 1. Prefijos

| Prefijo | Uso | Ejemplo |
|---|---|---|
| `MZ_` | Personaje Mazinger | `MZ_Torso_Chest` |
| `ENV_` | Entorno urbano | `ENV_Building_01` |
| `MAT_` | Materiales | `MAT_MZ_Red` |
| `T_` | Texturas | `T_MZ_Body_BaseColor_1024.png` |
| `CAM_` | Cámaras | `CAM_ThreeQuarter` |
| `LGT_` | Luces | `LGT_Key` |
| `REF_` | Referencias de escala | `REF_Human_Body` |
| `TXT_` | Textos y etiquetas del tablero de materiales | `TXT_MAT_MZ_Red` |

## 2. Partes del personaje

```text
MZ_Head_Helmet
MZ_Head_Face
MZ_Head_Horn_L / MZ_Head_Horn_R
MZ_Head_Crest
MZ_Head_Eye_L / MZ_Head_Eye_R
MZ_Head_MouthGrille
MZ_Neck
MZ_Torso_Chest
MZ_Torso_ChestPlate_L / MZ_Torso_ChestPlate_R
MZ_Torso_Abdomen_01..03
MZ_Waist
MZ_Waist_Crotch
MZ_Pelvis
MZ_Shoulder_L / MZ_Shoulder_R
MZ_UpperArm_L / MZ_UpperArm_R
MZ_Forearm_L / MZ_Forearm_R
MZ_Hand_L / MZ_Hand_R
MZ_Thigh_L / MZ_Thigh_R
MZ_Knee_L / MZ_Knee_R
MZ_Shin_L / MZ_Shin_R
MZ_Foot_L / MZ_Foot_R
```

Reglas:

- `_L` = izquierda del personaje (+X en Blender, mirando hacia −Y).
- `_R` = derecha del personaje (−X).
- Sufijos numéricos de dos dígitos para series: `_01`, `_02`, …, `_10`.
- Un objeto = una pieza lógica. Las piezas pequeñas que se mueven juntas pueden compartir malla (por ejemplo, la rejilla de la boca).

## 3. Entorno

```text
ENV_Ground
ENV_Building_01
ENV_Building_02
ENV_Road_01
ENV_Prop_Smoke_01
ENV_Prop_Fire_01
```

## 4. Materiales

| Material | Uso | Color base aproximado |
|---|---|---|
| `MAT_MZ_Red` | Pecho, cuernos, cinturón, crotch | `#9E0A12` |
| `MAT_MZ_Black` | Torso, hombreras, manos, pelvis | `#050507` |
| `MAT_MZ_White` | Abdomen, brazos, muslos | `#C7C9C7` |
| `MAT_MZ_Blue` | Antebrazos, espinillas, pies | `#0A2A6B` |
| `MAT_MZ_Gray` | Cuello, articulaciones, detalles | `#383B40` |
| `MAT_MZ_Yellow` | Acentos | `#F29E05` |
| `MAT_MZ_Eye` | Ojos emisivos | Naranja emisivo |

Los materiales deben tener **Fake User** en `materiales.blend` para que no se pierdan al guardar.

## 5. Texturas

```text
T_MZ_Body_BaseColor_1024.png
T_MZ_Body_Roughness_1024.png
T_MZ_Body_Metallic_1024.png
T_MZ_Body_Normal_1024.png
T_ENV_Concrete_BaseColor_1024.png
```

- Prefijo `T_`, sujeto, mapa y resolución.
- Potencias de dos: 512, 1024, 2048.
- Formato PNG para mapas con alfa; JPG para base color sin alfa si se busca peso.
- Rutas relativas dentro de `web/assets/textures/` o `blender/textures/`.

## 6. Archivos

```text
blender/central/mz_central.blend
blender/extremidades/mz_extremidades.blend
blender/entorno/entorno_urbano.blend
blender/materiales.blend
blender/escena_maestra.blend
exports/models/mazinger.glb
exports/models/entorno_urbano.glb
web/assets/models/mazinger.glb
web/assets/models/entorno_urbano.glb
```

Sin espacios, sin acentos y en minúsculas para los archivos que se sirven por web.

## 7. Versiones

- La versión vive en el commit/tag, no en el nombre del archivo de producción.
- Propiedad personalizada de escena: `version = "v001"`.
- Historial sugerido: `v001` blockout, `v002` modelado central, `v003` extremidades, `v004` materiales, `v005` exportación y web.
