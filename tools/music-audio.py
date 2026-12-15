#!/usr/bin/env python3
"""Print the audio object for a local MP3 using FFmpeg. No files are changed."""
import argparse
from array import array
import json
from math import sqrt
from pathlib import Path
import subprocess
import sys

RATE = 8000


def waveform(samples):
    """Split mono samples into equal time windows and normalize their RMS levels."""
    size = len(samples)
    count = min(148, size)
    levels = []
    for i in range(count):
        window = samples[i * size // count:(i + 1) * size // count]
        levels.append(sqrt(sum(x * x for x in window) / len(window)))
    peak = max(levels) or 1
    return [round(100 * level / peak) for level in levels]


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("mp3", type=Path)
    path = parser.parse_args().mp3
    if not path.is_file() or path.suffix.lower() != ".mp3":
        parser.error("provide a local MP3 file")
    try:
        pcm = subprocess.check_output([
            "ffmpeg", "-nostdin", "-v", "error", "-xerror", "-i", str(path.resolve()),
            "-map", "0:a:0", "-ac", "1", "-ar", str(RATE), "-f", "s16le", "-"
        ])
    except FileNotFoundError:
        parser.error("ffmpeg is required on PATH")
    except subprocess.CalledProcessError:
        parser.error("ffmpeg could not decode the recording")
    samples = array("h", pcm)
    if not samples:
        parser.error("the recording contains no audio samples")
    if sys.byteorder == "big":
        samples.byteswap()
    print(json.dumps({"src": f"/audio/music/{path.stem}.mp3",
                      "durationSeconds": len(samples) / RATE,
                      "amplitudes": waveform(samples)}, separators=(",", ":")))


if __name__ == "__main__":
    main()
