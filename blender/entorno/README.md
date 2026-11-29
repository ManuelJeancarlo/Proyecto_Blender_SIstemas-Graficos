# Entorno urbano — David

**Archivo a crear:** `entorno_urbano.blend`
**Exportación:** `exports/models/entorno_urbano.glb`
**Escala:** 1 unidad = 1 m. Mazinger mide 30 m.

## Qué debe contener

Colección `ENV_Blockout` (o `ENV_Urbano` en la versión final):

```text
ENV_Ground
ENV_Building_01
ENV_Building_02
ENV_Building_03
ENV_Road_01
ENV_Sidewalk_01
ENV_Prop_*
```

## Criterios de composición

- Un edificio principal icónico (referencia: Torre Latinoamericana) y 2–4 edificios secundarios.
- Alturas sugeridas: 18–40 m para que Mazinger (30 m) domine la escena.
- Suelo simple, con una calle o plataforma que dé escala.
- Estilo low poly, bloques con biseles suaves y ventanas sugeridas con planos o materiales, sin geometría excesiva.
- Dejar libre el centro para el robot; no bloquear la cámara 3/4.
- Sin físicas ni animación.

## Materiales

- `MAT_ENV_Concrete`
- `MAT_ENV_Glass`
- `MAT_ENV_Ground`
- `MAT_ENV_Asphalt` (si se agrega)

## Exportación

1. Seleccionar solo la colección del entorno.
2. `File > Export > glTF 2.0 (.glb)`.
3. Nombre: `entorno_urbano.glb`.
4. Guardar en `exports/models/` y copiar a `web/assets/models/`.
5. Verificar que el GLB abra en el visor y que las unidades coincidan.

## Checklist

- [ ] Edificio principal + secundarios.
- [ ] Suelo y calle.
- [ ] Materiales asignados.
- [ ] Sin objetos fuera de escala.
- [ ] GLB exportado y probado.
- [ ] Captura en `docs/03_Capturas/`.
- [ ] Commit con `P2-07: entorno urbano`.
