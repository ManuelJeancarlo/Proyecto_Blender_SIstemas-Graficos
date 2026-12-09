# Nomenclatura del proyecto (estado real)

La convención inicial (`MZ_*`, `ENV_*`, `MAT_*`) quedó solo como guía. El modelo final usa **nombres descriptivos en español**, que son los que reconocen la exportación y la web.

## Objetos de Mazinger

| Zona | Objetos |
|---|---|
| Raíz | `Mazinger_Master` (escala y posición), `Mazinger_Torso_Cabeza_ROOT` |
| Torso | `Pecho`, `Placa_Roja_Izq`, `Placa_Roja_Der`, `Abdomen`, `Cintura_Pelvis` |
| Cabeza | `Rostro_Mandibula`, `Ojos`, `Cuello`, `Corona_U`, `Cuernos_Laterales`, `Pilder_Fuselaje`, `Pilder_Cupula`, `Pilder_Turbinas`, `Pilder_Aleta` |
| Brazos | `Brazo_Izq` → `Antebrazo_Izq` · `Brazo_Der` → `Antebrazo_Der` |
| Piernas | `Muslo_Izq` → `Pantorrilla_Izq` · `Muslo_Der` → `Pantorrilla_Der` |

- `_Izq` = izquierda del personaje (+X en Blender, mirando hacia −Y); `_Der` = derecha (−X).
- La pieza inferior es hija de la superior (la pantorrilla sigue al muslo).
- Esta división existe solo en la escena final; `Partes Unidas/MazingerFinalV2.blend` conserva `Brazo_*` y `Pierna_*` de una pieza.

## Entorno y escena

`Residential Buildings 001–010`, `Calle`, `Acera_Izq`, `Acera_Der`, `Suelo`, `Humo_00…Humo_20`, `Camera_Escena`, `Sol`, `Luz_Contraluz`, `Luz_Relleno`.

## Materiales

| Material | Uso |
|---|---|
| `Mazinger_Negro` | Hombros, pecho, pelvis |
| `Mazinger_Blanco` | Abdomen, brazos superiores |
| `Mazinger_Rojo` / `Rojo_Pilder` | Placas del pecho / cabeza |
| `Mazinger_Azul_Oscuro` | Antebrazos, puños, pantorrillas |
| `Azul_Rostro` / `Cristal_Azul` | Rostro / cúpula |
| `Gris_Metal` | Muslos |
| `Negro_Rejillas` | Rejilla de la boca |
| `Amarillo_Ojos_Cuernos` | Cuernos laterales |
| `Ojos_Brillantes` | Ojos (emisivo) |
| `Fachada_Procedural` · `ground` | Edificios |
| `Asfalto` · `Acera` · `Suelo_Ciudad` | Calle, aceras, suelo |
| `Humo` | Nubes de humo |
| `T_MZ_Metal_Rugosidad` (imagen) | Mapa de rugosidad aplicado a 10 materiales de Mazinger |

> `Fachada_Procedural` y `Ojos_Brillantes` se reconocen por nombre en `web/js/main.js`: no renombrar.

## Archivos

```text
blender/blockout/MazingerEscena_Blockout2.blend     escena final
blender/Partes Unidas/MazingerFinalV2.blend         Mazinger sin entorno
blender/texturas/T_MZ_Metal_Rugosidad.png           textura (512×512)
nuevo/exports/models/mazinger.glb · entorno_urbano.glb
nuevo/web/assets/models/mazinger.glb · entorno_urbano.glb
```

Archivos servidos por web: sin espacios, sin acentos y en minúsculas.

## Versiones

Historial en commits y tags. Propuesta: `v0.1.0` blockout · `v0.2.0` modelo, entorno, GLB y web (08-dic-2026).
