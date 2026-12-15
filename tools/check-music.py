#!/usr/bin/env python3
"""Validate published On the Record entries and player data. Standard library only."""
import json
import math
from pathlib import Path
import re
import sys

ROOT = Path(__file__).resolve().parents[1]
STATIC = ROOT / "static"


class InvalidRelease(Exception):
    """Only field names and validation rules belong in public CI logs."""


def require(condition, message):
    if not condition:
        raise InvalidRelease(message)


def text(value):
    return isinstance(value, str) and bool(value.strip())


def number(value):
    return type(value) is int or (type(value) is float and math.isfinite(value))


def entry(page):
    # Only the three top-level YAML scalars used for catalog lookup are needed.
    lines = page.read_text(encoding="utf-8-sig").splitlines()
    require(lines and lines[0] == "---" and "---" in lines[1:], "expected YAML front matter")
    fields = {}
    for line in lines[1:lines.index("---", 1)]:
        key, sep, value = line.partition(":")
        key = key.rstrip().lower()
        if sep and key in {"draft", "track", "releasenumber"}:
            require(key not in fields, f"duplicate {key} field")
            fields[key] = value.partition("#")[0].strip()
    if fields.get("draft", "").lower() == "true":
        return None
    release = fields.get("releasenumber", "")
    require(re.fullmatch("[1-9][0-9]*", release), "releaseNumber must be a positive integer")
    slug = fields.get("track", page.stem).strip("\"'")
    require(slug and Path(slug).name == slug and slug != "..", "invalid track slug")
    return release, slug


def asset(url, field):
    require(text(url) and url.startswith("/") and not url.startswith("//"),
            f"{field} must point to a site asset")
    path = (STATIC / url[1:]).resolve()
    require(path.is_relative_to(STATIC) and path.is_file() and path.stat().st_size,
            f"{field} must point to a nonempty file under static/")
    require(path.stat().st_size <= 25 * 1024 * 1024, f"{field} exceeds 25 MiB")


def check_player(track):
    audio = track.get("audio")
    require(isinstance(audio, dict), "missing audio object")
    asset(audio.get("src"), "audio.src")
    duration = audio.get("durationSeconds")
    require(number(duration) and duration > 0, "audio.durationSeconds must be positive")
    end = audio.get("lyricsEndSeconds", duration)
    require(number(end) and 0 < end <= duration, "audio.lyricsEndSeconds outside the track")
    bars = audio.get("amplitudes")
    require(isinstance(bars, list) and bars and all(number(v) and 0 <= v <= 100 for v in bars),
            "audio.amplitudes needs waveform samples from 0 to 100")

    cues = track.get("cues")
    require(isinstance(cues, list) and cues, "missing lyric cues")
    previous = -1
    for i, cue in enumerate(cues):
        require(isinstance(cue, list) and len(cue) == 2 and number(cue[0]) and text(cue[1]),
                f"cues[{i}] must contain seconds and a lyric")
        require(0 <= cue[0] < end and cue[0] > previous,
                f"cues[{i}] must advance in time and precede the end of the lyrics")
        previous = cue[0]

    chapters = track.get("chapters")
    require(isinstance(chapters, list) and chapters, "missing sleeve chapters")
    previous = -1
    for i, chapter in enumerate(chapters):
        require(isinstance(chapter, dict) and text(chapter.get("name")),
                f"chapters[{i}] needs a name")
        index = chapter.get("cueIndex")
        require(type(index) is int and previous < index < len(cues),
                f"chapters[{i}].cueIndex must reference a cue in ascending order")
        previous = index

    notes = track.get("linerNotes", {})
    require(isinstance(notes, dict), "linerNotes must be an object")
    if "figureCue" in notes:
        index = notes["figureCue"]
        require(type(index) is int and 0 <= index < len(cues),
                "linerNotes.figureCue must reference a lyric cue")
    if notes.get("figureImage") or "figureCue" in notes:
        asset(notes.get("figureImage"), "linerNotes.figureImage")
        require(text(notes.get("figureAlt")), "missing linerNotes.figureAlt")


def check_track(slug):
    path = ROOT / "data/music/tracks" / (slug + ".json")
    require(path.is_file(), "track JSON missing under data/music/tracks/")
    track = json.loads(path.read_text(encoding="utf-8"))
    require(isinstance(track, dict) and track.get("slug") == slug,
            "track slug must match its JSON filename")
    for key in ("title", "artist"):
        require(text(track.get(key)), f"missing {key}")
    rights = track.get("rights")
    for key in ("lyricsAuthor", "musicProduction", "proofOnFile"):
        require(isinstance(rights, dict) and text(rights.get(key)), f"missing rights.{key}")
    cover = track.get("cover")
    require(isinstance(cover, dict) and text(cover.get("alt")), "missing cover.alt")
    asset(cover.get("src"), "cover.src")
    asset(cover.get("ogImage"), "cover.ogImage")
    if track.get("lyricsFile"):
        require(isinstance(track["lyricsFile"], dict), "lyricsFile must be an object")
        asset(track["lyricsFile"].get("src"), "lyricsFile.src")
    check_player(track)


def main():
    releases, tracks = set(), set()
    failures = 0
    for page in sorted((ROOT / "content/music").glob("*.md")):
        if page.stem.lower() in {"_index", "readme"}:
            continue
        try:
            item = entry(page)
            if item is None:
                continue
            release, slug = item
            require(release not in releases, "duplicate releaseNumber")
            require(slug not in tracks, "duplicate track")
            releases.add(release)
            tracks.add(slug)
            check_track(slug)
        except InvalidRelease as exc:
            print(f"{page.name} — {exc}", file=sys.stderr)
            failures += 1
        except (OSError, ValueError):
            print(f"{page.name} — check file access, UTF-8 and JSON syntax", file=sys.stderr)
            failures += 1
    if failures:
        return 1
    print(f"Music catalog passed ({len(tracks)} published).")
    return 0


if __name__ == "__main__":
    sys.exit(main())
