# Assets para el entorno

| Archivo | Uso |
|---|---|
| `00 Residential Buildings Set Array.blend` | **Usado.** 10 edificios (`Residential Buildings 001–010`) importados a la escena |
| `01 Residential Buildings Set.blend`, `02 … BI Version.blend`, `03 … Blender Game Engine Version.blend`, `04 … Cycles Version.blend` | Variantes del mismo set (no usadas) |

## Cómo se usaron

Se importaron los 10 edificios con *Append* y se colocaron a ambos lados de la calle (x = ±33 m). Los materiales originales dependían de imágenes que no estaban en el repositorio (`building_col_3.jpg`, `AussenWand_C.jpg`…), así que se sustituyó el material `hotel_glas` por **`Fachada_Procedural`** (ventanas por nodos) y se oscureció `ground`. En la web esta fachada se reproduce con un shader.

| Edificio | Alto aprox. |
|---|---|
| 010 | 105 m (torre junto al puño derecho) |
| 009 / 008 / 007 | 87 / 72 / 69 m |
| 006 / 005 / 004 | 47 / 40 / 36 m |
| 003 / 002 / 001 | 29 / 22 / 18 m |

## Pendiente

Confirmar autor y licencia del *Residential Buildings Set* y añadirlo a `docs/CREDITOS_LICENCIAS.md`.
