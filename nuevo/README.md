# nuevo/ — entregables de la versión final

Esta carpeta agrupa lo generado en la actualización final. Los `.md` del proyecto ya están actualizados en sus carpetas de siempre (`README.md`, `CHANGELOG.md`, `blender/`, `docs/`).

| Carpeta | Contenido |
|---|---|
| `web/` | Aplicación Three.js completa: `index.html`, `css/`, `js/`, `lib/three/` (r160), `assets/models/`. Ver `web/README.md`. |
| `exports/models/` | `mazinger.glb` (0.92 MB) y `entorno_urbano.glb` (5.79 MB), copias de los de `web/assets/models/`. |

Ejecutar: `cd nuevo\web` → `python -m http.server 8000` → <http://localhost:8000/>.
