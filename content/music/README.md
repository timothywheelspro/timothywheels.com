# Music Catalog (`/music/`)

Every track on `timothywheels.com/music/<slug>/` uses the shared `layouts/music/` template driven by one JSON file per track in `data/music/tracks/<slug>.json`. You do not need to edit HTML, CSS, or JavaScript to publish another song.

## Required Rights Gate (Read First)

- **No track goes live until its `rights` block is complete.** Every track data file in `data/music/tracks/<slug>.json` must include `rights.lyricsAuthor`, `rights.musicProduction`, and `rights.proofOnFile`. The Hugo build checks for these fields and stops if any are missing.
- **The `rights` block is strictly for internal records.** Because track JSON files live under Hugo's `data/` directory (not `static/`), Hugo reads them at build time and never publishes the raw JSON or renders the `rights` block on any public page.
- **Third-party work requires written permission first.** Featuring anyone else's work — vocals, samples, beats, photographs, video stills, artwork, or extended quotes — requires their written permission on file before the track can go live. Document the permission in `rights.thirdPartyPermissions`. Use no unapproved third-party footage or photos.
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
     - `linerNotes` (heading, pull quote, paragraphs, essay link, and cover artwork figure)
     - `credits` and `outboundLinks`
     - `sideB` (set `"enabled": false` if a track does not include a Side B exercise; Side B stays 100% client-side with zero data collection or form submission)
     - `buy.stripePaymentLink`: paste your Stripe Payment Link URL (pay what you want, $1 minimum). Until replaced with a real `https://` URL, the template renders a safe placeholder state rather than a broken link.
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
   - Confirm the page renders at `/music/<slug>/`, works at 390px width with no horizontal scroll, supports keyboard-only controls, and exposes none of the private `rights` metadata in `public/`.
   - Open a pull request for review before merging to `main`.
