#!/usr/bin/env python3
"""Mux a rendered MP4 and WAV, validating durations and the resulting streams."""
from __future__ import annotations
import argparse
import json
import subprocess
from pathlib import Path


def probe(path: Path) -> dict:
    result = subprocess.run(
        ["ffprobe", "-v", "error", "-show_streams", "-show_format", "-of", "json", str(path)],
        check=True, capture_output=True, text=True,
    )
    return json.loads(result.stdout)


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--video", required=True)
    parser.add_argument("--audio", required=True)
    parser.add_argument("--output", required=True)
    parser.add_argument("--tolerance", type=float, default=0.30)
    args = parser.parse_args()
    video, audio, output = map(Path, (args.video, args.audio, args.output))
    for path in (video, audio):
        if not path.is_file():
            raise FileNotFoundError(path)
    output.parent.mkdir(parents=True, exist_ok=True)

    vp, ap = probe(video), probe(audio)
    vdur, adur = float(vp["format"]["duration"]), float(ap["format"]["duration"])
    if abs(vdur - adur) > args.tolerance:
        raise SystemExit(
            f"Refusing a truncated export: video={vdur:.3f}s, audio={adur:.3f}s, "
            f"difference={abs(vdur-adur):.3f}s (allowed {args.tolerance:.2f}s)."
        )
    subprocess.run(
        ["ffmpeg", "-y", "-hide_banner", "-loglevel", "error",
         "-i", str(video), "-i", str(audio), "-map", "0:v:0", "-map", "1:a:0",
         "-c:v", "copy", "-c:a", "aac", "-b:a", "192k", "-movflags", "+faststart", str(output)],
        check=True,
    )
    final = probe(output)
    types = {stream.get("codec_type") for stream in final["streams"]}
    if not {"video", "audio"}.issubset(types):
        raise SystemExit(f"Export is missing a video or audio stream: {types}")
    print(f"Verified {output}: {final['format']['duration']}s, video + audio streams, {output.stat().st_size} bytes")


if __name__ == "__main__":
    main()
