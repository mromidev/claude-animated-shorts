# SFC English — Style Bible (Vertical Shorts)

Visual, pacing, script, camera, and audio guide for ~30-45 s vertical Shorts (9:16, 1080x1920 or 1440x2560 at 30 fps) teaching practical English to Spanish-speaking learners.

## Format & Pacing

- **Aspect & length:** Vertical 9:16, 30 fps, ~30-45 s. Start right away with the hook—no long intros, heavy logos, or dead outros.
- **Voice & rhythm:** Clear, natural neutral Latin American Spanish narration with target English words, phrases, and examples clearly spoken and highlighted. Keep pacing brisk and trim long dead pauses so retention stays strong; finish cleanly right after the final takeaway.
- **Audio & mix:** Keep voice narration front and center (`-14.3 LUFS` target, peak around `-1.1 dB`); keep background bed and soft UI/accent SFX clearly ducked below speech with clean muxing (`-map 0:v:0 -map 1:a:0`). Flag loud peaks/cuts for quick mobile listening check before publishing.

## Teaching & Script Formula (30-45 s)

Designed for practical English lessons (everyday vocabulary, natural phrases, word order, usage contrasts, and false friends—not limited to false friends). Scope broad topics down to one clear, high-impact takeaway that fits 30-45 s:

1. **Hook:** Open immediately with a relatable mistake, everyday situation, natural expression, or curiosity contrast.
2. **Context & Trap/Usage:** Show how Spanish speakers commonly approach it or where confusion happens in real usage.
3. **Clear Breakdown:** Contrast mistake/trap vs. natural/correct English (or show the practical logic/example clearly).
4. **Payoff:** Close with a short, memorable example or rule of thumb that sticks.

- **Visual over literal narration:** Let visuals, metaphors, and cards carry the structure rather than reading every screen element out loud.

## Picture & Brand Identity (SFC English)

- **Editorial aesthetic & active characters:** Clean geometric shapes, matte/satin surfaces, diffused lighting, and clear visual metaphors inspired by "En Pocas Palabras – Kurzgesagt", adapted to SFC English (no historical march music). Avoid static talking-head narrators; instead, mandate active stylized characters (Lía and Teo, or scene-specific characters) physically acting out the conflict, contrast, or joke. For short 2–4 s dialogue intros, use turn-taking simple stylized lip sync (3 mouth states: closed, half-open, open) driven by audio energy or `words.json` only on the active speaker while the other reacts silently.
- **Brand palette:**
  - Deep plum (`#1E1235` / `#130D24`) and dark navy (`#20264A`) for dark backgrounds/depth.
  - Warm cream (`#FCF8F2`) and soft lavender (`#E9D5FF`) for clean cards and surfaces.
  - Brand purple/violet (`#8C30E8`, `#6C3CC5`, `#B76AFF`) for accents, framing, and structure.
  - Terracotta (`#C9644B` with `✗`) for mistakes, traps, or false friends; teal (`#1FA398` with `✓`) for natural/correct English.
- **Purple & figure-ground balance (anti-monochrome rule):** Keep deep plum (`#1E1235` / `#130D24`) and dark navy (`#20264A`) for backgrounds and depth, but do NOT paint entire scenes, furniture, props, and character outfits in uniform purple/violet shades. Give characters and foreground props distinct neutral, warm, or contrasting tones so silhouettes pop clearly from the background. Reserve bright brand purples (`#8C30E8`, `#6C3CC5`, `#B76AFF`) for intentional focal accents, and introduce terracotta (`#C9644B`) and teal (`#1FA398`) early whenever a mistake or correct usage appears—not only in the final recap card.
- **Callouts, NOINK & safe zones:** Keep all cards, labels, and typography on a dedicated NOINK layer (no overlapping ink outlines, volumetric fog, or occluding props within 2 m of the lens). Trigger character reactions and cards 0–3 frames BEFORE the spoken key phrase. Enforce strict 9:16 safe zones (`X: 80–900 px`, `Y: 300–1420 px` on 1080×1920 base) and disable film grain globally. Avoid manually writing full continuous narration subtitles inside code to keep token usage lean.

## Camera, Motion & Effects

- **No static holds:** Avoid completely frozen holds; keep a subtle creeping push-in during holds so motion stays alive and passes QA cleanly.
- **Smooth moves & transitions:** Use controlled ease-out camera moves and clean transitions (smooth pans, framing shifts, or brief crossfades) when shifting beats or examples.
- **Subtle effects:** Use clean geometric props, visual metaphors, and light accent effects (highlights, indicators, simple motion cues) to emphasize key English terms without visual clutter.

## Render & QA Standards

- **2K Vertical Scale:** Always render 2K vertical (`1440×2560`, 30 fps) with `--scale 1.3333333333333333` (exact integer height).
- **Windows Stability:** Run long Remotion renders as detached/independent PowerShell processes so they do not silently abort.
- **Pipeline Order:** `stills.mjs` (0.5x approval stills) -> 2K render -> FFmpeg mux (`-map 0:v:0 -map 1:a:0`) -> `python scripts/short_qa.py` (no black/white/frozen frames or accidental silences) -> remove heavy temp folders (`remotion-webpack-bundle-*`, `puppeteer_dev_chrome_profile-*`).
