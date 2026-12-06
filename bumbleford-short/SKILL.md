---
name: bumbleford-short
description: Make a ~60 s vertical Bumbleford story Short, set in Bumbleford town with its mayor and recurring cast, in the "bean-head cartoon characters in a detailed 3D world" style, with a fast narrated story, a twist ending and one-word captions. Builds on the cartoon-3d-short pipeline (three.js inside Remotion) and the style targets measured from three reference Shorts (references/STYLE.md). Use when the user asks for a Bumbleford video, episode or Short, "another Bumbleford story", or says "use the Bumbleford skill".
---

# Bumbleford Short

A Bumbleford episode is one ~60 s story that happens in Bumbleford town, told by one fast narrator with a hook in
the first second and a twist in the last five. The look and the build come from the **cartoon-3d-short** skill
(`~/.claude/skills/cartoon-3d-short/SKILL.md`): follow its pipeline, files, look values and gotchas, except where
this file says otherwise. The pace, story shape, captions and sound come from `references/STYLE.md`, measured with
reverse-video from three reference Shorts. Learn their rules only. Their characters, lines, footage and music never
go into a Bumbleford film.

## Bumbleford canon (fill in as the user gives it; ask before inventing anything permanent)
- **Town:** Bumbleford. Places: _(to add: town square, town hall, ...)_
- **Mayor:** _(to add: name, look, props, personality)_
- **Recurring cast:** _(to add: name, look, role)_
- **Palette, caption font, music mood, narrator voice:** _(to add)_

Keep this section current: every new place or character the user approves goes here, so every episode reuses the
same town and cast. One-off characters per episode are fine; the mayor and the town look stay the same.

## What changes from cartoon-3d-short
- **Captions ON** (overrides its "no captions" rule): one word at a time, whole video, ~0.25 s hold, centre at 70 %
  of frame height, ~4.4 % of frame tall, white heavy rounded sans with black outline and drop shadow, sentence case,
  each word 0.1 s (3 f) before it is spoken. Use the style-short kit's `src/Captions.tsx` as the component.
- **Story formula** (below) replaces its history-fact formula. Bumbleford stories can be invented, but a real
  surprising fact or mechanism behind the twist makes the best episodes.
- **Edit:** 15-25 cuts a minute, median shot 1.5-2.5 s, about a third of shots under 1 s, close-up inserts of the
  key object. Its "every hold creeps" camera rule stays; add snap zooms or punch-ins on reaction words.

## Story formula (60-65 s, ~225 words)
1. **Hook (0-3 s, 10-13 words):** a strange action already happening, plus a line that makes the viewer ask why.
   "[Someone in Bumbleford] did [absurd thing] and [said / warned / everyone saw] [odd thing]."
2. **Doubt:** someone laughs, scoffs or asks the obvious question out loud.
3. **"You see, ..."**: the narrator explains the setup or the rule, early (0:07-0:11) or saved for the payoff.
4. **Escalation:** 3-4 time jumps, each bigger ("Weeks later", "Next morning", "Then one night", "Every Friday").
5. **Quoted lines:** the narrator speaks characters' lines inside the story ("Hey! It's the toy guy!").
6. **Twist (last ~5 s):** the payoff proves the doubters wrong or turns the idea around, in one punchline. No CTA.

Language: 11-14 words a sentence, almost no "I", one or two questions. Show the script with its word count and
running time and wait for the user's OK before building.

## Voice and pace
- One narrator at 217-228 words a minute while talking, talking 92-94 % of the time: close the pauses (style-short's
  `scripts/tighten.py --close`, max stretch 1.15 when no one is there to listen).
- Cuts land on word starts, and every visual reaction lands 0-3 frames before its word.

## Sound
- A music bed under the whole film, tense or plucky, ~100 BPM, 17-23 dB under the voice.
- About 7-8 added effects a film: punch impacts on hits, coin/ding on reveals, a cartoon boing for comedy.
- Loudness about -14 LUFS. Voice and music are judged by the user's ears, never by numbers alone.

## Pipeline
1. Read cartoon-3d-short's SKILL.md and `references/STYLE.md`.
2. Fill in or confirm the Bumbleford canon with the user.
3. Idea → script (formula above) → user's OK.
4. Voice → word timings → shot plan, world, cast, captions, sound: cartoon-3d-short steps 3-10.
5. Measure the render with reverse-video exactly as the references were (`measure.py`, `listen.py`), compare
   against `references/STYLE.md`, fix the biggest gap, repeat (style-short's loop: one gap a round, logged in
   `REVISIONS.md` with numbers before and after).
6. Deliver the final mp4, the canon updates and the "for you to judge" list (voice, music).

## Gotchas
- The references end with a ~4 s platform end card: never count it in length or cut rate when comparing.
- reverse-video's `measure.py` needs `-filter_script:v` instead of `-/filter:v` on ffmpeg older than 7, or every
  shot board comes out black.
- With no GPU, render through a local headless Chromium with `gl: 'swiftshader'` (see the style-short kit's render
  scripts); slower, same picture.
