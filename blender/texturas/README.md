# Texturas

| Archivo | Descripción |
|---|---|
| `T_MZ_Metal_Rugosidad.png` | Mapa de rugosidad 512×512, metal cepillado sin costuras (generado por código con ruido y vetas horizontales). Valores entre ≈ 0.3 y 0.58. |

## Uso

- Se conecta a la entrada **Roughness** de 10 de los 11 materiales de Mazinger (todos menos `Ojos_Brillantes`), usando el mapa UV de cada malla (proyección en caja).
- Se exporta dentro de `mazinger.glb` (como textura metálica-rugosa) y se ve en la web.
- Espacio de color: *Non-Color*. Ruta relativa en el `.blend` (`//../texturas/`): no mover esta carpeta.
