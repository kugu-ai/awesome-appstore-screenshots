# Awesome App Store Screenshots [![Awesome](https://awesome.re/badge.svg)](https://awesome.re)

<p align="center">
  <img src="assets/kaggle-banner-1900x400.png" alt="Awesome App Store Screenshots & 2026 Dataset Banner" width="100%" />
</p>

[![Apps](https://img.shields.io/badge/Apps_Showcased-29-0ea5e9)](#26-major-us-ios-app-redesign-studies) [![Screenshots](https://img.shields.io/badge/Screens_Included-111-10b981)](#26-major-us-ios-app-redesign-studies) [![Kaggle Dataset](https://img.shields.io/badge/Kaggle-10.0_Usability-20BEFF?logo=kaggle&logoColor=white)](https://www.kaggle.com/datasets/musakurel/apple-app-store-screenshots-specs-2026) [![DOI](https://img.shields.io/badge/DOI-10.34740%2Fkaggle%2Fdsv%2F24201827-blue)](https://doi.org/10.34740/kaggle/dsv/24201827) [![Dataset](https://img.shields.io/badge/Dataset-26_Apps_%7C_192_Assets-6366f1)](#2026-us-app-store-screenshot-dataset-kaggle-ready) [![Metadata License](https://img.shields.io/badge/Data_License-CC0_1.0-lightgrey)](LICENSE) [![Code License](https://img.shields.io/badge/Code_License-MIT-lightgrey)](LICENSE)

> A curated visual gallery of **29 iOS App Store screenshot campaigns (111 screens)** paired with an open, reproducible **26-app US App Store screenshot specs & ASO metadata dataset (192 assets)**, starter Kaggle EDA notebook, and 2026 Apple submission guidelines.

## Contents

- [2026 US App Store Screenshot Dataset (Kaggle-Ready)](#2026-us-app-store-screenshot-dataset-kaggle-ready)
- [2026 Apple iPhone Screenshot Specifications](#2026-apple-iphone-screenshot-specifications)
- [Original App Showcases (3 Apps · 15 Screens)](#original-app-showcases)
- [26 Major US iOS App Redesign Studies (96 Screens)](#26-major-us-ios-app-redesign-studies)
  - [Health & Food (1)](#health-food)
  - [Navigation & Outdoors (1)](#navigation-outdoors)
  - [Travel (1)](#travel)
  - [Health & Fitness (4)](#health-fitness)
  - [AI & Productivity (2)](#ai-productivity)
  - [Photo & Video (3)](#photo-video)
  - [Entertainment & Social (1)](#entertainment-social)
  - [Entertainment (2)](#entertainment)
  - [Music (1)](#music)
  - [Food & Drink (3)](#food-drink)
  - [Education (1)](#education)
  - [Reference & Education (2)](#reference-education)
  - [Books (1)](#books)
  - [Productivity & Journaling (1)](#productivity-journaling)
  - [Shopping (1)](#shopping)
  - [Finance (1)](#finance)
- [Curated App Store Screenshot Tools & Resources](#curated-app-store-screenshot-tools--resources)
- [Contributing & Licensing](#contributing--licensing)

---

## 2026 US App Store Screenshot Dataset (Kaggle-Ready)

The [`data/`](data/) directory contains a clean, **CC0 1.0 factual metadata dataset** auditing **26 major US iOS App Store listings (192 iPhone screenshot assets)** as of `2026-12-14`.

| Metric | Observed Value | Source / Method |
| --- | --- | --- |
| Listings audited | **26 US iOS apps** | Archived US App Store manifest + official Apple iTunes Lookup API |
| Total iPhone screenshot assets | **192 slots** | Excludes app icons and Kugu redesign concepts |
| Screenshots per app | **Mean 7.38** · Median **8** · Range **5–8** | 69.2% (18/26) publish 8 screenshots |
| Original uploaded format | **98 PNG (51%)** · **94 JPEG (49%)** | Parsed strictly from original uploader filename before Apple's delivery suffix |
| App-level format consistency | **10 PNG-only** · **11 JPEG-only** · **5 Mixed** | 19.2% mix PNG & JPEG within the same live listing |
| Uploader display-size filename tags | 6.9″: **3** · 6.7″: **3** · 6.5″: **5** · 6.3″: **1** · Neutral: **14** | Regex parsed strictly on uploader source filename (no CDN suffix false positives) |
| Average App Store title length | **23.9 / 30 characters** | Official US App Store titles via `itunes.apple.com/lookup` |

### Dataset Files & Reproducibility
- **Kaggle Dataset (10.0 Usability):** [kaggle.com/datasets/musakurel/apple-app-store-screenshots-specs-2026](https://www.kaggle.com/datasets/musakurel/apple-app-store-screenshots-specs-2026) · **DataCite DOI:** [10.34740/kaggle/dsv/24201827](https://doi.org/10.34740/kaggle/dsv/24201827)
- [`data/apps.csv`](data/apps.csv) — App-level table (26 rows × 27 columns: official genre, rating, rating count, release dates, title length, screenshot count, PNG/JPEG counts, format consistency, display-size filename flags)
- [`data/screenshots.csv`](data/screenshots.csv) — Slot-level table (192 rows × 11 columns: slot 1–8 order, uploader source filename, extension, display-size hint, `no_alpha` flag, Apple CDN URL)
- [`data/summary.json`](data/summary.json) — Precomputed aggregate statistics
- [`data/dataset-metadata.json`](data/dataset-metadata.json) — Kaggle 10.0-usability schema metadata (all columns documented)
- [`notebooks/app_store_screenshots_eda.ipynb`](notebooks/app_store_screenshots_eda.ipynb) — Starter Python EDA notebook (ready for Kaggle & local Jupyter)
- [`scripts/build_dataset.mjs`](scripts/build_dataset.mjs) — Zero-dependency Node.js script to rebuild the dataset from scratch
- **Web write-up:** [kugu.ai/studies/screenshot-count-analysis](https://kugu.ai/studies/screenshot-count-analysis/)

---

## 2026 Apple iPhone Screenshot Specifications

| Display Slot | Recommended Portrait Size | Accepted Alternatives | Format Requirements |
| --- | --- | --- | --- |
| **6.9″ iPhone (Primary 2026 slot)** | `1320 × 2868 px` | `1290 × 2796 px`, `1260 × 2736 px` | Flattened RGB PNG or JPEG, **no alpha transparency** |
| **6.3″ / 6.1″ iPhone (Medium)** | `1206 × 2622 px` | `1179 × 2556 px` | Flattened RGB PNG or JPEG, **no alpha transparency** |
| **Max screenshots per localization** | Up to **10** (first **3** appear in search results) | Portrait or landscape | sRGB color space recommended |

---

## Original App Showcases

Full original App Store screenshot sets authored by the Kugu team (licensed CC BY 4.0):

### SpeechGen — AI Voice & TTS
**Productivity · Audio** · 6 screens · [Live preview ↗](https://kugu.ai/#demo)

Original 6-screen campaign pairing clean voice-studio UI with crisp typographic hierarchy and workflow clarity.

<p align="left"><a href="screenshots/original/speechgen/01.webp"><img src="screenshots/original/speechgen/01.webp" width="132" alt="SpeechGen — AI Voice & TTS screenshot 1" /></a> <a href="screenshots/original/speechgen/02.webp"><img src="screenshots/original/speechgen/02.webp" width="132" alt="SpeechGen — AI Voice & TTS screenshot 2" /></a> <a href="screenshots/original/speechgen/03.webp"><img src="screenshots/original/speechgen/03.webp" width="132" alt="SpeechGen — AI Voice & TTS screenshot 3" /></a> <a href="screenshots/original/speechgen/04.webp"><img src="screenshots/original/speechgen/04.webp" width="132" alt="SpeechGen — AI Voice & TTS screenshot 4" /></a> <a href="screenshots/original/speechgen/05.webp"><img src="screenshots/original/speechgen/05.webp" width="132" alt="SpeechGen — AI Voice & TTS screenshot 5" /></a> <a href="screenshots/original/speechgen/06.webp"><img src="screenshots/original/speechgen/06.webp" width="132" alt="SpeechGen — AI Voice & TTS screenshot 6" /></a></p>

### Pete AI — Pet Video Maker
**Photo & Video · AI Video** · 6 screens · [Live preview ↗](https://kugu.ai/#demo)

Original 6-screen App Store campaign showing talking pet videos, viral templates, and director camera controls.

<p align="left"><a href="screenshots/original/pete-ai/01.webp"><img src="screenshots/original/pete-ai/01.webp" width="132" alt="Pete AI — Pet Video Maker screenshot 1" /></a> <a href="screenshots/original/pete-ai/02.webp"><img src="screenshots/original/pete-ai/02.webp" width="132" alt="Pete AI — Pet Video Maker screenshot 2" /></a> <a href="screenshots/original/pete-ai/03.webp"><img src="screenshots/original/pete-ai/03.webp" width="132" alt="Pete AI — Pet Video Maker screenshot 3" /></a> <a href="screenshots/original/pete-ai/04.webp"><img src="screenshots/original/pete-ai/04.webp" width="132" alt="Pete AI — Pet Video Maker screenshot 4" /></a> <a href="screenshots/original/pete-ai/05.webp"><img src="screenshots/original/pete-ai/05.webp" width="132" alt="Pete AI — Pet Video Maker screenshot 5" /></a> <a href="screenshots/original/pete-ai/06.webp"><img src="screenshots/original/pete-ai/06.webp" width="132" alt="Pete AI — Pet Video Maker screenshot 6" /></a></p>

### Ridge — Outdoor & Trail Companion
**Navigation · Outdoors** · 3 screens · [Live preview ↗](https://kugu.ai/#demo)

Original 3-screen minimalist campaign highlighting elevation contours, route cards, and clean outdoor palette.

<p align="left"><a href="screenshots/original/ridge/01.webp"><img src="screenshots/original/ridge/01.webp" width="210" alt="Ridge — Outdoor & Trail Companion screenshot 1" /></a> <a href="screenshots/original/ridge/02.webp"><img src="screenshots/original/ridge/02.webp" width="210" alt="Ridge — Outdoor & Trail Companion screenshot 2" /></a> <a href="screenshots/original/ridge/03.webp"><img src="screenshots/original/ridge/03.webp" width="210" alt="Ridge — Outdoor & Trail Companion screenshot 3" /></a></p>

---

## 26 Major US iOS App Redesign Studies

> *Note: Every set below is an independent visual redesign concept created with [Kugu](https://kugu.ai) for App Store design research, unaffiliated with the featured brands. Click **US App Store ↗** on any app to view the publisher's official live listing, or view side-by-side Before/After studies on [kugu.ai/gallery](https://kugu.ai/gallery/). Six featured apps include extended **6-screen** sequences.*

### Health & Food

#### Yuka — [US App Store ↗](https://apps.apple.com/us/app/yuka-food-cosmetic-scanner/id1092799236)
Live listing: **6 screenshots** (100% JPEG) · Health & Fitness · ★ 4.82 (103,574 ratings) · Concept: **6 screens**

Editorial food & cosmetic scanning — keeps the 8/100 score legible in the opening hero, zooms ingredient warnings, and places healthier swaps side by side.

<p align="left"><a href="screenshots/concepts/yuka/01.webp"><img src="screenshots/concepts/yuka/01.webp" width="132" alt="Yuka concept screenshot 1" /></a> <a href="screenshots/concepts/yuka/02.webp"><img src="screenshots/concepts/yuka/02.webp" width="132" alt="Yuka concept screenshot 2" /></a> <a href="screenshots/concepts/yuka/03.webp"><img src="screenshots/concepts/yuka/03.webp" width="132" alt="Yuka concept screenshot 3" /></a> <a href="screenshots/concepts/yuka/04.webp"><img src="screenshots/concepts/yuka/04.webp" width="132" alt="Yuka concept screenshot 4" /></a> <a href="screenshots/concepts/yuka/05.webp"><img src="screenshots/concepts/yuka/05.webp" width="132" alt="Yuka concept screenshot 5" /></a> <a href="screenshots/concepts/yuka/06.webp"><img src="screenshots/concepts/yuka/06.webp" width="132" alt="Yuka concept screenshot 6" /></a></p>

### Navigation & Outdoors

#### AllTrails — [US App Store ↗](https://apps.apple.com/us/app/alltrails-hike-bike-run/id405075943)
Live listing: **8 screenshots** (2 PNG / 6 JPEG) · Health & Fitness · ★ 4.89 (1,044,526 ratings) · Concept: **6 screens**

Navigation & outdoors — pairs scenic trail photography with legible elevation profiles and route metrics hikers check before choosing a trail.

<p align="left"><a href="screenshots/concepts/alltrails/01.webp"><img src="screenshots/concepts/alltrails/01.webp" width="132" alt="AllTrails concept screenshot 1" /></a> <a href="screenshots/concepts/alltrails/02.webp"><img src="screenshots/concepts/alltrails/02.webp" width="132" alt="AllTrails concept screenshot 2" /></a> <a href="screenshots/concepts/alltrails/03.webp"><img src="screenshots/concepts/alltrails/03.webp" width="132" alt="AllTrails concept screenshot 3" /></a> <a href="screenshots/concepts/alltrails/04.webp"><img src="screenshots/concepts/alltrails/04.webp" width="132" alt="AllTrails concept screenshot 4" /></a> <a href="screenshots/concepts/alltrails/05.webp"><img src="screenshots/concepts/alltrails/05.webp" width="132" alt="AllTrails concept screenshot 5" /></a> <a href="screenshots/concepts/alltrails/06.webp"><img src="screenshots/concepts/alltrails/06.webp" width="132" alt="AllTrails concept screenshot 6" /></a></p>

### Travel

#### Flighty — [US App Store ↗](https://apps.apple.com/us/app/flighty-live-flight-tracker/id1358823008)
Live listing: **8 screenshots** (100% PNG) · Travel · ★ 4.85 (167,938 ratings) · Concept: **3 screens**

Dark aviation palette — leads with an active live flight card against a sunset horizon, followed by inbound delay tracking and the annual Flighty Passport.

<p align="left"><a href="screenshots/concepts/flighty/01.webp"><img src="screenshots/concepts/flighty/01.webp" width="210" alt="Flighty concept screenshot 1" /></a> <a href="screenshots/concepts/flighty/02.webp"><img src="screenshots/concepts/flighty/02.webp" width="210" alt="Flighty concept screenshot 2" /></a> <a href="screenshots/concepts/flighty/03.webp"><img src="screenshots/concepts/flighty/03.webp" width="210" alt="Flighty concept screenshot 3" /></a></p>

### Health & Fitness

#### BetterMe — [US App Store ↗](https://apps.apple.com/us/app/betterme-well-being-coach/id1264546236)
Live listing: **6 screenshots** (100% JPEG) · Health & Fitness · ★ 4.67 (715,601 ratings) · Concept: **3 screens**

Wellness coaching flow — pairs calm lifestyle framing with personalized workout and daily habit progress screens.

<p align="left"><a href="screenshots/concepts/betterme/01.webp"><img src="screenshots/concepts/betterme/01.webp" width="210" alt="BetterMe concept screenshot 1" /></a> <a href="screenshots/concepts/betterme/02.webp"><img src="screenshots/concepts/betterme/02.webp" width="210" alt="BetterMe concept screenshot 2" /></a> <a href="screenshots/concepts/betterme/03.webp"><img src="screenshots/concepts/betterme/03.webp" width="210" alt="BetterMe concept screenshot 3" /></a></p>

#### Strava — [US App Store ↗](https://apps.apple.com/us/app/strava-run-bike-walk/id426826309)
Live listing: **8 screenshots** (100% JPEG) · Health & Fitness · ★ 4.81 (383,487 ratings) · Concept: **3 screens**

Bold athletic narrative — opens on a single runner, threads the signature orange route across the middle frame, and closes on longitudinal progress.

<p align="left"><a href="screenshots/concepts/strava/01.webp"><img src="screenshots/concepts/strava/01.webp" width="210" alt="Strava concept screenshot 1" /></a> <a href="screenshots/concepts/strava/02.webp"><img src="screenshots/concepts/strava/02.webp" width="210" alt="Strava concept screenshot 2" /></a> <a href="screenshots/concepts/strava/03.webp"><img src="screenshots/concepts/strava/03.webp" width="210" alt="Strava concept screenshot 3" /></a></p>

#### Headspace — [US App Store ↗](https://apps.apple.com/us/app/headspace-sleep-meditation/id493145008)
Live listing: **8 screenshots** (100% PNG) · Health & Fitness · ★ 4.84 (973,700 ratings) · Concept: **3 screens**

Warm-to-night visual arc — carries a continuous horizon from daytime meditation into a dark sleep palette before the reader finishes the headline.

<p align="left"><a href="screenshots/concepts/headspace/01.webp"><img src="screenshots/concepts/headspace/01.webp" width="210" alt="Headspace concept screenshot 1" /></a> <a href="screenshots/concepts/headspace/02.webp"><img src="screenshots/concepts/headspace/02.webp" width="210" alt="Headspace concept screenshot 2" /></a> <a href="screenshots/concepts/headspace/03.webp"><img src="screenshots/concepts/headspace/03.webp" width="210" alt="Headspace concept screenshot 3" /></a></p>

#### Finch — [US App Store ↗](https://apps.apple.com/us/app/finch-self-care-pet/id1528595748)
Live listing: **8 screenshots** (100% JPEG) · Health & Fitness · ★ 4.95 (785,443 ratings) · Concept: **3 screens**

Playful self-care companion — highlights character charm and gentle habit milestones with soft pastel framing.

<p align="left"><a href="screenshots/concepts/finch/01.webp"><img src="screenshots/concepts/finch/01.webp" width="210" alt="Finch concept screenshot 1" /></a> <a href="screenshots/concepts/finch/02.webp"><img src="screenshots/concepts/finch/02.webp" width="210" alt="Finch concept screenshot 2" /></a> <a href="screenshots/concepts/finch/03.webp"><img src="screenshots/concepts/finch/03.webp" width="210" alt="Finch concept screenshot 3" /></a></p>

### AI & Productivity

#### Grok — [US App Store ↗](https://apps.apple.com/us/app/grok/id6670324846)
Live listing: **5 screenshots** (100% JPEG) · Productivity · ★ 4.87 (1,690,347 ratings) · Concept: **6 screens**

Focused AI prompt-to-output framing — demonstrates one distinct capability per frame with readable prompt context.

<p align="left"><a href="screenshots/concepts/grok/01.webp"><img src="screenshots/concepts/grok/01.webp" width="132" alt="Grok concept screenshot 1" /></a> <a href="screenshots/concepts/grok/02.webp"><img src="screenshots/concepts/grok/02.webp" width="132" alt="Grok concept screenshot 2" /></a> <a href="screenshots/concepts/grok/03.webp"><img src="screenshots/concepts/grok/03.webp" width="132" alt="Grok concept screenshot 3" /></a> <a href="screenshots/concepts/grok/04.webp"><img src="screenshots/concepts/grok/04.webp" width="132" alt="Grok concept screenshot 4" /></a> <a href="screenshots/concepts/grok/05.webp"><img src="screenshots/concepts/grok/05.webp" width="132" alt="Grok concept screenshot 5" /></a> <a href="screenshots/concepts/grok/06.webp"><img src="screenshots/concepts/grok/06.webp" width="132" alt="Grok concept screenshot 6" /></a></p>

#### Google Gemini — [US App Store ↗](https://apps.apple.com/us/app/google-gemini/id6477489729)
Live listing: **8 screenshots** (100% PNG) · Productivity · ★ 4.73 (2,552,339 ratings) · Concept: **3 screens**

Clean multi-modal AI framing — balances user prompt clarity and generated response legibility without shrinking chat UI controls.

<p align="left"><a href="screenshots/concepts/gemini/01.webp"><img src="screenshots/concepts/gemini/01.webp" width="210" alt="Google Gemini concept screenshot 1" /></a> <a href="screenshots/concepts/gemini/02.webp"><img src="screenshots/concepts/gemini/02.webp" width="210" alt="Google Gemini concept screenshot 2" /></a> <a href="screenshots/concepts/gemini/03.webp"><img src="screenshots/concepts/gemini/03.webp" width="210" alt="Google Gemini concept screenshot 3" /></a></p>

### Photo & Video

#### CapCut — [US App Store ↗](https://apps.apple.com/us/app/capcut-video-photo-editor/id1500855883)
Live listing: **8 screenshots** (100% JPEG) · Photo & Video · ★ 4.60 (1,130,078 ratings) · Concept: **3 screens**

Cause-and-effect video editing — connects timeline controls directly to the resulting visual output.

<p align="left"><a href="screenshots/concepts/capcut/01.webp"><img src="screenshots/concepts/capcut/01.webp" width="210" alt="CapCut concept screenshot 1" /></a> <a href="screenshots/concepts/capcut/02.webp"><img src="screenshots/concepts/capcut/02.webp" width="210" alt="CapCut concept screenshot 2" /></a> <a href="screenshots/concepts/capcut/03.webp"><img src="screenshots/concepts/capcut/03.webp" width="210" alt="CapCut concept screenshot 3" /></a></p>

#### Photoroom — [US App Store ↗](https://apps.apple.com/us/app/photoroom-ai-photo-video/id1455009060)
Live listing: **8 screenshots** (100% PNG) · Photo & Video · ★ 4.82 (232,547 ratings) · Concept: **6 screens**

Subject-cutout contrast — pairs before/after product cutouts with clean framing so background removal is immediately obvious.

<p align="left"><a href="screenshots/concepts/photoroom/01.webp"><img src="screenshots/concepts/photoroom/01.webp" width="132" alt="Photoroom concept screenshot 1" /></a> <a href="screenshots/concepts/photoroom/02.webp"><img src="screenshots/concepts/photoroom/02.webp" width="132" alt="Photoroom concept screenshot 2" /></a> <a href="screenshots/concepts/photoroom/03.webp"><img src="screenshots/concepts/photoroom/03.webp" width="132" alt="Photoroom concept screenshot 3" /></a> <a href="screenshots/concepts/photoroom/04.webp"><img src="screenshots/concepts/photoroom/04.webp" width="132" alt="Photoroom concept screenshot 4" /></a> <a href="screenshots/concepts/photoroom/05.webp"><img src="screenshots/concepts/photoroom/05.webp" width="132" alt="Photoroom concept screenshot 5" /></a> <a href="screenshots/concepts/photoroom/06.webp"><img src="screenshots/concepts/photoroom/06.webp" width="132" alt="Photoroom concept screenshot 6" /></a></p>

#### VSCO — [US App Store ↗](https://apps.apple.com/us/app/vsco-photo-editor-presets/id588013838)
Live listing: **7 screenshots** (100% PNG) · Photo & Video · ★ 4.69 (279,106 ratings) · Concept: **3 screens**

Split-frame preset showcase — lets the photo edit prove the value before introducing fine-grained adjustment controls.

<p align="left"><a href="screenshots/concepts/vsco/01.webp"><img src="screenshots/concepts/vsco/01.webp" width="210" alt="VSCO concept screenshot 1" /></a> <a href="screenshots/concepts/vsco/02.webp"><img src="screenshots/concepts/vsco/02.webp" width="210" alt="VSCO concept screenshot 2" /></a> <a href="screenshots/concepts/vsco/03.webp"><img src="screenshots/concepts/vsco/03.webp" width="210" alt="VSCO concept screenshot 3" /></a></p>

### Entertainment & Social

#### Letterboxd — [US App Store ↗](https://apps.apple.com/us/app/letterboxd/id1054271011)
Live listing: **8 screenshots** (100% PNG) · Social Networking · ★ 4.82 (88,482 ratings) · Concept: **6 screens**

Cinema editorial — connects a filmstrip opening directly to quick logging, ratings, and curated watchlists.

<p align="left"><a href="screenshots/concepts/letterboxd/01.webp"><img src="screenshots/concepts/letterboxd/01.webp" width="132" alt="Letterboxd concept screenshot 1" /></a> <a href="screenshots/concepts/letterboxd/02.webp"><img src="screenshots/concepts/letterboxd/02.webp" width="132" alt="Letterboxd concept screenshot 2" /></a> <a href="screenshots/concepts/letterboxd/03.webp"><img src="screenshots/concepts/letterboxd/03.webp" width="132" alt="Letterboxd concept screenshot 3" /></a> <a href="screenshots/concepts/letterboxd/04.webp"><img src="screenshots/concepts/letterboxd/04.webp" width="132" alt="Letterboxd concept screenshot 4" /></a> <a href="screenshots/concepts/letterboxd/05.webp"><img src="screenshots/concepts/letterboxd/05.webp" width="132" alt="Letterboxd concept screenshot 5" /></a> <a href="screenshots/concepts/letterboxd/06.webp"><img src="screenshots/concepts/letterboxd/06.webp" width="132" alt="Letterboxd concept screenshot 6" /></a></p>

### Entertainment

#### HBO Max — [US App Store ↗](https://apps.apple.com/us/app/hbo-max-stream-movies-tv/id1666653815)
Live listing: **6 screenshots** (100% JPEG) · Entertainment · ★ 4.87 (5,970,317 ratings) · Concept: **3 screens**

Streaming & offline travel — distinguishes browsing new series from one-tap offline movie downloads.

<p align="left"><a href="screenshots/concepts/hbo/01.webp"><img src="screenshots/concepts/hbo/01.webp" width="210" alt="HBO Max concept screenshot 1" /></a> <a href="screenshots/concepts/hbo/02.webp"><img src="screenshots/concepts/hbo/02.webp" width="210" alt="HBO Max concept screenshot 2" /></a> <a href="screenshots/concepts/hbo/03.webp"><img src="screenshots/concepts/hbo/03.webp" width="210" alt="HBO Max concept screenshot 3" /></a></p>

#### FlickReels — [US App Store ↗](https://apps.apple.com/us/app/flickreels-ai-story-drama/id6514312894)
Live listing: **7 screenshots** (100% JPEG) · Entertainment · ★ 4.76 (117,294 ratings) · Concept: **3 screens**

Short-form drama hooks — emphasizes high-contrast story discovery and vertical episode playback.

<p align="left"><a href="screenshots/concepts/flickreels/01.webp"><img src="screenshots/concepts/flickreels/01.webp" width="210" alt="FlickReels concept screenshot 1" /></a> <a href="screenshots/concepts/flickreels/02.webp"><img src="screenshots/concepts/flickreels/02.webp" width="210" alt="FlickReels concept screenshot 2" /></a> <a href="screenshots/concepts/flickreels/03.webp"><img src="screenshots/concepts/flickreels/03.webp" width="210" alt="FlickReels concept screenshot 3" /></a></p>

### Music

#### Shazam — [US App Store ↗](https://apps.apple.com/us/app/shazam-find-music-concerts/id284993459)
Live listing: **8 screenshots** (100% JPEG) · Music · ★ 4.89 (8,921,109 ratings) · Concept: **3 screens**

High-contrast music discovery — keeps the recognition button unmistakable at search-thumbnail scale, then bridges video discovery into the saved library.

<p align="left"><a href="screenshots/concepts/shazam/01.webp"><img src="screenshots/concepts/shazam/01.webp" width="210" alt="Shazam concept screenshot 1" /></a> <a href="screenshots/concepts/shazam/02.webp"><img src="screenshots/concepts/shazam/02.webp" width="210" alt="Shazam concept screenshot 2" /></a> <a href="screenshots/concepts/shazam/03.webp"><img src="screenshots/concepts/shazam/03.webp" width="210" alt="Shazam concept screenshot 3" /></a></p>

### Food & Drink

#### Vivino — [US App Store ↗](https://apps.apple.com/us/app/vivino-drink-the-right-wine/id414461255)
Live listing: **8 screenshots** (100% JPEG) · Food & Drink · ★ 4.84 (143,433 ratings) · Concept: **3 screens**

Wine label scanning — connects camera label scan to community rating clarity and taste profiles.

<p align="left"><a href="screenshots/concepts/vivino/01.webp"><img src="screenshots/concepts/vivino/01.webp" width="210" alt="Vivino concept screenshot 1" /></a> <a href="screenshots/concepts/vivino/02.webp"><img src="screenshots/concepts/vivino/02.webp" width="210" alt="Vivino concept screenshot 2" /></a> <a href="screenshots/concepts/vivino/03.webp"><img src="screenshots/concepts/vivino/03.webp" width="210" alt="Vivino concept screenshot 3" /></a></p>

#### Kitchen Stories — [US App Store ↗](https://apps.apple.com/us/app/kitchen-stories-easy-recipes/id771068291)
Live listing: **8 screenshots** (7 PNG / 1 JPEG) · Food & Drink · ★ 4.82 (22,775 ratings) · Concept: **3 screens**

Recipe step clarity — pairs appetizing dish photography with step-by-step cooking guidance.

<p align="left"><a href="screenshots/concepts/kitchen/01.webp"><img src="screenshots/concepts/kitchen/01.webp" width="210" alt="Kitchen Stories concept screenshot 1" /></a> <a href="screenshots/concepts/kitchen/02.webp"><img src="screenshots/concepts/kitchen/02.webp" width="210" alt="Kitchen Stories concept screenshot 2" /></a> <a href="screenshots/concepts/kitchen/03.webp"><img src="screenshots/concepts/kitchen/03.webp" width="210" alt="Kitchen Stories concept screenshot 3" /></a></p>

#### Too Good To Go — [US App Store ↗](https://apps.apple.com/us/app/too-good-to-go-end-food-waste/id1060683933)
Live listing: **6 screenshots** (100% PNG) · Food & Drink · ★ 4.93 (620,913 ratings) · Concept: **6 screens**

Surprise Bag food rescue — leads with local savings discovery, store pickup maps, and environmental impact.

<p align="left"><a href="screenshots/concepts/tgtg/01.webp"><img src="screenshots/concepts/tgtg/01.webp" width="132" alt="Too Good To Go concept screenshot 1" /></a> <a href="screenshots/concepts/tgtg/02.webp"><img src="screenshots/concepts/tgtg/02.webp" width="132" alt="Too Good To Go concept screenshot 2" /></a> <a href="screenshots/concepts/tgtg/03.webp"><img src="screenshots/concepts/tgtg/03.webp" width="132" alt="Too Good To Go concept screenshot 3" /></a> <a href="screenshots/concepts/tgtg/04.webp"><img src="screenshots/concepts/tgtg/04.webp" width="132" alt="Too Good To Go concept screenshot 4" /></a> <a href="screenshots/concepts/tgtg/05.webp"><img src="screenshots/concepts/tgtg/05.webp" width="132" alt="Too Good To Go concept screenshot 5" /></a> <a href="screenshots/concepts/tgtg/06.webp"><img src="screenshots/concepts/tgtg/06.webp" width="132" alt="Too Good To Go concept screenshot 6" /></a></p>

### Education

#### ELSA Speak — [US App Store ↗](https://apps.apple.com/us/app/elsa-speak-english-learning/id1083804886)
Live listing: **8 screenshots** (4 PNG / 4 JPEG) · Education · ★ 4.75 (115,707 ratings) · Concept: **3 screens**

Pronunciation feedback arc — traces live speaking practice directly into phoneme-level scoring and repeatable drills.

<p align="left"><a href="screenshots/concepts/elsa/01.webp"><img src="screenshots/concepts/elsa/01.webp" width="210" alt="ELSA Speak concept screenshot 1" /></a> <a href="screenshots/concepts/elsa/02.webp"><img src="screenshots/concepts/elsa/02.webp" width="210" alt="ELSA Speak concept screenshot 2" /></a> <a href="screenshots/concepts/elsa/03.webp"><img src="screenshots/concepts/elsa/03.webp" width="210" alt="ELSA Speak concept screenshot 3" /></a></p>

### Reference & Education

#### PictureThis — [US App Store ↗](https://apps.apple.com/us/app/picturethis-plant-identifier/id1252497129)
Live listing: **8 screenshots** (1 PNG / 7 JPEG) · Education · ★ 4.80 (1,125,655 ratings) · Concept: **3 screens**

Botanical reference — pairs close-up flower photography with instant identification, plant diagnosis, and care schedules.

<p align="left"><a href="screenshots/concepts/picturethis/01.webp"><img src="screenshots/concepts/picturethis/01.webp" width="210" alt="PictureThis concept screenshot 1" /></a> <a href="screenshots/concepts/picturethis/02.webp"><img src="screenshots/concepts/picturethis/02.webp" width="210" alt="PictureThis concept screenshot 2" /></a> <a href="screenshots/concepts/picturethis/03.webp"><img src="screenshots/concepts/picturethis/03.webp" width="210" alt="PictureThis concept screenshot 3" /></a></p>

#### Sky Guide — [US App Store ↗](https://apps.apple.com/us/app/sky-guide/id576588894)
Live listing: **8 screenshots** (100% PNG) · Reference · ★ 4.83 (383,412 ratings) · Concept: **3 screens**

Night-sky astronomy — opens on starfield AR identification and follows with celestial event calendars and visibility charts.

<p align="left"><a href="screenshots/concepts/skyguide/01.webp"><img src="screenshots/concepts/skyguide/01.webp" width="210" alt="Sky Guide concept screenshot 1" /></a> <a href="screenshots/concepts/skyguide/02.webp"><img src="screenshots/concepts/skyguide/02.webp" width="210" alt="Sky Guide concept screenshot 2" /></a> <a href="screenshots/concepts/skyguide/03.webp"><img src="screenshots/concepts/skyguide/03.webp" width="210" alt="Sky Guide concept screenshot 3" /></a></p>

### Books

#### Libby — [US App Store ↗](https://apps.apple.com/us/app/libby-the-library-app/id1076402606)
Live listing: **8 screenshots** (100% PNG) · Book · ★ 4.85 (4,673,520 ratings) · Concept: **3 screens**

Warm reading & audiobook flow — connects library card borrowing to catalog browsing and audio playback.

<p align="left"><a href="screenshots/concepts/libby/01.webp"><img src="screenshots/concepts/libby/01.webp" width="210" alt="Libby concept screenshot 1" /></a> <a href="screenshots/concepts/libby/02.webp"><img src="screenshots/concepts/libby/02.webp" width="210" alt="Libby concept screenshot 2" /></a> <a href="screenshots/concepts/libby/03.webp"><img src="screenshots/concepts/libby/03.webp" width="210" alt="Libby concept screenshot 3" /></a></p>

### Productivity & Journaling

#### Day One — [US App Store ↗](https://apps.apple.com/us/app/day-one-daily-journal-diary/id1044867788)
Live listing: **8 screenshots** (100% PNG) · Health & Fitness · ★ 4.83 (119,353 ratings) · Concept: **3 screens**

Editorial journaling — transitions from a photo memory entry to calendar streaks and On This Day archives.

<p align="left"><a href="screenshots/concepts/dayone/01.webp"><img src="screenshots/concepts/dayone/01.webp" width="210" alt="Day One concept screenshot 1" /></a> <a href="screenshots/concepts/dayone/02.webp"><img src="screenshots/concepts/dayone/02.webp" width="210" alt="Day One concept screenshot 2" /></a> <a href="screenshots/concepts/dayone/03.webp"><img src="screenshots/concepts/dayone/03.webp" width="210" alt="Day One concept screenshot 3" /></a></p>

### Shopping

#### Nike SNKRS — [US App Store ↗](https://apps.apple.com/us/app/nike-snkrs-sneakers-apparel/id911130812)
Live listing: **8 screenshots** (7 PNG / 1 JPEG) · Shopping · ★ 4.86 (1,424,355 ratings) · Concept: **3 screens**

Sneaker drop urgency — keeps release countdowns, sizing availability, and draw entry details crisp and scannable.

<p align="left"><a href="screenshots/concepts/snkrs/01.webp"><img src="screenshots/concepts/snkrs/01.webp" width="210" alt="Nike SNKRS concept screenshot 1" /></a> <a href="screenshots/concepts/snkrs/02.webp"><img src="screenshots/concepts/snkrs/02.webp" width="210" alt="Nike SNKRS concept screenshot 2" /></a> <a href="screenshots/concepts/snkrs/03.webp"><img src="screenshots/concepts/snkrs/03.webp" width="210" alt="Nike SNKRS concept screenshot 3" /></a></p>

### Finance

#### Splitwise — [US App Store ↗](https://apps.apple.com/us/app/splitwise/id458023433)
Live listing: **5 screenshots** (100% JPEG) · Finance · ★ 4.04 (30,327 ratings) · Concept: **3 screens**

Shared expense clarity — puts group balances and one-tap settle-up actions front and center.

<p align="left"><a href="screenshots/concepts/splitwise/01.webp"><img src="screenshots/concepts/splitwise/01.webp" width="210" alt="Splitwise concept screenshot 1" /></a> <a href="screenshots/concepts/splitwise/02.webp"><img src="screenshots/concepts/splitwise/02.webp" width="210" alt="Splitwise concept screenshot 2" /></a> <a href="screenshots/concepts/splitwise/03.webp"><img src="screenshots/concepts/splitwise/03.webp" width="210" alt="Splitwise concept screenshot 3" /></a></p>

---

## Curated App Store Screenshot Tools & Resources

### Open-Source & Developer Automation
- **[Fastlane Snapshot & Frameit](https://docs.fastlane.tools/actions/snapshot/)** — Automate iOS Simulator screenshot captures across locales and wrap them in device frames (MIT).
- **[Koubou](https://github.com/bitomule/koubou)** — Code-driven App Store screenshot generator using declarative YAML/Python templates (Open Source).
- **[@kuguai/cli](https://github.com/kugu-ai/kugu-cli)** — Open-source CLI & remote MCP server (`https://kugu.ai/mcp`) that turns 3 raw captures or an App Store URL into 1320 × 2868 iPhone PNGs ($0.97/image, $5 welcome credit, no subscription).

### Visual Design & Template Editors
- **[Figma](https://www.figma.com/)** — Industry standard for pixel-exact, fully editable layered App Store screenshot templates.
- **[AppScreens](https://appscreens.com/)** — Dedicated multi-language App Store & Google Play screenshot builder with bulk localization.
- **[Rotato](https://rotato.app/)** — 3D device mockup renderer for animated previews and tilted iPhone hero frames.
- **[Previewed](https://previewed.app/)** — Browser-based 2D/3D mockup studio for app store visuals.

### Free Browser Validation & Research Tools
- **[Apple App Store Connect Screenshot Specifications](https://developer.apple.com/help/app-store-connect/reference/app-information/screenshot-specifications/)** — Official Apple display dimensions and rules.
- **[Kugu Screenshot Checker](https://kugu.ai/tools/screenshot-checker/)** — Free local browser validator for 1320 × 2868 dimensions, file format, and PNG alpha-channel rejection checks.
- **[Kugu App Store Listing Preview](https://kugu.ai/tools/app-store-preview/)** — Preview how your icon, title, subtitle, and first 3 screenshots appear in US App Store search results.
- **[The Reproducible $5 Screenshot Benchmark Protocol](https://kugu.ai/studies/five-dollar-benchmark-protocol/)** — Open apples-to-apples rubric for evaluating screenshot tools.

---

## Contributing & Licensing

Want to add your app's original screenshots, expand the dataset toward 500–2,000+ apps, or contribute an EDA notebook? Read [CONTRIBUTING.md](CONTRIBUTING.md).

- **Code, Scripts & Notebooks:** MIT License
- **Factual Metadata (`data/`):** CC0 1.0 Public Domain
- **Visual Showcases (`screenshots/`, `assets/`):** CC BY 4.0 (Kugu)

See [LICENSE](LICENSE) for full details and third-party trademark notices.
