# Blueprint — Mazinger Z urbano

**Curso:** Sistemas Gráficos — II-2026 · **Profesor:** Ezequiel Aguilar González
**Equipo:** Manuel Becker · David Rodríguez · **Entrega:** 9-dic-2026 (Teams)
**Estado:** alcance cumplido; falta el video.

## 1. Idea

Mazinger Z a escala gigante en una avenida urbana, entre edificios, con humo y ojos brillantes. La referencia es una imagen de Mazinger junto a una torre icónica: el contraste de escala es la narrativa. La escena se publica en la web con Three.js para que el usuario la recorra con OrbitControls y la inspeccione pieza por pieza.

## 2. Alcance

**Incluido (y realizado):** Mazinger estático con pose (piernas abiertas, rodillas y codos flexionados), 10 edificios, calle, aceras y suelo, humo simple, ojos emisivos, GLB y web con interactividad.
**Excluido:** rig, caminata, combate, físicas y simulación de fluidos. (No se incluyen explosiones.)

## 3. Elementos 3D

| Elemento | Detalle |
|---|---|
| Mazinger | 22 mallas · 11 942 triángulos · 11 materiales · UV y mapa de rugosidad |
| Entorno | 14 mallas (10 edificios + calle + 2 aceras + suelo) · 93 888 triángulos · 5 materiales |
| Atmósfera | 21 nubes de humo (Blender) / sprites animados (web) |
| Cámara y luz | `Camera_Escena` (35 mm, 4:5), `Sol` |

## 4. Estilo visual

Paleta de Mazinger (negro, blanco, rojo, azul oscuro, gris metálico, amarillo en cuernos/ojos) con acabado metálico cepillado, fachadas de vidrio y concreto, cielo físico, sol cálido, contraluz y bruma. Escala: 1 unidad = 1 m; Mazinger ≈ 85 m, torre principal 105 m.

## 5. Referencias

Imágenes en `docs/02_Referencias/` y `blender/referencias/`: Mazinger junto a la torre (escala, composición, paleta), la figura low poly de referencia (proporciones y colores) y avances del modelado.

## 6. Interacción en Three.js

```text
Carga (progreso) → cámara de referencia fija (misma que Blender)
 ├─ Arrastrar / rueda / clic derecho → OrbitControls (límites y amortiguación)
 ├─ Vista de referencia → animación de regreso
 ├─ Auto-rotar · Wireframe · Humo · Ojos brillantes → casillas
 └─ Clic en una pieza → raycasting: caja resaltada + nombre, triángulos y material
```

## 7. Entregables

| Entregable | Estado |
|---|---|
| `.blend` finales | ✅ `blender/` |
| `mazinger.glb` y `entorno_urbano.glb` | ✅ `nuevo/exports/models/` |
| Web Three.js | ✅ `nuevo/web/` |
| Documento final | ✅ `docs/01_Informes/Documento_Final.md` |
| Video (máx. 3 min) | ⏳ último paso |

## 8. Riesgos y estado

| Riesgo | Estado |
|---|---|
| Proporciones inconsistentes entre partes | Resuelto: ajuste de pecho, brazos, antebrazos y cabeza |
| Pies inclinados | Resuelto: suelas aplanadas |
| Texturas del set de edificios ausentes | Resuelto con material procedural |
| El visor no carga en otro equipo | Mitigado: Three.js vendorizado, rutas relativas; probar el ZIP descomprimido |
| Peso del entorno (≈ 94 k triángulos) | Aceptable para web; se puede reducir si hace falta |
