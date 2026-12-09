# Blender

Archivos fuente del proyecto. **Blender 5.2 LTS**, unidades métricas (1 unidad = 1 m).

## Archivos

| Archivo | Contenido | Uso |
|---|---|---|
| `blockout/MazingerEscena_Blockout2.blend` | Mazinger + 10 edificios + calle + humo + cámara | **Escena final** (origen de los GLB) |
| `blockout/MazingerEscena_Blockout.blend` | Versión anterior de la escena | Respaldo |
| `Partes Unidas/MazingerFinalV2.blend` | Mazinger completo (miembros de una sola pieza) con materiales | Modelo sin entorno |
| `Partes Unidas/MazingerFinal.blend` | Primera unión de las partes | Respaldo |
| `extremidades/` | `Torso.blend`, `Cabeza Mazinger WIP.blend`, `MZ_Forearm_L_R.blend`, `MZ_Piernas_L_R.blend` | Partes originales del equipo |
| `Assets para Entorno/` | *Residential Buildings Set* y variantes | Edificios (assets de terceros) |
| `materiales.blend` | Paleta inicial (`MAT_MZ_*`, `MAT_ENV_*`) | Referencia de colores; en la escena final los nombres son `Mazinger_*` |
| `referencias/` | Imágenes de referencia y avances | Consulta |
| `texturas/T_MZ_Metal_Rugosidad.png` | Mapa de rugosidad 512×512 (metal cepillado) | Aplicado a 10 materiales de Mazinger (ruta relativa) |

## Colecciones de la escena final

```text
Collection        Mazinger_Master y todas sus piezas
Edificios         Residential Buildings 001–010
Escenario         Calle, Acera_Izq, Acera_Der, Suelo
Humo              Humo_00 … Humo_20
(sueltos)         Camera_Escena, Sol, Luz_Contraluz, Luz_Relleno (+ cielo físico en World)
```

## Jerarquía de Mazinger

```text
Mazinger_Master (escala 9.05, posición en la calle)
├─ Mazinger_Torso_Cabeza_ROOT → Pecho, Abdomen, Cintura_Pelvis, Placa_Roja_Izq/Der
├─ Cabeza: Rostro_Mandibula, Ojos, Cuello, Corona_U, Cuernos_Laterales, Pilder_*
├─ Muslo_Izq → Pantorrilla_Izq          Muslo_Der → Pantorrilla_Der
└─ Brazo_Izq → Antebrazo_Izq            Brazo_Der → Antebrazo_Der
```

## Reglas

- No cambiar los nombres de los objetos: la exportación y la web dependen de ellos (`Fachada_Procedural` y `Ojos_Brillantes` se reconocen por nombre).
- Mover o escalar Mazinger solo con `Mazinger_Master`.
- Las piezas inferiores son hijas de las superiores: girar el muslo arrastra la pantorrilla.
- Guardar con `Ctrl+S`; los `.blend1` están ignorados por Git.
- La textura se enlaza con ruta relativa (`//../texturas/`): no mover `blender/texturas/`.

## Exportar a GLB

`File > Export > glTF 2.0 (.glb)`, solo seleccionados, **Apply Modifiers** activo, sin cámaras ni luces.
- `mazinger.glb`: todo lo que cuelga de `Mazinger_*` y las piezas de la cabeza.
- `entorno_urbano.glb`: edificios, calle, aceras y suelo.

Los dos GLB conservan las posiciones de la escena: al cargar ambos en Three.js se reconstruye la composición.
