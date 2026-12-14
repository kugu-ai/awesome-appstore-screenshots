#!/usr/bin/env node
/**
 * Generates README.md deterministically from data/apps.csv, data/summary.json,
 * and the verified screenshot files under screenshots/.
 */

import { readFile, writeFile, readdir } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const ROOT = join(__dirname, '..')

function parseCsv(text) {
  const lines = text.trim().split('\n')
  const parseLine = line => {
    const out = []
    let cur = ''
    let inQuotes = false
    for (let i = 0; i < line.length; i++) {
      const ch = line[i]
      if (inQuotes) {
        if (ch === '"' && line[i + 1] === '"') {
          cur += '"'
          i++
        } else if (ch === '"') {
          inQuotes = false
        } else {
          cur += ch
        }
      } else if (ch === '"') {
        inQuotes = true
      } else if (ch === ',') {
        out.push(cur)
        cur = ''
      } else {
        cur += ch
      }
    }
    out.push(cur)
    return out
  }
  const headers = parseLine(lines[0])
  return lines.slice(1).map(l => {
    const vals = parseLine(l)
    return Object.fromEntries(headers.map((h, i) => [h, vals[i]]))
  })
}

const NOTES = {
  yuka: 'Editorial food & cosmetic scanning — keeps the 8/100 score legible in the opening hero, zooms ingredient warnings, and places healthier swaps side by side.',
  alltrails: 'Navigation & outdoors — pairs scenic trail photography with legible elevation profiles and route metrics hikers check before choosing a trail.',
  flighty: 'Dark aviation palette — leads with an active live flight card against a sunset horizon, followed by inbound delay tracking and the annual Flighty Passport.',
  headspace: 'Warm-to-night visual arc — carries a continuous horizon from daytime meditation into a dark sleep palette before the reader finishes the headline.',
  shazam: 'High-contrast music discovery — keeps the recognition button unmistakable at search-thumbnail scale, then bridges video discovery into the saved library.',
  letterboxd: 'Cinema editorial — connects a filmstrip opening directly to quick logging, ratings, and curated watchlists.',
  grok: 'Focused AI prompt-to-output framing — demonstrates one distinct capability per frame with readable prompt context.',
  gemini: 'Clean multi-modal AI framing — balances user prompt clarity and generated response legibility without shrinking chat UI controls.',
  photoroom: 'Subject-cutout contrast — pairs before/after product cutouts with clean framing so background removal is immediately obvious.',
  capcut: 'Cause-and-effect video editing — connects timeline controls directly to the resulting visual output.',
  vsco: 'Split-frame preset showcase — lets the photo edit prove the value before introducing fine-grained adjustment controls.',
  strava: 'Bold athletic narrative — opens on a single runner, threads the signature orange route across the middle frame, and closes on longitudinal progress.',
  betterme: 'Wellness coaching flow — pairs calm lifestyle framing with personalized workout and daily habit progress screens.',
  finch: 'Playful self-care companion — highlights character charm and gentle habit milestones with soft pastel framing.',
  dayone: 'Editorial journaling — transitions from a photo memory entry to calendar streaks and On This Day archives.',
  elsa: 'Pronunciation feedback arc — traces live speaking practice directly into phoneme-level scoring and repeatable drills.',
  libby: 'Warm reading & audiobook flow — connects library card borrowing to catalog browsing and audio playback.',
  hbo: 'Streaming & offline travel — distinguishes browsing new series from one-tap offline movie downloads.',
  flickreels: 'Short-form drama hooks — emphasizes high-contrast story discovery and vertical episode playback.',
  picturethis: 'Botanical reference — pairs close-up flower photography with instant identification, plant diagnosis, and care schedules.',
  skyguide: 'Night-sky astronomy — opens on starfield AR identification and follows with celestial event calendars and visibility charts.',
  snkrs: 'Sneaker drop urgency — keeps release countdowns, sizing availability, and draw entry details crisp and scannable.',
  vivino: 'Wine label scanning — connects camera label scan to community rating clarity and taste profiles.',
  kitchen: 'Recipe step clarity — pairs appetizing dish photography with step-by-step cooking guidance.',
  tgtg: 'Surprise Bag food rescue — leads with local savings discovery, store pickup maps, and environmental impact.',
  splitwise: 'Shared expense clarity — puts group balances and one-tap settle-up actions front and center.'
}

const ORIGINALS = [
  {
    slug: 'speechgen',
    name: 'SpeechGen — AI Voice & TTS',
    category: 'Productivity · Audio',
    note: 'Original 6-screen campaign pairing clean voice-studio UI with crisp typographic hierarchy and workflow clarity.',
    url: 'https://kugu.ai/#demo'
  },
  {
    slug: 'pete-ai',
    name: 'Pete AI — Pet Video Maker',
    category: 'Photo & Video · AI Video',
    note: 'Original 6-screen App Store campaign showing talking pet videos, viral templates, and director camera controls.',
    url: 'https://kugu.ai/#demo'
  },
  {
    slug: 'ridge',
    name: 'Ridge — Outdoor & Trail Companion',
    category: 'Navigation · Outdoors',
    note: 'Original 3-screen minimalist campaign highlighting elevation contours, route cards, and clean outdoor palette.',
    url: 'https://kugu.ai/#demo'
  }
]

const CATEGORY_ORDER = [
  'Health & Food',
  'Navigation & Outdoors',
  'Travel',
  'Health & Fitness',
  'AI & Productivity',
  'Photo & Video',
  'Entertainment & Social',
  'Entertainment',
  'Music',
  'Food & Drink',
  'Education',
  'Reference & Education',
  'Books',
  'Productivity & Journaling',
  'Shopping',
  'Finance'
]

function slugifyAnchor(str) {
  return str.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
}

function renderGalleryRow(paths, altPrefix, imgWidth) {
  const imgs = paths
    .map((p, idx) => `<a href="${p}"><img src="${p}" width="${imgWidth}" alt="${altPrefix} screenshot ${idx + 1}" /></a>`)
    .join(' ')
  return `<p align="left">${imgs}</p>`
}

async function main() {
  const apps = parseCsv(await readFile(join(ROOT, 'data/apps.csv'), 'utf8'))
  const summary = JSON.parse(await readFile(join(ROOT, 'data/summary.json'), 'utf8'))

  const byCat = new Map()
  for (const app of apps) {
    const cat = app.editorial_category
    if (!byCat.has(cat)) byCat.set(cat, [])
    byCat.get(cat).push(app)
  }

  const orderedCats = CATEGORY_ORDER.filter(c => byCat.has(c))
  for (const c of byCat.keys()) {
    if (!orderedCats.includes(c)) orderedCats.push(c)
  }

  // Count total screenshot files
  let totalConceptFiles = 0
  const conceptFileMap = new Map()
  for (const app of apps) {
    const dir = join(ROOT, 'screenshots/concepts', app.app_slug)
    const files = (await readdir(dir)).filter(f => f.endsWith('.webp')).sort()
    conceptFileMap.set(app.app_slug, files.map(f => `screenshots/concepts/${app.app_slug}/${f}`))
    totalConceptFiles += files.length
  }

  let totalOrigFiles = 0
  const origFileMap = new Map()
  for (const orig of ORIGINALS) {
    const dir = join(ROOT, 'screenshots/original', orig.slug)
    const files = (await readdir(dir)).filter(f => f.endsWith('.webp')).sort()
    origFileMap.set(orig.slug, files.map(f => `screenshots/original/${orig.slug}/${f}`))
    totalOrigFiles += files.length
  }

  const totalApps = apps.length + ORIGINALS.length
  const totalScreens = totalConceptFiles + totalOrigFiles

  let md = `# Awesome App Store Screenshots [![Awesome](https://awesome.re/badge.svg)](https://awesome.re)\n\n`
  md += `<p align="center">\n  <img src="assets/kaggle-banner-1900x400.png" alt="Awesome App Store Screenshots & 2026 Dataset Banner" width="100%" />\n</p>\n\n`
  md += `[![Apps](https://img.shields.io/badge/Apps_Showcased-${totalApps}-0ea5e9)](#26-major-us-ios-app-redesign-studies) `
  md += `[![Screenshots](https://img.shields.io/badge/Screens_Included-${totalScreens}-10b981)](#26-major-us-ios-app-redesign-studies) `
  md += `[![Kaggle Dataset](https://img.shields.io/badge/Kaggle-10.0_Usability-20BEFF?logo=kaggle&logoColor=white)](https://www.kaggle.com/datasets/musakurel/apple-app-store-screenshots-specs-2026) `
  md += `[![DOI](https://img.shields.io/badge/DOI-10.34740%2Fkaggle%2Fdsv%2F24201827-blue)](https://doi.org/10.34740/kaggle/dsv/24201827) `
  md += `[![Dataset](https://img.shields.io/badge/Dataset-26_Apps_%7C_192_Assets-6366f1)](#2026-us-app-store-screenshot-dataset-kaggle-ready) `
  md += `[![Metadata License](https://img.shields.io/badge/Data_License-CC0_1.0-lightgrey)](LICENSE) `
  md += `[![Code License](https://img.shields.io/badge/Code_License-MIT-lightgrey)](LICENSE)\n\n`

  md += `> A curated visual gallery of **${totalApps} iOS App Store screenshot campaigns (${totalScreens} screens)** paired with an open, reproducible **26-app US App Store screenshot specs & ASO metadata dataset (192 assets)**, starter Kaggle EDA notebook, and 2026 Apple submission guidelines.\n\n`

  md += `## Contents\n\n`
  md += `- [2026 US App Store Screenshot Dataset (Kaggle-Ready)](#2026-us-app-store-screenshot-dataset-kaggle-ready)\n`
  md += `- [2026 Apple iPhone Screenshot Specifications](#2026-apple-iphone-screenshot-specifications)\n`
  md += `- [Original App Showcases (3 Apps · ${totalOrigFiles} Screens)](#original-app-showcases)\n`
  md += `- [26 Major US iOS App Redesign Studies (${totalConceptFiles} Screens)](#26-major-us-ios-app-redesign-studies)\n`
  for (const cat of orderedCats) {
    const items = byCat.get(cat)
    md += `  - [${cat} (${items.length})](#${slugifyAnchor(cat)})\n`
  }
  md += `- [Curated App Store Screenshot Tools & Resources](#curated-app-store-screenshot-tools--resources)\n`
  md += `- [Contributing & Licensing](#contributing--licensing)\n\n`

  md += `---\n\n`
  md += `## 2026 US App Store Screenshot Dataset (Kaggle-Ready)\n\n`
  md += `The [\`data/\`](data/) directory contains a clean, **CC0 1.0 factual metadata dataset** auditing **${summary.apps_analyzed} major US iOS App Store listings (${summary.total_screenshots} iPhone screenshot assets)** as of \`${summary.snapshot_date}\`.\n\n`
  md += `| Metric | Observed Value | Source / Method |\n`
  md += `| --- | --- | --- |\n`
  md += `| Listings audited | **${summary.apps_analyzed} US iOS apps** | Archived US App Store manifest + official Apple iTunes Lookup API |\n`
  md += `| Total iPhone screenshot assets | **${summary.total_screenshots} slots** | Excludes app icons and Kugu redesign concepts |\n`
  md += `| Screenshots per app | **Mean ${summary.screenshots_per_app.mean}** · Median **${summary.screenshots_per_app.median}** · Range **${summary.screenshots_per_app.min}–${summary.screenshots_per_app.max}** | 69.2% (18/26) publish 8 screenshots |\n`
  md += `| Original uploaded format | **${summary.upload_format.png_assets} PNG (${summary.upload_format.png_share_pct}%)** · **${summary.upload_format.jpg_assets} JPEG (${summary.upload_format.jpg_share_pct}%)** | Parsed strictly from original uploader filename before Apple's delivery suffix |\n`
  md += `| App-level format consistency | **${summary.upload_format.app_level_consistency.png_only} PNG-only** · **${summary.upload_format.app_level_consistency.jpg_only} JPEG-only** · **${summary.upload_format.app_level_consistency.mixed} Mixed** | 19.2% mix PNG & JPEG within the same live listing |\n`
  md += `| Uploader display-size filename tags | 6.9″: **${summary.filename_display_hints_apps['6.9-inch']}** · 6.7″: **${summary.filename_display_hints_apps['6.7-inch']}** · 6.5″: **${summary.filename_display_hints_apps['6.5-inch']}** · 6.3″: **${summary.filename_display_hints_apps['6.3-inch']}** · Neutral: **${summary.filename_display_hints_apps.neutral_only}** | Regex parsed strictly on uploader source filename (no CDN suffix false positives) |\n`
  md += `| Average App Store title length | **${summary.average_title_char_length} / 30 characters** | Official US App Store titles via \`itunes.apple.com/lookup\` |\n\n`

  md += `### Dataset Files & Reproducibility\n`
  md += `- **Kaggle Dataset (10.0 Usability):** [kaggle.com/datasets/musakurel/apple-app-store-screenshots-specs-2026](https://www.kaggle.com/datasets/musakurel/apple-app-store-screenshots-specs-2026) · **DataCite DOI:** [10.34740/kaggle/dsv/24201827](https://doi.org/10.34740/kaggle/dsv/24201827)\n`
  md += `- [\`data/apps.csv\`](data/apps.csv) — App-level table (26 rows × 27 columns: official genre, rating, rating count, release dates, title length, screenshot count, PNG/JPEG counts, format consistency, display-size filename flags)\n`
  md += `- [\`data/screenshots.csv\`](data/screenshots.csv) — Slot-level table (192 rows × 11 columns: slot 1–8 order, uploader source filename, extension, display-size hint, \`no_alpha\` flag, Apple CDN URL)\n`
  md += `- [\`data/summary.json\`](data/summary.json) — Precomputed aggregate statistics\n`
  md += `- [\`data/dataset-metadata.json\`](data/dataset-metadata.json) — Kaggle 10.0-usability schema metadata (all columns documented)\n`
  md += `- [\`notebooks/app_store_screenshots_eda.ipynb\`](notebooks/app_store_screenshots_eda.ipynb) — Starter Python EDA notebook (ready for Kaggle & local Jupyter)\n`
  md += `- [\`scripts/build_dataset.mjs\`](scripts/build_dataset.mjs) — Zero-dependency Node.js script to rebuild the dataset from scratch\n`
  md += `- **Web write-up:** [kugu.ai/studies/screenshot-count-analysis](https://kugu.ai/studies/screenshot-count-analysis/)\n\n`

  md += `---\n\n`
  md += `## 2026 Apple iPhone Screenshot Specifications\n\n`
  md += `| Display Slot | Recommended Portrait Size | Accepted Alternatives | Format Requirements |\n`
  md += `| --- | --- | --- | --- |\n`
  md += `| **6.9″ iPhone (Primary 2026 slot)** | \`1320 × 2868 px\` | \`1290 × 2796 px\`, \`1260 × 2736 px\` | Flattened RGB PNG or JPEG, **no alpha transparency** |\n`
  md += `| **6.3″ / 6.1″ iPhone (Medium)** | \`1206 × 2622 px\` | \`1179 × 2556 px\` | Flattened RGB PNG or JPEG, **no alpha transparency** |\n`
  md += `| **Max screenshots per localization** | Up to **10** (first **3** appear in search results) | Portrait or landscape | sRGB color space recommended |\n\n`

  md += `---\n\n`
  md += `## Original App Showcases\n\n`
  md += `Full original App Store screenshot sets authored by the Kugu team (licensed CC BY 4.0):\n\n`
  for (const orig of ORIGINALS) {
    const files = origFileMap.get(orig.slug)
    const width = files.length > 3 ? 132 : 210
    md += `### ${orig.name}\n`
    md += `**${orig.category}** · ${files.length} screens · [Live preview ↗](${orig.url})\n\n`
    md += `${orig.note}\n\n`
    md += `${renderGalleryRow(files, orig.name, width)}\n\n`
  }

  md += `---\n\n`
  md += `## 26 Major US iOS App Redesign Studies\n\n`
  md += `> *Note: Every set below is an independent visual redesign concept created with [Kugu](https://kugu.ai) for App Store design research, unaffiliated with the featured brands. Click **US App Store ↗** on any app to view the publisher's official live listing, or view side-by-side Before/After studies on [kugu.ai/gallery](https://kugu.ai/gallery/). Six featured apps include extended **6-screen** sequences.*\n\n`

  for (const cat of orderedCats) {
    const items = byCat.get(cat)
    md += `### ${cat}\n\n`
    for (const app of items) {
      const files = conceptFileMap.get(app.app_slug)
      const width = files.length > 3 ? 132 : 210
      const rating = app.average_user_rating ? `★ ${Number(app.average_user_rating).toFixed(2)}` : ''
      const ratingsFmt = app.user_rating_count
        ? ` (${Number(app.user_rating_count).toLocaleString('en-US')} ratings)`
        : ''
      const fmtBadge =
        app.format_consistency === 'png_only'
          ? '100% PNG'
          : app.format_consistency === 'jpg_only'
          ? '100% JPEG'
          : `${app.png_count} PNG / ${app.jpg_count} JPEG`

      md += `#### ${app.app_name} — [US App Store ↗](${app.app_store_url})\n`
      md += `Live listing: **${app.screenshot_count} screenshots** (${fmtBadge}) · ${app.primary_genre} · ${rating}${ratingsFmt} · Concept: **${files.length} screens**\n\n`
      if (NOTES[app.app_slug]) {
        md += `${NOTES[app.app_slug]}\n\n`
      }
      md += `${renderGalleryRow(files, `${app.app_name} concept`, width)}\n\n`
    }
  }

  md += `---\n\n`
  md += `## Curated App Store Screenshot Tools & Resources\n\n`
  md += `### Open-Source & Developer Automation\n`
  md += `- **[Fastlane Snapshot & Frameit](https://docs.fastlane.tools/actions/snapshot/)** — Automate iOS Simulator screenshot captures across locales and wrap them in device frames (MIT).\n`
  md += `- **[Koubou](https://github.com/bitomule/koubou)** — Code-driven App Store screenshot generator using declarative YAML/Python templates (Open Source).\n`
  md += `- **[@kuguai/cli](https://github.com/kugu-ai/kugu-cli)** — Open-source CLI & remote MCP server (\`https://kugu.ai/mcp\`) that turns 3 raw captures or an App Store URL into 1320 × 2868 iPhone PNGs ($0.97/image, $5 welcome credit, no subscription).\n\n`
  md += `### Visual Design & Template Editors\n`
  md += `- **[Figma](https://www.figma.com/)** — Industry standard for pixel-exact, fully editable layered App Store screenshot templates.\n`
  md += `- **[AppScreens](https://appscreens.com/)** — Dedicated multi-language App Store & Google Play screenshot builder with bulk localization.\n`
  md += `- **[Rotato](https://rotato.app/)** — 3D device mockup renderer for animated previews and tilted iPhone hero frames.\n`
  md += `- **[Previewed](https://previewed.app/)** — Browser-based 2D/3D mockup studio for app store visuals.\n\n`
  md += `### Free Browser Validation & Research Tools\n`
  md += `- **[Apple App Store Connect Screenshot Specifications](https://developer.apple.com/help/app-store-connect/reference/app-information/screenshot-specifications/)** — Official Apple display dimensions and rules.\n`
  md += `- **[Kugu Screenshot Checker](https://kugu.ai/tools/screenshot-checker/)** — Free local browser validator for 1320 × 2868 dimensions, file format, and PNG alpha-channel rejection checks.\n`
  md += `- **[Kugu App Store Listing Preview](https://kugu.ai/tools/app-store-preview/)** — Preview how your icon, title, subtitle, and first 3 screenshots appear in US App Store search results.\n`
  md += `- **[The Reproducible $5 Screenshot Benchmark Protocol](https://kugu.ai/studies/five-dollar-benchmark-protocol/)** — Open apples-to-apples rubric for evaluating screenshot tools.\n\n`

  md += `---\n\n`
  md += `## Contributing & Licensing\n\n`
  md += `Want to add your app's original screenshots, expand the dataset toward 500–2,000+ apps, or contribute an EDA notebook? Read [CONTRIBUTING.md](CONTRIBUTING.md).\n\n`
  md += `- **Code, Scripts & Notebooks:** MIT License\n`
  md += `- **Factual Metadata (\`data/\`):** CC0 1.0 Public Domain\n`
  md += `- **Visual Showcases (\`screenshots/\`, \`assets/\`):** CC BY 4.0 (Kugu)\n\n`
  md += `See [LICENSE](LICENSE) for full details and third-party trademark notices.\n`

  await writeFile(join(ROOT, 'README.md'), md)
  console.log(`README.md generated: ${totalApps} apps, ${totalScreens} screens, ${md.length} bytes.`)
}

main().catch(err => {
  console.error(err)
  process.exit(1)
})
