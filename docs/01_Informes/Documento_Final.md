# Mazinger Z urbano — Documento final

**Proyecto Final · Sistemas Gráficos · II Semestre 2026**
**Profesor:** Ezequiel Aguilar González · **Equipo:** Manuel Becker · David Rodríguez
**Fecha:** 8 de diciembre de 2026

---

## 1. Introducción

*Mazinger Z urbano* es una escena 3D de un Mazinger Z gigante de pie en una avenida, rodeado de edificios, con humo y ojos brillantes. Se modeló y compuso en Blender 5.2 LTS y se publicó en una aplicación web con Three.js, donde el usuario puede orbitar la escena, activar o desactivar efectos y seleccionar piezas.

El objetivo fue aplicar el flujo completo del curso: planificar, modelar, texturizar, iluminar, optimizar, exportar a glTF/GLB e integrar en el navegador con interactividad. El alcance aprobado fue una escena estática (sin rig, caminata ni físicas), a la que se añadió una pose con rodillas y codos flexionados. La inspiración visual fue una imagen de Mazinger junto a una torre icónica: escala gigante, ángulo aéreo y ciudad como fondo.

## 2. Diseño y desarrollo en Blender

**Modelado por partes.** Cada integrante modeló sus piezas en archivos separados (torso y cabeza, antebrazos, piernas), que se unieron en un solo modelo conservando **objetos independientes** (no una malla única), bajo un empty `Mazinger_Master` que controla escala y posición. El resultado son 22 mallas y 11 942 triángulos.

**Articulaciones.** Brazos y piernas eran piezas rígidas. Se cortaron en brazo/antebrazo y muslo/pantorrilla, cerrando los cortes con caras y colocando el origen de cada pieza inferior en el codo o la rodilla. Cada pieza inferior es hija de la superior, de modo que girar el muslo arrastra la pantorrilla.

**Pose y proporciones.** Se contrastó el modelo con la referencia: las piernas ya ocupaban ≈ 56 % de la altura (54 % en la imagen), pero los hombros eran estrechos y los brazos largos. Se ensanchó el pecho y las placas (+25 %), se acortaron los brazos (−15 %), se engrosaron los antebrazos (+20 %) y se centró la cabeza, que estaba desplazada ≈ 0.7 m. La pose abre las piernas 12°, adelanta los muslos 10° y compensa las pantorrillas para mantener el pie plano; los antebrazos se flexionan 40° y 55°. Las suelas, que tenían ≈ 22° de inclinación, se aplanaron al mismo nivel para apoyar en la calle.

**Materiales y textura.** Se usan materiales Principled con color base por zona y una textura PBR sencilla: negro (hombros, pecho, pelvis), blanco (abdomen, brazos), rojo (placas), azul oscuro (antebrazos, puños, pantorrillas), gris metálico (muslos) y un material emisivo para los ojos (`Ojos_Brillantes`, fuerza 12). Los materiales se asignan por caras dentro de cada objeto (por ejemplo, el brazo tiene hombro negro, brazo blanco y antebrazo azul). A las 22 mallas se les generó un mapa UV (proyección en caja) y se creó un mapa de rugosidad de 512×512 px (`T_MZ_Metal_Rugosidad.png`, metal cepillado sin costuras, generado por código) que se aplica a 10 de los 11 materiales, todos menos los ojos, para que la superficie metálica varíe en vez de verse uniforme.

**Entorno.** Se importaron 10 edificios del *Residential Buildings Set* (18–105 m) y se colocaron a ambos lados de una calle de 50 m con aceras y suelo. El edificio más alto queda junto al puño derecho, como en la referencia. Las texturas originales del set no estaban disponibles, así que se creó un material procedural (`Fachada_Procedural`): una rejilla de ventanas generada con nodos a partir de las coordenadas del objeto, con vidrio más brillante y metálico que el concreto de las paredes.

**Humo, cámara y luz.** El humo son 21 esferas translúcidas agrupadas en la colección `Humo`, junto a los pies, en la calle y en dos columnas laterales. La cámara `Camera_Escena` (35 mm, formato vertical 4:5) reproduce el encuadre aéreo de la referencia. La iluminación combina un cielo físico (*Sky Texture*), la luz solar `Sol`, un contraluz cálido (`Luz_Contraluz`) y un relleno frío (`Luz_Relleno`) para un ambiente de atardecer con bruma.

## 3. Optimización y exportación

Se eligió **glTF 2.0 en formato GLB** por ser el estándar para web: un solo archivo binario por modelo, carga eficiente, materiales PBR y compatibilidad directa con `GLTFLoader` de Three.js.

Se exportan dos archivos desde la misma escena, conservando las posiciones:

| Archivo | Contenido | Tamaño | Triángulos |
|---|---|---|---|
| `mazinger.glb` | 22 mallas de Mazinger (incluye la textura de rugosidad) | 0.92 MB | 11 942 |
| `entorno_urbano.glb` | 10 edificios, calle, aceras, suelo | 5.79 MB | 93 888 |

Medidas de optimización: modificadores aplicados en la exportación (espejo, solidify, bisel), escalas aplicadas a las mallas, normales corregidas tras espejar, sin cámaras ni luces dentro del GLB, y un número de materiales reducido (16 en total). Los materiales procedurales y el emisivo no viajan en glTF, por lo que se recrean en Three.js por nombre. El humo no se exporta: se genera en la web con sprites, que es más ligero que geometría.

## 4. Desarrollo en Three.js

**Estructura.** Proyecto estático servible con cualquier servidor local:

```text
web/
├─ index.html          (panel de controles, import map)
├─ css/style.css
├─ js/main.js          (escena, carga, interacción, bucle)
├─ lib/three/          (Three.js r160 vendorizado, funciona sin internet)
└─ assets/models/      (mazinger.glb, entorno_urbano.glb)
```

**Carga.** `GLTFLoader` carga los dos GLB en paralelo con barra de progreso; al terminar se sustituyen por nombre los materiales `Fachada_Procedural` y `Ojos_Brillantes`, se activan sombras y se añaden las líneas de la calle.

**Cámara y luces.** Una `PerspectiveCamera` reproduce la cámara de Blender (posición, objetivo y campo de visión de 54.9°); el campo de visión se ajusta si la pantalla es más estrecha que 4:5 para mantener el encuadre. La iluminación combina una `HemisphereLight` (cielo y suelo) con una `DirectionalLight` solar con sombras suaves (mapa de 2048 px), niebla exponencial para la bruma y *tone mapping* ACES.

**Efectos.** El humo son sprites con una textura radial generada en un `canvas`: cada nube sube, crece y se desvanece en bucle. Los ojos usan un material emisivo y un pase `UnrealBloomPass` de `EffectComposer` para el resplandor. La fachada de los edificios se reproduce con un shader inyectado en `MeshStandardMaterial` (`onBeforeCompile`) que genera la rejilla de ventanas desde las coordenadas locales.

**Interacción.** `OrbitControls` con amortiguación y límites (distancia mínima y máxima, sin bajar de la calle). Botón «Vista de referencia» que devuelve la cámara con una animación suave a la vista de la imagen. Casillas para auto-rotación, wireframe, humo y ojos brillantes. Selección por **raycasting**: al hacer clic en una pieza se resalta con un `BoxHelper` y se muestran su nombre, triángulos y material; un clic corto se distingue de un arrastre.

**Rendimiento.** El entorno concentra ≈ 94 mil triángulos y el personaje ≈ 12 mil; con un solo pase de sombras y 21 sprites, la escena es ligera para un equipo con GPU integrada. Se limita el *pixel ratio* a 2, se evita geometría para el humo y se usan materiales compartidos. Si hiciera falta bajar más el costo, el primer candidato es simplificar los edificios.

## 5. Conclusiones y aprendizajes

- Dividir un modelo en piezas independientes con jerarquía (origen en las articulaciones) permitió posar el personaje y corregir proporciones sin rehacer geometría.
- Comparar con la referencia mediante medidas (altura, anchos, ángulos) fue más efectivo que ajustar «a ojo».
- Los materiales procedurales y emisivos de Blender no se exportan a glTF; resolverlo en Three.js por nombre exigió coordinar nombres entre ambas herramientas.
- Vendorizar Three.js y usar rutas relativas hace la entrega portátil, aunque exige un servidor local por el uso de módulos ES.

**Limitaciones.** La texturización es sencilla (un solo mapa de rugosidad; no hay mapas de color ni normales), no hay animación de personaje (fuera del alcance aprobado) y la web aún debe probarse en equipos distintos al de desarrollo.

## 6. Bibliografía y recursos

- Blender Foundation. *Blender 5.2 Reference Manual*. https://docs.blender.org
- three.js authors. *three.js documentation* (r160): `GLTFLoader`, `OrbitControls`, `EffectComposer`, `Raycaster`. https://threejs.org/docs
- Khronos Group. *glTF 2.0 Specification*. https://registry.khronos.org/glTF
- Material del curso Sistemas Gráficos y enunciado del Proyecto Final (Prof. E. Aguilar González).
- Mazinger Z — Go Nagai / Dynamic Planning (uso académico). *Residential Buildings Set* (autor y licencia por confirmar).
