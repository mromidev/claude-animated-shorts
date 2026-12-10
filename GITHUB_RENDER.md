# Render an animated short on GitHub

This repository can render the existing BridgeShort composition on a GitHub-hosted Linux runner. No desktop, local Chrome installation, or local GPU is required.

## Run it from an Android phone

1. Open this repository on GitHub.
2. Tap Actions.
3. Select Render animated short.
4. Tap Run workflow.
5. Choose BridgeShort and preview first. Use 2k only after the preview looks correct.
6. Open the completed workflow run, scroll to Artifacts, and download animated-short-mp4.
7. The artifact contains the final MP4 and a QA report.

## Output modes

| Mode | Resolution | Purpose |
|---|---:|---|
| preview | 540×960 | Fast visual check |
| 2k | 1440×2560 | Final vertical export |

The project composition is authored at 1080×1920 and 30 fps. The 2K mode renders at scale 1.3333, H.264 CRF 16, with software WebGL (swangle) and two render workers. Software rendering is slower than a GPU render; the workflow has a generous timeout.

## Audio behavior

For the built-in BridgeShort sample:

- If both templates/voice/voice.wav and templates/voice/words.json exist, the workflow runs the full voice/music/SFX mixer.
- If neither exists, it synthesizes original music and synchronized sound effects. This is a complete audio track, but it does not contain narration.
- If only one narration input exists, the workflow stops with a clear error instead of silently dropping the voice.

For another composition, commit a finished, duration-matched audio/mix.wav. The workflow muxes that WAV with the rendered video and refuses duration mismatches greater than 0.30 seconds.

### Voice timing format

Use 48 kHz PCM WAV narration and a JSON array of word timings:

~~~json
[
  {"w": "First", "s": 0.00, "e": 0.20},
  {"w": "word", "s": 0.21, "e": 0.46}
]
~~~

The s and e values are start/end seconds. Keep the file private if it contains a personal voice recording; this repository is public.

## Optional scene assets

The bridge scene can render without optional Kenney GLBs. To add them, place the expected .glb files in public/bridge/kenney/ (see that folder's README). The workflow creates the directory but does not download third-party assets or guess their source.

## Local commands (optional)

~~~bash
npm install
npx remotion browser ensure
npm run render:bridge:preview
npm run render:bridge:2k
~~~

For the audio fallback:

~~~bash
python -m pip install numpy scipy
python scripts/render_instrumental.py
~~~

The GitHub workflow also installs FFmpeg and runs frame/audio QA after muxing.
