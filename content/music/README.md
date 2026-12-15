# Music Catalog (`/music/`)

Every track on `timothywheels.com/music/<slug>/` uses the shared `layouts/music/` template driven by one JSON file per track in `data/music/tracks/<slug>.json`. You do not need to edit HTML, CSS, or JavaScript to publish another song.

## Required Rights Gate (Read First)

- **No track goes live until its `rights` block is complete.** Every track data file in `data/music/tracks/<slug>.json` must include `rights.lyricsAuthor`, `rights.musicProduction`, and `rights.proofOnFile`. The Hugo build checks for these fields and stops if any are missing.
- The source repository is public. Keep only a short non-sensitive summary here. Store receipts, permission letters, account information and order numbers locally. The page omits the rights summary from client data.
- Document the basis for using third-party work in your local records. Keep private evidence out of this repository.
- **Public AI credit convention:** Keep the public credit as `"Music produced with AI tools."` Do not name or link specific audio generation vendors on public pages.

## How to Add a Track

1. **Prepare the assets**
   - Audio file: place the streaming MP3 at `static/audio/music/<slug>.mp3`. Keep every single file well under Cloudflare Pages' **25 MiB** per-file limit.
   - Cover artwork: place the 1:1 web cover at `static/images/music/<slug>-cover.webp` and a 1200×630 link-preview image at `static/images/music/<slug>-og.jpg`. Use only original or cleared artwork.
   - Optional lyrics sheet: place the plain-text lyrics at `static/downloads/music/<slug>-lyrics.txt`.

2. **Create the track data file**
   - Copy `data/music/tracks/know-your-value.json` to `data/music/tracks/<slug>.json`.
   - Update:
     - `slug`, `title`, `titleLines`, `artist`, `description`, `featuredQuote`
     - `audio` (`src`, `durationSeconds`, `lyricsEndSeconds`, `amplitudes` waveform array)
     - `cover` (`src`, `ogImage`, `alt`)
     - `chapters` and timed `cues` (`[seconds, "lyric line"]`)
     - `linerNotes` (heading, pull quote, paragraphs, essay link, and artwork figure with optional zero-based `figureCue` for a playable lyric poster)
     - `credits` and `outboundLinks`
     - `sideB` (set `"enabled": false` if a track does not include a Side B exercise; Side B stays 100% client-side with zero data collection or form submission)
     - The player streams for free. Leave checkout and audio download links off the page. Anyone who can play a public stream can still save the audio.
     - `rights`: complete `lyricsAuthor`, `musicProduction`, `proofOnFile`, and `thirdPartyPermissions` before publishing.

3. **Create the content entry**
   - Add `content/music/<slug>.md` with front matter pointing to the track file:

```yaml
---
title: "Track Title"
description: "Short page description for search and social previews."
track: "<slug>"
images:
  - "/images/music/<slug>-og.jpg"
---
```

4. **Preview and verify**
   - Build locally with Hugo Extended `0.158.0` (`python3 tools/build-preflight.py --environment local && hugo --gc --minify -F`).
   - Confirm the page renders at `/music/<slug>/`, works at 390px width with no horizontal scroll, supports keyboard-only controls, and exposes none of the `rights` metadata in `public/`.
   - Open a pull request for review before merging to `main`.
