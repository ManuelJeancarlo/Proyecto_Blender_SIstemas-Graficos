# Flujo colaborativo y archivos

> Equipo **Manuel Becker · David Rodríguez** · Sistemas Gráficos II-2026 · actualizado 8-dic-2026.

## Cómo se trabajó

1. Cada integrante modeló sus partes en archivos separados (`blender/extremidades/`).
2. Las partes se unieron en `blender/Partes Unidas/MazingerFinal.blend` y se afinaron en `MazingerFinalV2.blend`.
3. La escena final (`blender/blockout/MazingerEscena_Blockout2.blend`) integra Mazinger, edificios, calle, humo y cámara.
4. Los GLB y la web se generan a partir de esa escena.

## Reglas

- **Nunca editar el mismo `.blend` a la vez.** Si hay cambios, avisar y guardar una copia.
- **Misma versión de Blender:** 5.2 LTS.
- **Nombres estables** (ver `NOMENCLATURA.md`): la web depende de ellos.
- **Mover Mazinger solo con `Mazinger_Master`.**
- **Un commit = un cambio coherente**, con el código de Trello cuando exista.

## Flujo diario

```text
git pull → abrir solo tu .blend → trabajar → guardar → revisar sólido y wireframe → git add/commit/push → actualizar Trello
```

## Regenerar GLB y web

1. Abrir `MazingerEscena_Blockout2.blend`.
2. Exportar `mazinger.glb` y `entorno_urbano.glb` (solo seleccionados, *Apply Modifiers*, sin cámaras ni luces).
3. Copiarlos a `nuevo/web/assets/models/` (y a `nuevo/exports/models/`).
4. Servir `nuevo/web/` con `python -m http.server 8000` y probar.

## Estado

- [x] Repositorio y estructura.
- [x] Modelo, entorno, materiales, humo.
- [x] GLB y web.
- [ ] Probar el ZIP descomprimido en otra computadora.
- [ ] Tag de entrega.
