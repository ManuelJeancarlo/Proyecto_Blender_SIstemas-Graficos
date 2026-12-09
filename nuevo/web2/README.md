# Proyecto Final — Sistemas Gráficos (II Semestre 2026)
**Profesor:** Ezequiel Aguilar González  
**Escena:** Mazinger Z — Defensa en la Ciudad (Blender + Three.js)

## Estructura de Carpetas del Paquete de Entrega

```text
ProyectoFinal_MazingerZ/
├── blender/                  <- Coloca aquí tus archivos .blend finales
├── assets/
│   ├── models/
│   │   └── mazinger_escena.glb   <- Coloca aquí tu archivo .glb exportado desde Blender
│   └── textures/             <- Texturas externas optimizadas (si no van embebidas en el .glb)
├── src/
│   ├── index.html            <- Punto de entrada de la aplicación web
│   ├── css/
│   │   └── styles.css        <- Estilos de la interfaz HUD y controles
│   └── js/
│       ├── config.js         <- Configuración de ruta del .glb, cámaras y luces
│       ├── materials.js      <- Shaders procedurales (Fachada_Procedural, Ojos_Brillantes, Fuego de Pecho)
│       ├── effects.js        <- Partículas de humo atmosférico y señalización vial
│       └── main.js           <- Escena principal, OrbitControls, Raycasting y animaciones
├── docs/                     <- Coloca aquí tu Blueprint, Informes de Progreso, Documento Final (máx. 5 págs.) y Video (máx. 3 min.)
└── README.md
```

## Cómo ejecutar la aplicación web localmente

1. Copia tu archivo `.glb` exportado desde Blender dentro de `assets/models/` con el nombre exacto:
   `mazinger_escena.glb` *(o actualiza `modelPath` en `src/js/config.js`)*.
2. Abre la carpeta `ProyectoFinal_MazingerZ` en **VS Code**.
3. Inicia **Live Server** sobre `src/index.html` (o ejecuta `npx serve .` / `python -m http.server 8080` desde la raíz y abre `http://localhost:8080/src/`).
   > **Nota:** No abras `index.html` con doble clic (`file://`), ya que los navegadores bloquean la carga de módulos ES6 y archivos `.glb` externos por política CORS.

## Checklist de Cumplimiento (Rúbrica Fase 3)
- [x] **Carga externa glTF/GLB:** `GLTFLoader` con barra de progreso y manejo de errores.
- [x] **Código modular y comentado:** Separado en `index.html`, `styles.css`, `config.js`, `materials.js`, `effects.js` y `main.js`.
- [x] **Controles de cámara:** `OrbitControls` con amortiguación + 4 vistas preestablecidas (botones y teclas `1`–`4`).
- [x] **Interactividad avanzada:** Selección por `Raycasting` con resaltado emisivo, inspector de coordenadas/materiales y activación de animaciones articuladas (`Puño Cohete`, `Fuego de Pecho`, `Acople Pilder`).
- [x] **Iluminación y Post-procesado:** Luz hemisférica, luz direccional con sombras `PCFSoftShadowMap`, 3 presets atmosféricos y `UnrealBloomPass` regulable.
