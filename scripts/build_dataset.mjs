#!/usr/bin/env node
/**
 * Reproducible dataset builder for:
 *   Apple App Store Screenshots Specs & ASO Metadata (26-App Study, 2026)
 *
 * Reads scripts/listing-snapshot.json (archived US App Store CDN screenshot URLs),
 * fetches official factual metadata from Apple's public iTunes Lookup API,
 * parses original uploaded filenames strictly (never matching CDN hash/delivery suffixes),
 * and writes:
 *   - data/apps.csv         (26 app-level rows)
 *   - data/screenshots.csv  (192 screenshot-level rows)
 *   - data/summary.json     (exact aggregate statistics)
 */

import { readFile, writeFile, mkdir } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const ROOT = join(__dirname, '..')
const DATA_DIR = join(ROOT, 'data')
const SNAPSHOT_DATE = '2026-12-14'

const EDITORIAL_CATEGORY = {
  betterme: 'Health & Fitness',
  elsa: 'Education',
  hbo: 'Entertainment',
  grok: 'AI & Productivity',
  gemini: 'AI & Productivity',
  capcut: 'Photo & Video',
  photoroom: 'Photo & Video',
  flickreels: 'Entertainment',
  strava: 'Health & Fitness',
  headspace: 'Health & Fitness',
  shazam: 'Music',
  picturethis: 'Reference & Education',
  libby: 'Books',
  vivino: 'Food & Drink',
  skyguide: 'Reference & Education',
  snkrs: 'Shopping',
  dayone: 'Productivity & Journaling',
  flighty: 'Travel',
  yuka: 'Health & Food',
  letterboxd: 'Entertainment & Social',
  kitchen: 'Food & Drink',
  finch: 'Health & Fitness',
  vsco: 'Photo & Video',
  tgtg: 'Food & Drink',
  splitwise: 'Finance',
  alltrails: 'Navigation & Outdoors'
}

const DISPLAY_NAMES = {
  betterme: 'BetterMe',
  elsa: 'ELSA Speak',
  hbo: 'HBO Max',
  grok: 'Grok',
  gemini: 'Google Gemini',
  capcut: 'CapCut',
  photoroom: 'Photoroom',
  flickreels: 'FlickReels',
  strava: 'Strava',
  headspace: 'Headspace',
  shazam: 'Shazam',
  picturethis: 'PictureThis',
  libby: 'Libby',
  vivino: 'Vivino',
  skyguide: 'Sky Guide',
  snkrs: 'Nike SNKRS',
  dayone: 'Day One',
  flighty: 'Flighty',
  yuka: 'Yuka',
  letterboxd: 'Letterboxd',
  kitchen: 'Kitchen Stories',
  finch: 'Finch',
  vsco: 'VSCO',
  tgtg: 'Too Good To Go',
  splitwise: 'Splitwise',
  alltrails: 'AllTrails'
}

function csvEscape(value) {
  if (value === null || value === undefined) return ''
  const s = String(value)
  return /[",\n\r]/.test(s) ? `"${s.replaceAll('"', '""')}"` : s
}

function toCsv(columns, rows) {
  const header = columns.join(',')
  const body = rows.map(r => columns.map(c => csvEscape(r[c])).join(',')).join('\n')
  return `${header}\n${body}\n`
}

function parseSourceFilename(cdnUrl) {
  const parts = cdnUrl.split('/')
  // Format: .../PurpleSource.../v4/aa/bb/cc/<uuid>/<original_filename>/1320x2868bb.webp
  return parts[parts.length - 2] || ''
}

function detectExtension(filename) {
  const m = filename.match(/\.([a-z0-9]+)$/i)
  if (!m) return 'unknown'
  const ext = m[1].toLowerCase()
  if (ext === 'jpeg') return 'jpg'
  return ext
}

function detectDisplayHint(filename) {
  // Strictly parse the uploader's original filename (never the Apple delivery suffix or UUID).
  if (/(?:^|[^0-9])(6[._-]9|1320)(?:[^0-9]|$)/i.test(filename)) return '6.9-inch'
  if (/(?:^|[^0-9])(6[._-]?7|1290)(?:[^0-9]|$)/i.test(filename)) return '6.7-inch'
  if (/(?:^|[^0-9])(6[._-]?5|1284)(?:[^0-9]|$)/i.test(filename)) return '6.5-inch'
  if (/(?:^|[^0-9])(6[._-]3|1206|1179)(?:[^0-9]|$)/i.test(filename)) return '6.3-inch'
  return 'none'
}

function median(values) {
  const sorted = [...values].sort((a, b) => a - b)
  const mid = Math.floor(sorted.length / 2)
  return sorted.length % 2 === 0 ? (sorted[mid - 1] + sorted[mid]) / 2 : sorted[mid]
}

async function main() {
  const snapPath = join(__dirname, 'listing-snapshot.json')
  const snapshot = JSON.parse(await readFile(snapPath, 'utf8'))

  const appEntries = Object.entries(snapshot).map(([slug, entry]) => {
    const idMatch = entry.listing.match(/id(\d+)/)
    if (!idMatch) throw new Error(`Missing App Store numeric ID for ${slug}`)
    return { slug, appId: idMatch[1], ...entry }
  })

  // Single polite request to Apple's public iTunes Lookup API
  const lookupUrl = `https://itunes.apple.com/lookup?country=us&id=${appEntries.map(e => e.appId).join(',')}`
  const res = await fetch(lookupUrl)
  if (!res.ok) throw new Error(`iTunes Lookup API failed with HTTP ${res.status}`)
  const lookupJson = await res.json()
  const byId = Object.fromEntries(lookupJson.results.map(r => [String(r.trackId), r]))

  const appRows = []
  const screenshotRows = []

  for (const entry of appEntries) {
    const meta = byId[entry.appId]
    if (!meta) throw new Error(`No iTunes Lookup metadata returned for ${entry.slug} (${entry.appId})`)

    const parsedImages = entry.images.map((url, idx) => {
      const sourceFilename = parseSourceFilename(url)
      const sourceExtension = detectExtension(sourceFilename)
      const displaySizeHint = detectDisplayHint(sourceFilename)
      const hasNoAlphaTag = /no[_-]?alpha/i.test(sourceFilename)
      return {
        slot_index: idx + 1,
        source_filename: sourceFilename,
        source_extension: sourceExtension,
        display_size_hint: displaySizeHint,
        has_no_alpha_tag: hasNoAlphaTag,
        apple_cdn_url: url
      }
    })

    const pngCount = parsedImages.filter(i => i.source_extension === 'png').length
    const jpgCount = parsedImages.filter(i => i.source_extension === 'jpg').length
    const count = parsedImages.length
    const pngSharePct = Number(((pngCount / count) * 100).toFixed(1))
    const formatConsistency =
      pngCount === count ? 'png_only' : jpgCount === count ? 'jpg_only' : 'mixed'

    const has69 = parsedImages.some(i => i.display_size_hint === '6.9-inch')
    const has67 = parsedImages.some(i => i.display_size_hint === '6.7-inch')
    const has65 = parsedImages.some(i => i.display_size_hint === '6.5-inch')
    const has63 = parsedImages.some(i => i.display_size_hint === '6.3-inch')

    const appName = DISPLAY_NAMES[entry.slug] || meta.trackName
    const storeTitle = meta.trackName || appName

    appRows.push({
      app_slug: entry.slug,
      app_id: Number(entry.appId),
      app_name: appName,
      app_store_title: storeTitle,
      title_char_length: storeTitle.length,
      bundle_id: meta.bundleId || '',
      developer: meta.sellerName || meta.artistName || '',
      primary_genre: meta.primaryGenreName || '',
      editorial_category: EDITORIAL_CATEGORY[entry.slug] || meta.primaryGenreName || '',
      app_store_url: entry.listing,
      price_usd: Number(meta.price ?? 0),
      average_user_rating: meta.averageUserRating ? Number(meta.averageUserRating.toFixed(3)) : '',
      user_rating_count: meta.userRatingCount ?? '',
      content_advisory_rating: meta.contentAdvisoryRating || '',
      release_date: (meta.releaseDate || '').slice(0, 10),
      current_version: meta.version || '',
      current_version_date: (meta.currentVersionReleaseDate || '').slice(0, 10),
      screenshot_count: count,
      png_count: pngCount,
      jpg_count: jpgCount,
      png_share_pct: pngSharePct,
      format_consistency: formatConsistency,
      has_69_hint: has69,
      has_67_hint: has67,
      has_65_hint: has65,
      has_63_hint: has63,
      snapshot_date: SNAPSHOT_DATE
    })

    for (const img of parsedImages) {
      screenshotRows.push({
        app_slug: entry.slug,
        app_id: Number(entry.appId),
        app_name: appName,
        primary_genre: meta.primaryGenreName || '',
        slot_index: img.slot_index,
        source_filename: img.source_filename,
        source_extension: img.source_extension,
        display_size_hint: img.display_size_hint,
        has_no_alpha_tag: img.has_no_alpha_tag,
        apple_cdn_url: img.apple_cdn_url,
        snapshot_date: SNAPSHOT_DATE
      })
    }
  }

  const totalApps = appRows.length
  const totalScreenshots = screenshotRows.length
  const totalPng = appRows.reduce((s, r) => s + r.png_count, 0)
  const totalJpg = appRows.reduce((s, r) => s + r.jpg_count, 0)
  const counts = appRows.map(r => r.screenshot_count)

  const countDist = {}
  for (const c of counts) countDist[c] = (countDist[c] || 0) + 1

  const formatDist = {
    png_only: appRows.filter(r => r.format_consistency === 'png_only').length,
    jpg_only: appRows.filter(r => r.format_consistency === 'jpg_only').length,
    mixed: appRows.filter(r => r.format_consistency === 'mixed').length
  }

  const hintCounts = {
    '6.9-inch': appRows.filter(r => r.has_69_hint).length,
    '6.7-inch': appRows.filter(r => r.has_67_hint).length,
    '6.5-inch': appRows.filter(r => r.has_65_hint).length,
    '6.3-inch': appRows.filter(r => r.has_63_hint).length,
    neutral_only: appRows.filter(r => !r.has_69_hint && !r.has_67_hint && !r.has_65_hint && !r.has_63_hint).length
  }

  const summary = {
    dataset_name: 'Apple App Store Top Apps — Screenshot Specs & ASO Metadata (2026)',
    version: '1.0.0',
    snapshot_date: SNAPSHOT_DATE,
    storefront: 'US',
    apps_analyzed: totalApps,
    total_screenshots: totalScreenshots,
    screenshots_per_app: {
      mean: Number((totalScreenshots / totalApps).toFixed(2)),
      median: median(counts),
      min: Math.min(...counts),
      max: Math.max(...counts),
      distribution: countDist
    },
    upload_format: {
      png_assets: totalPng,
      jpg_assets: totalJpg,
      png_share_pct: Number(((totalPng / totalScreenshots) * 100).toFixed(1)),
      jpg_share_pct: Number(((totalJpg / totalScreenshots) * 100).toFixed(1)),
      app_level_consistency: formatDist
    },
    filename_display_hints_apps: hintCounts,
    average_title_char_length: Number(
      (appRows.reduce((s, r) => s + r.title_char_length, 0) / totalApps).toFixed(1)
    ),
    source_study_url: 'https://kugu.ai/studies/screenshot-count-analysis/',
    repository_url: 'https://github.com/kugu-ai/awesome-appstore-screenshots'
  }

  await mkdir(DATA_DIR, { recursive: true })

  const appCols = Object.keys(appRows[0])
  const ssCols = Object.keys(screenshotRows[0])

  await writeFile(join(DATA_DIR, 'apps.csv'), toCsv(appCols, appRows))
  await writeFile(join(DATA_DIR, 'screenshots.csv'), toCsv(ssCols, screenshotRows))
  await writeFile(join(DATA_DIR, 'summary.json'), JSON.stringify(summary, null, 2) + '\n')

  console.log('Generated dataset successfully:')
  console.log(JSON.stringify(summary, null, 2))
}

main().catch(err => {
  console.error(err)
  process.exit(1)
})
