# Flujo colaborativo, archivos y versiones

> Documento de trabajo del equipo **Manuel Becker · David Rodríguez**.
> Curso: Sistemas Gráficos, semestre II 2026.
> Última actualización: 29 de noviembre de 2026.

## 1. Reparto de archivos

| Archivo | Responsable | Contenido |
|---|---|---|
| `blender/central/mz_central.blend` | Manuel | Cabeza, cuello, torso, pecho, abdomen, cintura y pelvis. |
| `blender/materiales.blend` | Manuel | Paleta `MAT_MZ_*` y tablero de muestras. |
| `blender/escena_maestra.blend` | Manuel | Escena de integración con Link; cámara, luces y entorno placeholder. |
| `blender/extremidades/mz_extremidades.blend` | David | Hombros, brazos, manos, caderas, piernas y pies. |
| `blender/entorno/entorno_urbano.blend` | David | Edificios, suelo, vialidad y props urbanos. |
| `blender/blockout/mz_blockout_completo.blend` | Ambos (referencia) | Blockout completo de proporciones; no es un archivo de producción final. |

**Regla de oro:** nadie edita el `.blend` del otro. Cada quien trabaja en su archivo y la integración se hace por **Link** en `escena_maestra.blend`.

## 2. Reglas técnicas

1. **Misma versión de Blender:** 5.2 LTS. Si alguien actualiza, avisa antes de guardar.
2. **Rutas relativas:** todos los archivos viven dentro del repo o de la carpeta compartida. Nunca rutas absolutas del tipo `C:\Users\...`.
3. **Nombres estables:** los archivos de producción no llevan `v001`, `final`, `final_final` en el nombre. La versión va en el commit, en el tag y en la propiedad personalizada `version` de la escena.
4. **Nunca editar el mismo `.blend` al mismo tiempo.** Si hay que revisar algo juntos, se abre una copia o se comparte pantalla.
5. **Link en producción, Append solo en la copia final consolidada.** El flujo es:
   - `mz_central.blend` y `mz_extremidades.blend` se enlazan (Link) desde `escena_maestra.blend`.
   - Para el ZIP de entrega se hace una copia consolidada con Append, se aplican modificadores y se exporta el GLB.
6. **Un commit = un cambio coherente.** Mensajes en imperativo y con el código de Trello:
   - `P2-04: blockout completo de proporciones`
   - `P2-05: ajuste de pecho y abdomen`
   - `web: visor Three.js con OrbitControls`
7. **Tags de entrega:** `fase2-blockout-v001`, `fase2-entrega-v001`, etc.

## 3. Flujo diario

```text
1. git pull
2. Abrir SOLO tu .blend
3. Modelar / texturizar
4. Guardar (Blender crea .blend1; está ignorado por Git)
5. Revisar en vista sólida y wireframe
6. git add / git commit / git push
7. Actualizar la tarjeta de Trello
```

Para los `.blend` pesados se recomienda además una carpeta compartida con historial (OneDrive/Drive) y conservar en Git solo la versión estable. El repositorio de GitHub es la fuente de verdad para la web, la documentación y los assets exportados.

## 4. Integración en la escena maestra

`blender/escena_maestra.blend` enlaza la colección `MZ_Blockout` de `blender/blockout/mz_blockout_completo.blend`. Cuando David entregue `mz_extremidades.blend`:

1. Abrir `escena_maestra.blend`.
2. `File > Link` y seleccionar `mz_extremidades.blend > Collection > MZ_Extremidades`.
3. Verificar que la colección quede en la misma posición (origen en el mundo).
4. Guardar y hacer commit.

Para la entrega final:

1. `File > Make > Make All Paths Relative`.
2. Duplicar `escena_maestra.blend` como `escena_entrega.blend`.
3. `File > External Data > Pack Resources`.
4. Convertir los Link en Append solo en esa copia.
5. Exportar `mazinger.glb` y `entorno_urbano.glb`.

## 5. Checklist de P2-02 (estructura, repositorio y versiones)

- [x] Repositorio GitHub creado.
- [x] Carpetas `blender/`, `exports/`, `web/`, `docs/`, `tools/`, `deliverables/`.
- [x] README raíz con alcance, estructura y comandos.
- [x] `.gitignore` para backups de Blender y temporales.
- [x] `.gitattributes` para binarios.
- [x] Convención de nombres documentada.
- [x] Flujo colaborativo documentado.
- [x] Primer commit con el blockout y la web base.
- [ ] Tag `fase2-blockout-v001` (crear al cerrar la tarjeta).
- [ ] Verificar el ZIP descomprimido en otra computadora antes de la entrega.
