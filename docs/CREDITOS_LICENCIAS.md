# Créditos y licencias

**Proyecto:** Mazinger Z urbano — Proyecto Final de Sistemas Gráficos
**Equipo:** Manuel Becker · David Rodríguez
**Curso:** Sistemas Gráficos, II Semestre 2026
**Profesor:** Ezequiel Aguilar González
**Entrega:** 9 de diciembre de 2026

---

## 1. Personaje

**Mazinger Z** y elementos derivados (Mazinkaiser) son creación de **Go Nagai**.
Derechos administrados por **Dynamic Planning / Dynamic Production**.

Este proyecto es un **trabajo académico sin fines comerciales**. El modelo 3D es una
interpretación propia de bajo poligonaje realizada para el curso; no se distribuye
como asset comercial ni se reclama autoría sobre el diseño del personaje.

## 2. Software utilizado

| Herramienta | Versión | Licencia | Uso |
|---|---|---|---|
| Blender | 5.2 LTS | GPL v2+ | Modelado, materiales, render y exportación GLB |
| Three.js | 0.187.0 | MIT | Visor web y OrbitControls |
| Python (http.server) | 3.x | PSF License | Servidor local para probar el visor |
| Git / GitHub | — | GPL v2 / ToS | Control de versiones y repositorio |

### Three.js

```text
Copyright © 2010-2026 three.js authors
Licencia MIT — https://github.com/mrdoob/three.js/blob/dev/LICENSE
```

Los archivos vendorizados en `web/lib/three/` conservan su cabecera de licencia
original. No se modificaron.

## 3. Recursos gráficos

| Recurso | Origen | Licencia / uso |
|---|---|---|
| `docs/02_Referencias/referencia_mazinger_urbano.jfif` | Imagen de referencia encontrada en internet (robot gigante junto a un rascacielos) | Uso académico, únicamente como referencia visual. **No se incluye en el ZIP de entrega como asset.** |
| Captura del modelo de referencia del curso | Material del curso, compartido por el profesor | Uso académico interno. |
| Tipografías del visor | Fuentes del sistema (Segoe UI, Consolas) | Sin archivos de fuente incluidos. |
| Geometría, materiales y texturas del proyecto | Producción propia del equipo | Autoría del equipo. |

> **Pendiente antes de la entrega:** si se identifica al autor de la imagen de
> referencia, agregar aquí el crédito correspondiente (nombre y enlace). Si no se
> logra identificar, se mantiene como referencia de uso académico y se excluye del ZIP.

## 4. Contenido de terceros en el repositorio

```text
web/lib/three/three.module.js              MIT (three.js authors)
web/lib/three/three.core.js                MIT (three.js authors)
web/lib/three/addons/controls/OrbitControls.js      MIT (three.js authors)
web/lib/three/addons/loaders/GLTFLoader.js          MIT (three.js authors)
web/lib/three/addons/utils/BufferGeometryUtils.js   MIT (three.js authors)
web/lib/three/addons/utils/SkeletonUtils.js         MIT (three.js authors)
docs/00_Blueprint/Enunciado_ProyectoFinal.pdf       Documento del curso
docs/00_Blueprint/Instrucciones_Adicionales.txt     Documento del curso
```

## 5. Declaración de autoría

El blockout, los materiales, los scripts de generación, el visor web, la
documentación y las capturas fueron producidos por **Manuel Becker** y
**David Rodríguez** para el Proyecto Final de Sistemas Gráficos.

Las herramientas y librerías de terceros se usan bajo sus licencias respectivas y
se acreditan en este documento.
