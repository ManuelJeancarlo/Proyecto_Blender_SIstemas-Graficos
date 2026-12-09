# Créditos y licencias

**Proyecto:** Mazinger Z urbano — Proyecto Final de Sistemas Gráficos
**Equipo:** Manuel Becker · David Rodríguez · **Profesor:** Ezequiel Aguilar González
**Entrega:** 9 de diciembre de 2026

## 1. Personaje

**Mazinger Z** es creación de **Go Nagai** (Dynamic Planning). Trabajo académico sin fines comerciales; el modelo es una interpretación propia de bajo poligonaje. No se reclama autoría sobre el diseño del personaje.

## 2. Software

| Herramienta | Versión | Licencia | Uso |
|---|---|---|---|
| Blender | 5.2 LTS | GPL v2+ | Modelado, materiales, escena y exportación GLB |
| Three.js | r160 (0.160.0) | MIT | Visor web, OrbitControls, GLTFLoader, bloom |
| Python (`http.server`) | 3.x | PSF | Servidor local |
| Git / GitHub | — | — | Control de versiones |

Three.js está vendorizado en `nuevo/web/lib/three/` (incluye su `LICENSE`). Copyright © 2010-2023 three.js authors, licencia MIT.

## 3. Recursos de terceros

| Recurso | Origen | Licencia / uso |
|---|---|---|
| *Residential Buildings Set* (`blender/Assets para Entorno/`) | Set de edificios incluido en el repositorio | **Pendiente:** confirmar autor y licencia antes de la entrega |
| Imágenes de referencia (`docs/02_Referencias/`, `blender/referencias/`) | Encontradas en internet / material del curso | Uso académico, solo como referencia visual; no se distribuyen como assets |
| Tipografías de la web | Fuentes del sistema (Segoe UI, Consolas) | Sin archivos de fuente |

> Las texturas originales del set de edificios no se incluyeron; se sustituyeron por un material procedural propio (`Fachada_Procedural`).

## 4. Autoría del equipo

Modelo y escena de Mazinger, materiales, pose, humo, GLB exportados, aplicación web, textura de rugosidad (generada por código) y documentación fueron producidos por **Manuel Becker** y **David Rodríguez**.
