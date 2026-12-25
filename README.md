# SFC English Short

Skill de Claude Code para crear Shorts verticales (9:16) que enseñan inglés a hispanohablantes, con personajes animados, tarjetas en inglés y ayudas en español. Todo se genera por código en el PC, sin IA que genere video.

## Qué contiene

| Ruta | Qué es |
|---|---|
| `SKILL.md` | Las instrucciones: marca, proceso, sonido y control de calidad |
| `templates/short/` | Código de partida: el Short terminado `alto-nivel-ingles` |
| `templates/short/src/` | Escenas, personajes y cámara (TypeScript y Three.js) y tarjetas (React) |
| `templates/short/audio/` | Música, efectos y mezcla (Python) |
| `templates/short/scripts/` | Tiempos de la voz, imágenes de prueba y revisión |
| `references/STYLE_BIBLE.md` | Guía visual de SFC English |
| `references/alan/`, `references/mama/` | Personajes fijos |
| `references/reports/`, `references/frames/` | Informes técnicos e imágenes de estudio de la skill original |

## Qué necesita

Node con [Remotion](https://www.remotion.dev/) y `@remotion/three`, Google Chrome, ffmpeg y Python 3 con `numpy`, `scipy` y `faster-whisper`.

Remotion tiene su propia licencia: gratis, también para uso comercial, para personas y empresas de hasta 3 empleados.

## Cómo se usa

1. Guion y voz con la skill `sfc-elevenlabs-guiones`.
2. En Claude Code: «Haz un SFC English Short sobre…».
3. Revisar las imágenes de prueba, aprobar y crear el video final.

## Origen y licencia

Adaptación de la skill de Mr omi «Claude Animated Shorts» (MIT). De ella proceden el proceso general, los informes técnicos y parte del código, como `lensblur.ts`, `dsp.py` e `instruments.py`. La marca, la guía visual, los personajes y los videos son de SFC English.

El código y la documentación se publican con licencia MIT (ver `LICENSE`). Las imágenes de `references/frames/` son solo para estudiar el estilo y no están cubiertas por ella.
