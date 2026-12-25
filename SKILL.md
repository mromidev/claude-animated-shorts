---
name: sfc-english-short
description: Make a ~30-45 s vertical (9:16) educational English Short for hispanohablantes under "SFC English" using Three.js inside Remotion, with clean geometric editorial visuals inspired by "En Pocas Palabras – Kurzgesagt" adapted to SFC English's palette, focused English vocabulary/phrase/usage callouts, and voice narration. Use when the user asks for an SFC English Short or says "use the sfc-english-short skill".
---

# SFC English Short (Three.js + Remotion)

Vertical 9:16 educational Shorts (1080x1920 or 1440x2560, 30 fps, ~30-45 s) for **SFC English**, designed to teach practical English to Spanish-speaking learners with clean geometric editorial visuals inspired by _En Pocas Palabras – Kurzgesagt_.

- Skill folder: `~/.claude/skills/sfc-english-short/`
- Working projects: `C:\SFCenglish-Videos\shorts\` (horizontal videos go in `C:\SFCenglish-Videos\horizontales\`)
- Style guide: `references/STYLE_BIBLE.md`
- Starting code: `templates/short/`, the finished SFC English Short `alto-nivel-ingles`
- Script and voice: skill `sfc-elevenlabs-guiones` (delivers `voz.mp3`)

## Starting a New Short

1. Copy `templates/short/` to `C:\SFCenglish-Videos\shorts\<slug>\` and rename it in `package.json`. Add `voz.mp3` at the root and in `public/`.
2. `node_modules` is a junction to `C:\SFCenglish-Videos\shorts\empresas-internacionales\node_modules`. Never delete that project's `node_modules`: the other Shorts use it.
3. It is a worked example, not a blank form. Keep the engine (`kit.ts`, `lensblur.ts`, `cardkit.tsx`, `world.ts`, `scripts/`, `audio/dsp.py`, `audio/instruments.py`) and rewrite the story: `SCRIPT.md`, `BRIEF.md`, `voice_data.py` turns and `MUTES`, `timeline.ts`, `sets.ts`, `acting.ts`, `Cards.tsx`, extra characters in `toon.ts` and the `events` of `audio/mix.py`.
4. `voice.ts` and `words.json` are generated: `scripts/transcribe.py`, then `scripts/voice_data.py`.
5. Check with `node node_modules/typescript/bin/tsc --noEmit` and stills (`node scripts/stills.mjs out/s_ 60,520 0.5`) before any full render.

## Sound Identity

Nothing is random and nothing is downloaded: `audio/mix.py` synthesizes music and effects from code with fixed seeds, so the same project always sounds the same.

- **Never** use a march, whistling, fife or snare band: that is the sound of the original skill by Mr omi.
- **SFC English sound:** warm pad, soft plucks, vibes and glockenspiel, light kick, well under the voice (about -14 LU, plus ducking).
- **Avoid sameness between our own Shorts.** Earlier ones repeat the same two chord loops (F-Dm-Bb-C and C-Am-F-G) at 84-112 bpm. In every new Short change at least two of `BPM`, `KEY` and `PATTERN`, and preferably the chord loop too. Check the previous Short's `mix.py` first and write the choice in `SCRIPT.md`.
- **Keep as brand signature:** the card pop, the teal chime for correct and the soft buzz for wrong.
- **Match the mood:** interview = restrained; travel = bright; suspense or a secret = pad only; before a punchline = cut the music.
- Effects follow the action on screen; do not add one to every card.

## Core Brand & Pedagogical Rules

- **Purpose:** Teach practical English for Spanish speakers (everyday vocabulary, natural phrases, word order, grammar/usage contrasts, pronunciation/rhythm, and false friends). Narrow broad topics to one clear takeaway that fits 30-45 s (longer sketch/dialogue formats are allowed when approved).
- **Language:** Narration in neutral Latin American Spanish with target English words, phrases, and examples clearly highlighted.
- **Visual style:** Clean geometric shapes, matte/satin editorial surfaces, diffused lighting, visual metaphors for language logic, and zero visual clutter (inspired by _En Pocas Palabras – Kurzgesagt_, adapted to SFC English).
- **Active characters, no talking-head host or march music:** Do not use a static talking-head narrator. Active stylized characters (Lía and Teo, or anchored characters from `references/alan/` and `references/mama/`) must physically act out the conflict, contrast, or joke, supported by clear scenes, visual metaphors, geometric props, and structured English callouts. Do not default to historical march music.
- **Captions, callouts & silent-viewing ES support (Non-competing `NOINK` hierarchy):**
  - Place synced **non-continuous** English callouts/cards on the `NOINK` layer inside the safe zone (`X: 80–900 px`, `Y: 300–1420 px` on the 1080x1920 base) so Shorts/TikTok/Reels UI never covers key text.
  - **Prohibited:** Continuous word-by-word Spanish subtitle walls, heavy black outlines, neon glows, or filler cards on every joke line.
  - **Default ES micro-glosses (muted-viewer anchors):** Include concise Spanish summaries (max 1–2 short lines, ~6–8 words) on the **hook**, **key traps/punchlines**, or **closing recap**, anchored from the hook (0–4 s) when early context or vocab appears.
  - **Optional dialogue/sketch ES support (explicitly approved in `BRIEF.md`/`SCRIPT.md` only):** For narrative sketches or multi-speaker jokes where muted viewers would lose the plot, allow a compressed 1-line Spanish summary per beat—never a literal transcript, and never duplicating an active English callout card on screen at the same time (translate or summarize the contrast instead).
  - **Non-competition rules:** Keep ES summaries subordinated to 60–70% of the primary English callout scale, inside the `NOINK` layer using brand pill surfaces (`#130D24` / `#1E1235` at ~88–92% opacity with `#FCF8F2` text, or `#FCF8F2` with `#130D24` text on punchlines), with at least `24 px` vertical clearance from `✓`/`✗` cards and zero overlap with faces or focal props.
- **Subtle Brand Watermark (closing window):**
  - During the last **15–20 seconds** before the video ends (`durationInFrames - 600` to end, scaled dynamically for shorter videos), render a small, clean, unintrusive watermark reading `sfcenglish.com` on the `NOINK` layer.
  - Keep it inside the 9:16 safe zone (`X: 80–900 px`, `Y: 300–1420 px` at 1080×1920), at **~50–65% opacity**, neutral light tone (`#FCF8F2`) with no heavy background pill, no glow, and zero competition with active vocabulary cards, ES summaries, or `✓`/`✗` callouts. Temporarily shift to a clear corner or pause visibility on frames where bright backgrounds, props, or faces reduce legibility.
  - Fade in smoothly (~0.4 s) so it feels intentional rather than abruptly popping on screen.
- **Brand palette:**
  - Dark backgrounds: deep plum `#1E1235` / `#130D24` and dark navy `#20264A`.
  - Light cards/surfaces: warm cream `#FCF8F2` and soft lavender `#E9D5FF`.
  - Brand accents: purple `#8C30E8` / `#6C3CC5` and violet `#B76AFF`.
  - Educational states: teal `#1FA398` (natural/correct English) and terracotta `#C9644B` (mistake/trap/false friend).
- **Workflow & token efficiency:**
  - Propose the micro-topic and script first; wait for the user's `voz.mp3` before heavy rendering.
  - Standard mix: clear voice narration (`voz.mp3`), background bed and soft UI/accent SFX ducked underneath, mastered to `-14.3 LUFS` (peak around `-1.1 dB`); mux with `-map 0:v:0 -map 1:a:0`.
  - Final export 2K vertical: `1440x2560`, `--scale 1.3333333333333333`, film grain OFF.
  - Save progress after each step and keep temporary files clean.

## Characters & Visual References

- **Protagonist characters in the story:** Every Short **MUST include active story characters (clean geometric/editorial characters matching SFC English's style)** who act out the situation, confusion, or contrast so scenes feel alive rather than static.
- **Dialogue lip sync:** Use turn-taking with simple stylized lip sync (3 mouth states: closed, half-open, open) driven by audio energy or `words.json`, **only on the active speaker** while the other reacts silently. Characters never lip-sync `VOZ EN OFF` or narrator lines.
- **Reference frames check:** Inspect `references/frames/` during look setup and look checks to draw inspiration from vertical framing, character/figure staging, visual metaphors, and clean layout balance—while strictly enforcing SFC English's palette and safe zones.
- **Action & micro-motion:** Align character reactions/gestures (`0-3` frames before key words) and subtle micro-motion/creeping camera push-ins so holds never look lifeless or trigger frozen-frame QA flags.
- **Readability & clearance traps:** Keep props clear of the camera lens (avoiding huge cut-off blobs near the edges), avoid ambiguous clipped foreground shapes, keep any rim/highlight subtle and clean, and verify every card stays inside safe margins.

## Pipeline

1. **Topic & takeaway.** Pick one clear English point that works well in 30-45 s (narrow down if needed so it lands cleanly). Save key notes at the top of `SCRIPT.md`.
2. **Script (~30-45 s).** Write a concise, punchy script in neutral Latin American Spanish with target English words/phrases:
   - **Hook (0-4 s):** Immediate curiosity, everyday situation, natural phrase, or relatable contrast.
   - **Context & Escalation:** Clear situation showing how Spanish speakers approach it or where confusion happens.
   - **Explanation / Metaphor:** Visual breakdown showing the English logic, usage, or contrast (`#C9644B` terracotta for traps/mistakes vs. `#1FA398` teal for natural/correct English).
   - **Payoff:** Short, memorable example in context that locks in the takeaway.
   - Never describe on screen what the viewer already sees.
3. **Voice & timings.** Wait for the user's `voz.mp3` in the project folder, generate word/phrase timings `words.json` (speech-to-text with timestamps), strip script tags (`[friendly]`, `[pause]`, etc.), and align visual beats, English callout cards, and ES summary pills (`0-3` frames before the spoken word, starting from the hook when applicable).
4. **Shot & motion plan.** Set up the vertical 9:16 composition (`1080x1920` or `1440x2560`, 30 fps) and plan shot beats:
   - Define shot ranges, lighting/mood states, and narrative beats.
   - Use clean transitions on scene/beat changes.
   - Use smooth camera glides and keep every hold moving with a subtle creeping push-in (no static holds that QA flags as frozen frames).
   - Apply subtle depth-of-field blur on close-ups/inserts while keeping establishing/wide framing crisp.
   - Keep foreground framing props clear of the lens and inside safe margins.
5. **World, Props & Callouts.**
   - Adapt lighting, fog, and sky/backdrop to SFC English's deep plum (`#1E1235` / `#130D24`), dark navy (`#20264A`), purple (`#8C30E8` / `#6C3CC5`), and violet (`#B76AFF`) mood, keeping plum/navy for backgrounds and depth and bright purples for intentional focal accents only.
   - Never paint whole scenes, furniture, props, and outfits in uniform purple/violet: give characters and foreground props neutral, warm, or contrasting tones so silhouettes pop, and bring in terracotta (`#C9644B`) / teal (`#1FA398`) as soon as a mistake or correct usage appears (see the anti-monochrome rule in `references/STYLE_BIBLE.md`).
   - Build clean geometric forms, editorial props, and light cards/surfaces (`#FCF8F2` warm cream and `#E9D5FF` soft lavender) with sight-line culling so nothing blocks the camera.
   - Place **non-continuous** English vocabulary/phrase/contrast callouts on the `NOINK` layer using clean/unlit card surfaces so scene lighting or world outlines never muddy readability; layer compressed ES summaries strictly below/apart from them using the brand pill hierarchy (never word-by-word subtitle walls).
6. **Post-processing.**
   - Keep outline/ink passes ordered before lens blur passes, followed by bloom (only where intended), neutral tone mapping, and color grade.
   - Scale every pixel-based parameter with `outputHeight / 1920`.
   - Keep film grain OFF (it bloats file size and compresses poorly on short-form platforms).
7. **Sound.**
   - Build a clean, subtle background bed plus soft UI/accent SFX ducked cleanly under `voz.mp3`.
   - Output `mix.wav` (48 kHz, exact video duration, `-14.3 LUFS` integrated, peak around `-1.1 dB`). Lock visual timing before finalizing audio.
8. **Look checks (Stills).**
   - Render test stills at key frames first to verify framing, safe zones for Shorts/TikTok/Reels, typography legibility, contrast (`#1FA398` vs. `#C9644B`), ES summary separation, and SFC English palette adherence before running full renders.
9. **Final render & QA.**
   - Render vertical 2K (`1440x2560`, `--scale 1.3333333333333333`) with clean H.264 settings.
   - On Windows, launch long renders as a detached PowerShell process (`Start-Process node ... -RedirectStandardOutput render.log`) so they do not silently abort, and wait for that process to finish before muxing.
   - Mux video and audio with `-map 0:v:0 -map 1:a:0` (Remotion outputs a silent audio track).
   - Run automated QA checks (black frames, white frames, frozen frames, audio pops, and loudness) and fix any issues found.
10. **Deliver & clean up.** Share the final `.mp4` path and wait for the user's approval. Once approved, run the step in **Cleanup after approval**.

## Cleanup after approval

Required last step of every video, only once the user has said the **final video** is approved (delivering it, or approving the script or stills, is not enough). Approval covers this cleanup; no need to ask again.

```
python -X utf8 ~/.claude/skills/sfc-english-short/scripts/limpiar.py "C:/SFCenglish-Videos/shorts/<slug>"            # list only
python -X utf8 ~/.claude/skills/sfc-english-short/scripts/limpiar.py "C:/SFCenglish-Videos/shorts/<slug>" --borrar   # delete
```

1. Run the list first and read it. If it shows anything that is not a cache, temporary file, QA review or test image, stop and ask.
2. Run it with `--borrar`. **If another video or series is still in progress, add `--conservar-cache`** (to the list too): the Remotion cache is shared by all projects. It deletes the shared Remotion cache (it rebuilds itself; the next render is slower), `.bundle*`, `tmp`, `qa*`, `stills` and test images inside `out/`. It refuses to run without a final video or while a render is active: wait for the render, never stop it.
3. It keeps videos, audio, code, `out/parts`, delivery folders and thumbnails. Images with an unknown name are kept and listed; mention them to the user. Never delete `out/` whole: the final video may exist only there.
4. Tell the user how much space was freed.

## Look & Readability Targets

- **Safe zones:** Keep all callouts, labels, ES summary pills, and typography inside `X: 80–900 px`, `Y: 300–1420 px` (1080x1920 base), and keep key visual elements clear of Shorts/TikTok/Reels UI overlays (top bar, right-side action buttons, and bottom caption/music area).
- **Text discipline:** Priority English callouts (non-continuous) + compressed ES summary pills (max 1–2 short lines, 60–70% scale, no word-by-word subtitle walls and no duplicate text when the English card already carries the beat).
- **Color & contrast:** Maintain strong legibility between dark plum/navy backdrops, warm cream/lavender cards, terracotta (`#C9644B`) error/trap states, and teal (`#1FA398`) correct/natural states; avoid crushed blacks or washed-out labels.
- **Camera motion:** Use cuts on big jumps, smooth glides on transitions, and subtle creeping push-ins on holds (no static freezes).
- **Depth & post:** Keep DOF focused on key subjects/callouts, scale pixel parameters with `outputHeight / 1920`, and keep film grain OFF.

## Technical Gotchas

- **Ink & Blur order:** Outline/ink passes in the same merged pass as DOF get overwritten; keep outlines as their own pass before lens blur.
- **NOINK callouts:** Put text, English callout cards, and ES summary pills on `NOINK` so world outlines never double-outline letters.
- **Unlit cards:** Text or vocabulary cards hit by directional scene lights can turn grey-blue or low-contrast; use clean/unlit card materials for crisp readability.
- **Camera clearance:** Props too close to the camera lens (~2 m or less) become huge cut-off blobs at frame edges; keep camera paths clear and cull blocking props.
- **No static freezes:** Static holds can trigger frozen-frame flags in QA; always keep subtle motion active.
- **Resolution scaling:** Scale all pixel-based shader/blur/outline parameters by `outputHeight / 1920`.
- **Disk & temp paths:** Remotion bundles copy `public/` into temp folders and do not always clean them automatically. Point `REMOTION_TMP` / `TMP` (using forward slashes `/` in JS strings) to a drive with ample free space, and clean up with **Cleanup after approval** once the video is approved.
- **Clean TypeScript:** Never leave scratch `.ts` files inside `out/` (use `.txt` instead) so `tsc` does not break.
- **Audio muxing:** Always pass `-map 0:v:0 -map 1:a:0` when muxing audio with the rendered video.
