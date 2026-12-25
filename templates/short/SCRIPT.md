# alto-nivel-ingles - SFC English Short (sketch de entrevista)
Takeaway: **be friends with** (con S) + **a team player** (no es fútbol).
Audio: `voz.mp3` 64.7 s, intacto. Vídeo: 1980 frames @ 30 fps (66.0 s), 22 tomas (`src/timeline.ts`, `shots.json`).
Personajes (`src/toon.ts`): Alan (alan_suit), entrevistador (traje gris, corbata lisa), profesora (blazer camel, moño, orejas descubiertas, SIN aretes ni adornos, sin puños que parezcan pulsera).
Escenarios (`src/sets.ts`): oficina formal; aula del recuerdo f1200-1386 (velo lavanda + sepia suave).
Pensamientos f909-1039 y f1598-1658: voz.mp3 los trae hablados -> burbuja, sin lip sync y SILENCIADOS (MUTES en `scripts/voice_data.py`: 29.90-35.40 s y 52.80-55.90 s). La mezcla final debe aplicar los mismos MUTES.
Regenerar: `python scripts/transcribe.py` -> `PYTHONUTF8=1 python scripts/voice_data.py` -> `words.json`, `src/voice.ts`.
Marca de agua f1396-1980, 58 %.
## Estado
2026-12-21: stills aprobados. Entrega `out/alto-nivel-ingles/final.mp4`: 1440x2560, 30 fps, 1980 frames (66.0 s), H.264 + AAC 48 kHz, -14.3 LUFS, pico -1.1 dBFS.
QA: sin negros/blancos/congelados/silencios; los 17 "pops" son gestos, cortes y tarjetas (revisados fotograma a fotograma). Temporales borrados.
