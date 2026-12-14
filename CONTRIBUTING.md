# Contributing to Awesome App Store Screenshots

Contributions are welcome across **three areas**:

## 1. Add Your App's Original Screenshots
Have a great iOS App Store screenshot set you own the rights to?
1. Resize previews to lightweight portrait WebP (`460 × 999` or `~440px` wide, `< 120 KB` each) and place them under `screenshots/original/<your-app-slug>/01.webp ... 06.webp`.
2. Add your app entry (name, category, official App Store link, and brief design notes) to `README.md`.
3. Confirm in your PR description that you own or have permission to share the images under CC BY 4.0 or MIT.

## 2. Expand the Open Dataset (`data/`)
We are scaling the study from our **v1.0 26-app baseline (192 assets)** to **500–2,000+ apps across all 24 US App Store categories**.
- Only commit **factual metadata** (official iTunes Lookup API fields, parsed source extensions, display-size filename hints, and public CDN URLs).
- **Do not commit third-party copyrighted screenshot binaries** or full copied marketing descriptions into `data/`.
- Run `node scripts/build_dataset.mjs` and confirm `data/apps.csv`, `data/screenshots.csv`, and `data/summary.json` pass schema checks.

## 3. Add Tools, Guides, or Notebooks
- Open a PR adding verified App Store screenshot generators, open-source tooling (e.g., Fastlane, Koubou, Simulator capture scripts), Apple spec guides, or EDA notebooks in `notebooks/`.
- Keep descriptions factual, neutral, and concise (one line per tool, noting pricing model and open-source status).
