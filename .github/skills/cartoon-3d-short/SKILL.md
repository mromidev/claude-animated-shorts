---
name: cartoon-3d-short
description: Create original vertical cartoon story shorts in a colourful 3D world using Remotion, Three.js and local rendering. Use when asked for a short in the cartoon-3D style, a history or science story short, or a coded vertical animation.
---

# Cartoon 3D story short

This is the GitHub Copilot adaptation of the local MIT-licensed source skill. Supporting source templates and text-only style notes are beside this file. Resolve them relative to this skill directory, not the current working directory.

## Operating rules

- Render locally with code. Never use an external AI video generator, paid API, or remote rendering service.
- Write original scripts, characters, narration, music and sound effects. Use style notes only as abstract visual guidance; do not copy source videos, frames, scripts, characters or shots.
- Do not add captions or labels unless requested. Keep the requested language and voice direction.
- Before installing dependencies or running a supplied or downloaded script, explain what it will do and obtain the user's approval. If approval is declined, do not install or run it; continue only with source preparation that does not require execution.
- Keep generated files in the chosen workspace. Do not delete temporary or bundle folders without approval.

## Style

Use simple flat cartoon characters with dark plum outlines in a saturated, hand-painted 3D world. Prefer warm lit surfaces, cool blue/violet shadows, near-black outlines on world geometry, gentle depth of field for close shots, and smooth gliding camera moves. Keep wide establishing views sharp. Make the story readable through original props and visual cause-and-effect.

The `references/STYLE_BIBLE.md` and `references/reports/` contain textual look notes only. Reference frames and contact sheets are intentionally not included in this Copilot skill copy. Never fetch or reproduce them.

## Workflow

1. Pick a visual, factual story and verify its facts from suitable sources. Keep factual notes with the script.
2. Write an original short script with a direct hook, a concrete setting, escalating visual beats, a clear explanation, and an ironic or memorable ending. Typical full shorts are 55–70 seconds; make test compositions shorter when requested.
3. Create or use a local Remotion project. Use the supplied `templates/bridge/` files as technical/style reference, not as a story to reproduce. Copy only the modules needed for the new story and update composition registration.
4. Build a deterministic scene: derive all animation from Remotion's frame number, use local assets or procedural geometry, and keep output dimensions and frame rate explicit. Use Three.js for the world and simple 2D/SVG elements for characters and effects.
5. Generate stills or short previews first. Inspect the result, fix visual timing and composition, then render the requested MP4 into an `output/` directory.
6. Run QA only after confirming the required tools and packages are installed and the user has approved executing the scripts. The provided helpers are in `templates/scripts/`; Python audio generation is in `templates/audio/`.

## Local dependencies

The full template workflow uses Node.js, npm, Remotion (`remotion`, `@remotion/cli`, `@remotion/three`), React, Three.js, React Three Fiber, `postprocessing`, Python 3, NumPy, SciPy, Pillow, and FFmpeg. A system Chrome/Chromium is used by Remotion rendering. Verify each dependency before claiming it is available. If anything is missing, ask before installing it or executing package install hooks.

## Source helper cautions

- `templates/scripts/bridge-stills.mjs` contains a Windows-only Chrome path; replace it with a macOS-compatible browser selection or Remotion's supported browser configuration before use. Its `REMOTION_TMP` setting creates a directory and changes the process temp environment.
- `templates/scripts/bridge_merge.py` has a placeholder project root and copies sandbox files over the main source after making a backup. Do not run it until the path, files and overwrite effects have been reviewed with the user.
- `templates/scripts/short_qa.py` invokes `ffprobe` and `ffmpeg` with argument arrays (not a shell), and writes reports/images to its output directory. It requires those executables plus NumPy and Pillow.
- `templates/scripts/sbs_sheet.py` reads the image paths supplied on the command line and writes a comparison sheet; it requires Pillow.
- Audio scripts synthesize local WAV files using NumPy/SciPy. They do not need a remote audio service.

Prefer small, project-local renders and avoid copying large public asset folders into Remotion's temporary bundle. Do not clean up existing Remotion bundles automatically.
