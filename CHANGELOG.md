# Changelog

Formato basado en [Keep a Changelog](https://keepachangelog.com/es-ES/1.1.0/).

## [v0.2.0] — 2026-12-08

### Añadido
- **Mazinger completo** a partir de las partes del equipo (`blender/Partes Unidas/`), con piezas separadas y jerarquía bajo `Mazinger_Master`.
- **Pose final:** piernas abiertas 12°, muslos 10° adelante, pantorrillas compensadas (pie plano), antebrazos flexionados 40° y 55°; suelas aplanadas (tenían ~22° de inclinación).
- **Rodillas y codos articulables:** piernas y brazos cortados en muslo/pantorrilla y brazo/antebrazo, con origen en la articulación.
- **Proporciones** ajustadas a la referencia (pecho y placas +25 %, brazos −15 %, antebrazos +20 %, cabeza centrada).
- **Materiales:** 11 de Mazinger (incluye `Mazinger_Azul_Oscuro`, `Ojos_Brillantes`) y 5 de entorno (`Fachada_Procedural`, `Asfalto`, `Acera`, `Suelo_Ciudad`, `ground`).
- **Entorno urbano:** 10 edificios del *Residential Buildings Set*, `Calle`, `Acera_Izq/Der`, `Suelo`; cámara `Camera_Escena`.
- **Humo:** 21 nubes translúcidas (colección `Humo`).
- **Exportación:** `mazinger.glb` (0.74 MB, 11 942 triángulos) y `entorno_urbano.glb` (5.79 MB, 93 888 triángulos).
- **Web Three.js** (`nuevo/web/`): OrbitControls, vista de referencia animada, humo, ojos con bloom, wireframe, raycasting, fachada procedural en shader. Three.js r160 vendorizado.
- Documentación actualizada y nueva en `nuevo/`: documento final, contexto para presentación, checklist contra el enunciado.

- **Textura PBR sencilla:** UV por proyección en caja en las 22 mallas de Mazinger y mapa de rugosidad `T_MZ_Metal_Rugosidad.png` (512×512, generado por código) aplicado a 10 de 11 materiales; `mazinger.glb` se re-exportó con la textura (0.92 MB, 30/30 primitivas con UV).
- **Iluminación atmosférica:** cielo físico (Sky Texture), `Sol`, `Luz_Contraluz` (cálida) y `Luz_Relleno` (fría).
- **Capturas:** `docs/03_Capturas/Final_*.png` (escena y frente de Mazinger en sólido, wireframe y materiales).
- `MazingerEscena_Blockout2.blend` guardado con la textura en ruta relativa (`blender/texturas/`).

### Cambiado
- Escala de referencia: Mazinger pasa de 30 m (blockout inicial) a ≈ 85 m en la escena final.
- Three.js: de 0.187 (planeado) a 0.160 (vendorizado y probado con los módulos usados).

### Eliminado
- Carpetas `exports/`, `web/`, `tools/`, `deliverables/` de la raíz y los archivos `mz_blockout_completo.blend`, `escena_maestra.blend` (sustituidos por la estructura actual).

### Notas
- No se incluye el efecto de explosión: se decidió dejarlo fuera de la entrega.

## [v0.1.0] — 2026-11-29

- Estructura inicial, blockout de proporciones (30 m), paleta de materiales y primer visor web. Ver historial de Git.
