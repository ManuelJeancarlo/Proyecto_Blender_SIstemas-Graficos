# Web — visor Three.js

Aplicación estática (HTML + CSS + JS) que carga `assets/models/mazinger.glb` y `assets/models/entorno_urbano.glb`.

## Ejecutar

```powershell
cd nuevo\web
python -m http.server 8000
```

Abrir <http://localhost:8000/>, o hacer doble clic en `iniciar_servidor.bat`.

> No abrir `index.html` con doble clic: los módulos ES y los GLB necesitan un servidor HTTP.

## Archivos

| Ruta | Contenido |
|---|---|
| `index.html` | Panel de controles e import map |
| `css/style.css` | Estilos |
| `js/main.js` | Escena, carga, humo, ojos, interacción y bucle |
| `lib/three/` | Three.js r160 vendorizado (MIT), sin necesidad de internet |
| `assets/models/` | GLB exportados desde Blender |

## Controles

Arrastrar: orbitar · Rueda: zoom · Clic derecho: desplazar · Clic en pieza: información · Botón «Vista de referencia»: vuelve a la cámara de la imagen · Casillas: auto-rotar, wireframe, humo, ojos.

## Actualizar los modelos

Exportar desde `MazingerEscena_Blockout2.blend` (solo seleccionados, *Apply Modifiers*) y reemplazar los GLB de `assets/models/`. No renombrar `Fachada_Procedural` ni `Ojos_Brillantes`: el código los reconoce por nombre.
