#!/usr/bin/env python3
"""Render the bridge sample's synthesized music + SFX without narration."""
from __future__ import annotations
import argparse
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
AUDIO_DIR = ROOT / "templates" / "audio"
sys.path.insert(0, str(AUDIO_DIR))

import dsp  # noqa: E402
import music  # noqa: E402
import sfx  # noqa: E402


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--output", default="out/render/bridge-audio.wav")
    parser.add_argument("--target-lufs", type=float, default=-18.0)
    args = parser.parse_args()
    output = (ROOT / args.output).resolve()
    output.parent.mkdir(parents=True, exist_ok=True)

    print("Generating original instrumental score...", flush=True)
    music_stem, _ = music.render(music.build(), ref=-20.0)
    print("Generating synchronized sound effects...", flush=True)
    sfx_stem, _ = sfx.render(-20.0)
    if music_stem.shape != sfx_stem.shape:
        raise RuntimeError(f"Audio stem length mismatch: {music_stem.shape} vs {sfx_stem.shape}")

    mix = music_stem + sfx_stem
    current = dsp.integrated(mix)
    if not (-float("inf") < current < float("inf")):
        raise RuntimeError("Generated audio is silent or has invalid loudness.")
    mix *= dsp.dbg(args.target_lufs - current)
    mix = dsp.fades(mix, 0.0, 0.08)
    dsp.write_wav(str(output), mix, bits=24)
    print(f"Created {output} | {mix.shape[1] / dsp.SR:.3f}s | {mix.shape[0]} channels | {dsp.integrated(mix):.2f} LUFS", flush=True)


if __name__ == "__main__":
    main()
