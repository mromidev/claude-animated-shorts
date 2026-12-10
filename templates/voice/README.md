# Optional narration input

To render the bridge short with narration, place both files in this folder:

- voice.wav — PCM WAV, 48 kHz, mono or stereo, ideally matching the 67.5-second picture.
- words.json — word-level timings used for music ducking and the mix report.

Expected JSON shape:

~~~json
[
  {"w": "Seventy-four", "s": 0.00, "e": 0.52},
  {"w": "soldiers", "s": 0.53, "e": 0.91}
]
~~~

Each item must contain w (word), s (start seconds), and e (end seconds). Timings must be ordered and within the video duration.

Keep private voice recordings out of public repositories unless you intend to publish them. If both files are absent, the GitHub workflow creates original instrumental music and synchronized sound effects without inventing narration.
