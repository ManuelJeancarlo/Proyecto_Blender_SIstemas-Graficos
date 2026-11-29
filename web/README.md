# Web — Prototipo Three.js

Visor del blockout de Mazinger Z con Three.js y OrbitControls.

## Cómo ejecutar

Desde la raíz del repositorio:

```powershell
python -m http.server 8000
```

Abrir: <http://localhost:8000/web/>

También se puede servir solo la carpeta `web/`:

```powershell
cd web
python -m http.server 8000
```

Abrir: <http://localhost:8000/>

> No abrir `index.html` con doble clic: los módulos ES y el GLB necesitan HTTP.

## Estructura

```text
web/
├─ index.html
├─ css/style.css
├─ js/main.js
├─ lib/three/              Three.js 0.187 vendorizado
│  ├─ three.module.js
│  ├─ three.core.js
│  └─ addons/
│     ├─ controls/OrbitControls.js
│     ├─ loaders/GLTFLoader.js
│     └─ utils/{BufferGeometryUtils,SkeletonUtils}.js
└─ assets/models/mazinger.glb
```

## Controles

| Acción | Resultado |
|---|---|
| Arrastrar | Orbitar |
| Scroll | Zoom |
| Click derecho + arrastrar | Pan |
| Auto-rotar | Activa/desactiva la rotación automática |
| Wireframe | Alterna malla/wireframe |
| Reiniciar vista | Vuelve a la cámara inicial |

## Estado actual

- Carga `mazinger.glb` (blockout v001).
- Ficha técnica: altura, escala, triángulos y objetos.
- Iluminación de estudio, suelo, rejilla y anillo.
- Responsive y respeto por `prefers-reduced-motion`.

## Próximos pasos

1. Cargar también `entorno_urbano.glb`.
2. Raycasting para seleccionar piezas.
3. Toggle de humo.
4. Cámara cinematográfica.
5. Prueba final sirviendo el ZIP descomprimido.
