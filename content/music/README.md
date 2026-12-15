# On the Record

[The record collection](https://timothywheels.com/music/) reads every published music entry. [Know Your Value](https://timothywheels.com/music/know-your-value/) is TW-001. The latest number comes to the front of the crate. With two or more records, the collection adds previous and next buttons, ordering and continuous playback.

## Add a record

Each song uses the same two files, plus its own audio and images. Use a short lowercase slug such as `next-single` in both filenames. Keep unfinished music local. The repository is public and Hugo copies files under `static/` even when their page is a draft.

### 1. Assign the next number

Create `content/music/next-single.md`. Replace the example date with the release date. Assign a permanent integer one higher than the last catalog number. TW-002 uses `releaseNumber: 2`.

```yaml
---
title: "Song title"
description: "One sentence about this song."
track: "next-single"
releaseNumber: 2
date: 2027-01-01
draft: true
images:
  - "/images/music/next-single-og.jpg"
---
```

Production builds include future dates. Keep `draft: true` while preparing a release. Remove that line when the release is ready to publish.

### 2. Prepare the assets

| File | What goes there |
| --- | --- |
| `static/audio/music/next-single.mp3` | Full recording, under 25 MiB |
| `static/images/music/next-single-cover.webp` | Square sleeve. Keep the subject in the upper two-thirds where the crate shows it. |
| `static/images/music/next-single-og.jpg` | A 1200 × 630 link preview |
| `static/images/music/next-single-lyric-print.webp` | Optional poster for the liner notes |

Change the collection preview at `static/images/music/on-the-record.jpg` only when the series artwork changes. The wooden crate is a separate layer at `static/music/assets/crate.webp`.

### 3. Fill in the player data

Copy `data/music/tracks/know-your-value.json` to `data/music/tracks/next-single.json`. Replace all song-specific content, including image descriptions, credits, quotes, examples and links.

- Set `slug` to the same value as `track`. Update the title, artist and cover paths. Use `titleLines` to choose title breaks on the full record page.
- Generate the audio object from the master MP3 with the command below. It reads the recording locally using FFmpeg and prints its playback path, length and waveform. Paste that object as the value of `audio`.
- Each entry in `cues` is an elapsed time in seconds followed by one lyric. Use increasing times. For a long instrumental outro, add `lyricsEndSeconds` inside `audio` after the last lyric starts.
- Each sleeve chapter uses a `name` and a `cueIndex`. The first lyric is index 0. A liner poster can also jump to a lyric using `linerNotes.figureCue`.
- Omit `linerNotes` or `sideB` when a release has no corresponding material. For a speaking exercise, use a label and placeholder for each prompt, and a matching example line. The exercise runs in the listener’s browser.

```sh
python3 tools/music-audio.py static/audio/music/next-single.mp3
```

### 4. Check the release

Use accurate public credits. For AI-produced music, the credit is “Music produced with AI tools.” Include a brief, non-sensitive summary in `rights.lyricsAuthor`, `rights.musicProduction` and `rights.proofOnFile`. Document any third-party permission locally. Never commit receipts, order numbers, private correspondence or account details.

After removing the draft flag in a local copy, run these commands with Hugo Extended 0.158.0 and Python 3.9 or newer.

```sh
python3 tools/check-music.py
python3 tools/build-preflight.py --environment local
hugo --gc --minify -F --baseURL https://timothywheels.com/
hugo server -F
```

Check the crate, sleeve, audio, cue timing, credits and phone layout on the local server. Confirm the homepage Music link and the return link from each record. The checker validates the files, numbering, timing and presence of credit fields. Listen through the recording to verify alignment and review the underlying permissions separately.

Keep streaming free and leave download and purchase links disabled. A public audio stream can still be saved. Open a pull request and verify both the build checks and the live deployment.
