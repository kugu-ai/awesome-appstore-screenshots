# Apple App Store Top Apps: Screenshot Specs & ASO Metadata (2026)

**Version:** 1.0.0 · **Snapshot Date:** 2026-12-14 · **Storefront:** US iOS App Store · **License:** CC0 1.0 (Factual Metadata)

## Context
Mobile growth teams, iOS engineers, and ASO researchers frequently debate how many screenshots top apps publish, whether teams upload PNG or JPEG to App Store Connect, and how quickly publishers adopt Apple's 6.9-inch (`1320 × 2868`) slot conventions. Yet most public App Store datasets on Kaggle are legacy tabular dumps that omit screenshot-level structure.

This dataset provides a **clean, slot-level factual audit of 26 major US App Store iOS apps and 192 iPhone screenshot assets**, combining parsed Apple CDN uploader filenames with official Apple iTunes Lookup API records.

## Content
| File | Rows | Columns | Description |
|---|---:|---:|---|
| `apps.csv` | 26 | 27 | App-level metadata (official genre, rating, rating count, release date, title length) + screenshot counts, PNG/JPEG splits, and display-size filename hints. |
| `screenshots.csv` | 192 | 11 | Slot-level table (slots 1–8) with original uploaded filename, file extension (`png`/`jpg`), display-size hint (`6.9-inch`, `6.7-inch`, `6.5-inch`, `6.3-inch`, `none`), `no_alpha` flag, and public CDN URL. |
| `summary.json` | — | — | Exact precomputed aggregates for instant verification. |

## Key Findings (v1.0)
- **Screenshot Counts:** Mean **7.38**, median **8**, range **5–8**. **69.2%** (18/26) of apps publish 8 screenshots.
- **Original Upload Format:** Almost an exact 50/50 split — **98 PNGs (51.0%)** vs **94 JPEGs (49.0%)**.
  - **10 apps** are 100% PNG (`Google Gemini`, `Photoroom`, `Headspace`, `Libby`, `Sky Guide`, `Day One`, `Flighty`, `Letterboxd`, `VSCO`, `Too Good To Go`).
  - **11 apps** are 100% JPEG (`BetterMe`, `HBO Max`, `Grok`, `CapCut`, `FlickReels`, `Strava`, `Shazam`, `Vivino`, `Yuka`, `Finch`, `Splitwise`).
  - **5 apps (19.2%)** mix PNG and JPEG in the same live listing (`ELSA Speak`, `PictureThis`, `Nike SNKRS`, `Kitchen Stories`, `AllTrails`), typically reflecting incremental slot updates.
- **Display-Size Filename Conventions (Parsed Strictly on Uploader Filename):**
  - `6.9-inch` / `1320px`: **3 apps** (`BetterMe`, `ELSA Speak`, `Day One`)
  - `6.7-inch` / `1290px`: **3 apps** (`HBO Max`, `Sky Guide`, `AllTrails`)
  - `6.5-inch` / `1284px`: **5 apps** (`Google Gemini`, `Strava`, `Shazam`, `PictureThis`, `Nike SNKRS`)
  - `6.3-inch` / `1206px`: **1 app** (`Photoroom`)
  - Neutral / custom filenames: **14 apps** (53.8%)
- **App Store Title Length:** Mean **23.9 characters** against Apple's 30-character cap.
- **Real-World ASO Workflow Clues:** Source filenames reveal real production practices such as explicit alpha-channel fixes (`Elsa_Corp_Elsa_Speak_US_iOS_6.9_Screenshots_260615_02_no_alpha.png`), A/B test hooks (`ASO-Screens-Refresh_1A-_Hook_A_-_Image_1.png`), and narrative slot labeling (`1_iOS_Hero_Static`, `8_iOS_Credibility_Numeric`).

## Methodology & Compliance
- **Zero copyrighted third-party binaries:** This dataset contains strictly factual metadata and public URLs—no third-party screenshot image binaries or full marketing copy are redistributed.
- **Strict filename parsing:** Display-size hints are extracted **only** from the original uploaded filename segment immediately preceding Apple's `/1320x2868bb.webp` CDN delivery suffix, avoiding false positives from CDN delivery dimensions or UUID hashes.
- **Reproducible pipeline:** Built with a single zero-dependency Node.js script (`scripts/build_dataset.mjs`) using Apple's official public `itunes.apple.com/lookup` endpoint.

## Limitations & Roadmap
- v1.0 is a **26-app convenience sample** curated across 12+ App Store genres for visual and ASO study—not a random sample of the entire App Store.
- It captures listing structure and technical upload conventions; it does **not** measure App Store conversion rates or install lift.
- **Planned v2.0:** Scale to 500–2,000+ top US apps across all 24 App Store categories with weekly historical snapshots.

## Companion Resources
- **Open-Source Repository & Visual Redesign Gallery:** [kugu-ai/awesome-appstore-screenshots](https://github.com/kugu-ai/awesome-appstore-screenshots)
- **Web Study & Interactive Tools:** [kugu.ai/studies/screenshot-count-analysis](https://kugu.ai/studies/screenshot-count-analysis/)
- **Maintainer:** Curated by Musa Kurel ([Kugu](https://kugu.ai))

## Suggested Citation
> Kurel, M. / Kugu (2026). *Apple App Store Top Apps: Screenshot Specs & ASO Metadata (2026)* [Dataset, v1.0.0]. GitHub & Kaggle. https://github.com/kugu-ai/awesome-appstore-screenshots
