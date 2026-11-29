# Extremidades — David

**Archivo a crear:** `mz_extremidades.blend`
**Referencia:** `blender/blockout/mz_blockout_completo.blend`
**Escena de integración:** `blender/escena_maestra.blend` (Link)

## Qué debe contener

Colección `MZ_Extremidades` con estas piezas y nombres exactos:

```text
MZ_Shoulder_L / MZ_Shoulder_R
MZ_Shoulder_Trim_L / MZ_Shoulder_Trim_R
MZ_Shoulder_Stripe_L / MZ_Shoulder_Stripe_R
MZ_UpperArm_L / MZ_UpperArm_R
MZ_Elbow_L / MZ_Elbow_R
MZ_Forearm_L / MZ_Forearm_R
MZ_Wrist_L / MZ_Wrist_R
MZ_Hand_L / MZ_Hand_R
MZ_Hand_Knuckles_L / MZ_Hand_Knuckles_R
MZ_HipJoint_L / MZ_HipJoint_R
MZ_Thigh_L / MZ_Thigh_R
MZ_Knee_L / MZ_Knee_R
MZ_KneeGuard_L / MZ_KneeGuard_R
MZ_Shin_L / MZ_Shin_R
MZ_Ankle_L / MZ_Ankle_R
MZ_Foot_L / MZ_Foot_R
MZ_Foot_Sole_L / MZ_Foot_Sole_R
MZ_Foot_ToeCap_L / MZ_Foot_ToeCap_R
```

## Interfaz con el central

| Punto | Valor |
|---|---|
| Origen del personaje | `(0, 0, 0)` en los pies |
| Altura de cadera | `Z = 13.30 m` |
| Centro de pierna | `X = ±1.95 m` |
| Centro de brazo | `X = ±5.50 m` |
| Centro de hombro | `X = ±5.30 m`, `Z = 24.70 m` |
| Altura de rodilla | `Z = 7.30 m` |
| Altura de tobillo | `Z = 1.35 m` |
| Frente | `−Y` (el personaje mira hacia −Y) |
| Escala | Aplicada (1.0) |

## Reglas

1. No mover el origen ni cambiar la escala del objeto raíz.
2. Usar los mismos materiales `MAT_MZ_*` de `materiales.blend`.
3. `_L` = izquierda del personaje (+X); `_R` = derecha (−X).
4. Low poly: cilindros de 12–16 lados, sin subdivisiones.
5. Guardar como `mz_extremidades.blend` dentro de esta carpeta.
6. Avisar a Manuel cuando esté listo para enlazarlo en `escena_maestra.blend`.

## Checklist

- [ ] Hombros y brazos con la misma altura que el blockout.
- [ ] Manos cerradas en puño, low poly.
- [ ] Piernas alineadas con la pelvis (`X = ±1.95`).
- [ ] Pies apoyados en `Z = 0`.
- [ ] Nombres exactos y colección `MZ_Extremidades`.
- [ ] Materiales asignados.
- [ ] Captura sólida y wireframe en `docs/03_Capturas/`.
- [ ] Commit con `P2-06: extremidades`.
