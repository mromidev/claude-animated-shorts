# Claude Animated Shorts

A reusable production skill and Remotion project for original 55–70 second vertical cartoon stories: flat 2D characters in a colourful 3D world, painted environments, ink outlines, cinematic camera movement, depth of field, synthesized music and sound effects.

The proven reference composition is **The Bridge That Fell for a Song**. The repository includes the complete skill, the original scene template, procedural audio modules, visual research notes, rendering helpers, and a GitHub Actions MP4 pipeline.

## Render an MP4 from a phone

You do not need a PC or a local GPU.

1. Open the repository on GitHub and tap **Actions**.
2. Select **Render animated short**.
3. Tap **Run workflow**.
4. Keep composition as `BridgeShort`; choose `preview` first.
5. When the run completes, download the `animated-short-mp4` artifact.
6. After checking the preview, run it again with quality `2k` for 1440×2560.

Full instructions: [GITHUB_RENDER.md](GITHUB_RENDER.md).

## Audio and narration

The built-in BridgeShort render always receives an audio track:

- With both `templates/voice/voice.wav` and `templates/voice/words.json`, the workflow creates the full voice + music + SFX mix.
- Without either file, it synthesizes the original instrumental score and synchronized SFX. This fallback has no narration.
- Supplying only one narration file is treated as an error.

See [templates/voice/README.md](templates/voice/README.md) for the timing format. Do not commit personal voice recordings to this public repository unless you intend to publish them.

For a new Remotion composition, add a duration-matched `audio/mix.wav` at the repository root. The workflow checks that the audio and video durations match before muxing.

## What's included

| Path | Purpose |
|---|---|
| `SKILL.md` | Canonical full production skill |
| `templates/bridge/` | Reusable 3D world, characters, lighting, camera and post-processing |
| `templates/audio/` | Procedural music, SFX, timeline and full voice mixer |
| `templates/scripts/` | Stills, sandbox merge, shot metadata and frame-by-frame QA |
| `references/` | Style bible, measured visual reports and reference frames |
| `.github/skills/` | GitHub Copilot skill entry point |
| `.claude/skills/` | Claude Code skill entry point |
| `.gemini/skills/` | Gemini CLI skill entry point |
| `.github/workflows/render-bridge-sample.yml` | Hosted render, audio mux and QA workflow |
| `GITHUB_RENDER.md` | Phone-first rendering guide |

## Local development

Requires Node.js 22, Python 3.11+, FFmpeg, and a Remotion-compatible browser.

```bash
npm install
npx remotion browser ensure
npm run render:bridge:preview
npm run render:bridge:2k
```

The GitHub Actions workflow uses software WebGL, so rendering is slower than on a capable desktop GPU. Start with preview quality before requesting a 2K render.

## Optional Kenney models

The procedural scene can render without optional GLB props. Add licensed/authorized models to `public/bridge/kenney/`; see that folder's README for the expected filenames.

## License and references

The source code and documentation are MIT-licensed. Reference images and reports are included for visual study only. Create original scripts, characters, narration and shots; do not republish private reference clips or reproduce their content.
