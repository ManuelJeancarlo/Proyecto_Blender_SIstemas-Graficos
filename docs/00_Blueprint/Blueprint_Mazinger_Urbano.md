# Blueprint — Mazinger Z urbano

**Proyecto:** Mazinger Z urbano: el gigante y la ciudad
**Curso:** Sistemas Gráficos — Semestre II 2026
**Profesor:** Ezequiel Aguilar González
**Equipo:** Manuel Becker · David Rodríguez
**Entrega:** 9 de diciembre de 2026 (Microsoft Teams)
**Estado:** alcance aprobado; blockout de proporciones completado.

---

## 1. Idea

Una escena 3D estática y de estilo **low poly** donde Mazinger Z aparece a escala gigante en un entorno urbano contemporáneo. La composición busca el contraste entre el robot, un edificio icónico y la ciudad, con una atmósfera de destrucción contenida: **humo obligatorio** y **fuego pequeño opcional**.

La escena se exporta a GLB y se presenta en una aplicación web con **Three.js** y **OrbitControls**, pensada para que el usuario recorra el modelo, lo inspeccione y active algunas interacciones básicas.

## 2. Alcance aprobado

Incluido:

- Mazinger Z estático, low poly, junto a un edificio.
- Suelo y entorno urbano sencillo.
- Humo simple obligatorio; fuego pequeño opcional.
- Exportación a `.glb` (`mazinger.glb`, `entorno_urbano.glb`).
- Prototipo Three.js con OrbitControls.
- Informe de 1–2 páginas y video MP4 de evidencia.

Excluido:

- Rig, caminata, combate o físicas complejas.
- Animación del personaje.
- Simulación de humo/fuego con fluidos.

## 3. Elementos 3D

| Elemento | Piezas | Responsable |
|---|---|---|
| Mazinger — parte central | Cabeza, casco, cuernos, rostro, cuello, pecho, placas rojas, abdomen, cintura, pelvis | Manuel |
| Mazinger — extremidades | Hombros, brazos, antebrazos, manos, caderas, muslos, rodillas, espinillas, pies | David |
| Entorno | Suelo, edificios, vialidad, props | David |
| Atmósfera | Humo, fuego opcional | Ambos |
| Materiales | Paleta `MAT_MZ_*` y `MAT_ENV_*` | Manuel |

## 4. Estilo visual

- **Low poly**, aristas limpias, volúmenes legibles.
- Paleta: rojo Mazinger, negro azulado, blanco hueso, azul profundo, gris metálico y amarillo para ojos/acentos.
- Iluminación de estudio con key cálida, fill fría y rim rojo.
- Escala: 1 unidad = 1 metro. Mazinger mide **30 m** hasta el casco (≈31 m con cuernos).

## 5. Referencias

- `docs/02_Referencias/referencia_mazinger_urbano.jfif` — Mazinger gigante junto a la Torre Latinoamericana; referencia de escala, silueta y paleta.
- Captura de Blender del modelo de referencia del curso (proporciones y piezas).
- `docs/00_Blueprint/Enunciado_ProyectoFinal.pdf` — enunciado oficial.
- `docs/00_Blueprint/Instrucciones_Adicionales.txt` — alcance aprobado y flujo colaborativo.

## 6. Flujo de interacción en Three.js

```text
Carga de la página
  └─ Precarga de mazinger.glb + entorno_urbano.glb
       └─ Escena con cámara en 3/4
            ├─ Arrastrar  → orbitar alrededor del robot
            ├─ Scroll     → zoom
            ├─ Click der. → pan
            ├─ Auto-rotar → on/off
            ├─ Wireframe  → on/off
            └─ Reiniciar  → volver a la vista inicial
```

Interacciones previstas para la Fase 3:

- Raycasting para seleccionar piezas y mostrar su nombre.
- Botón para activar/desactivar el humo.
- Cámara cinematográfica opcional.
- Modo comparación blockout / modelo final.

## 7. Entregables y fechas

| Entregable | Formato | Fecha |
|---|---|---|
| Estructura, repo y versiones (P2-02) | GitHub + docs | 29 nov |
| Blockout completo (P2-04) | `.blend` + capturas | 29 nov |
| Cabeza, torso, pecho, abdomen y cintura (P2-05) | `mz_central.blend` | 1 dic |
| Extremidades y entorno | `mz_extremidades.blend`, `entorno_urbano.blend` | 5 dic |
| Materiales, humo y exportación GLB | `.blend`, `.glb` | 7 dic |
| Web Three.js + informe + video | ZIP + MP4 | 9 dic |

## 8. Riesgos

| Riesgo | Mitigación |
|---|---|
| Proporciones inconsistentes entre central y extremidades | Blockout completo como referencia única; mismas unidades y origen. |
| Edición simultánea del mismo `.blend` | Archivos separados + Link en escena maestra. |
| Peso excesivo del GLB | Low poly, sin subdivisiones, texturas 1024, exportar solo lo necesario. |
| El visor no carga en otra computadora | Servidor local, rutas relativas, Three.js vendorizado y prueba en el ZIP descomprimido. |
| Tiempo | Priorizar alcance aprobado: robot + edificio + humo; fuego y extras al final. |
