# Chicago Business Law Review — Visual Regression Tests

BackstopJS project that compares every page on the production site against the development site using screenshots at mobile, tablet, and desktop widths.

| | URL |
|---|---|
| **Reference (production)** | https://businesslawreview.uchicago.edu |
| **Test (development)** | https://q2-main-26-chicago-business-law-review.pantheonsite.io |

---

## Prerequisites

- [Node.js](https://nodejs.org/) v18 or later
- npm (bundled with Node.js)

---

## Setup

Install dependencies once after cloning:

```bash
npm install
```

---

## Running Tests

### Step 1 — Capture reference screenshots

This visits every page on the **production** site and saves screenshots as the baseline to compare against.

```bash
npm run reference
```

> Run this once before your first test, and again any time production changes intentionally.

### Step 2 — Run the visual comparison

This visits every page on the **development** site, takes screenshots, and diffs them against the reference.

```bash
npm run test
```

A browser report opens automatically when the run finishes. Pages with differences are highlighted in red; matching pages are green.

### Step 3 — Approve intentional changes

If a difference is expected (e.g. a new feature deployed to dev), approve it to update the reference screenshots:

```bash
npm run approve
```

---

## Viewports

Each page is tested at three screen widths:

| Label | Width | Height |
|---|---|---|
| mobile | 375px | 812px |
| tablet | 768px | 1024px |
| desktop | 1440px | 900px |

---

## Updating Scenarios from the Sitemap

If new pages are added to the site, regenerate `backstop.json` from the live sitemap:

```bash
npm run generate
```

Then re-run `npm run reference` to capture baseline screenshots for any new pages.

---

## Adjusting Sensitivity

The `misMatchThreshold` in `backstop.json` controls how many pixels can differ before a test is marked as failed. The default is `0.1` (0.1%).

To make tests less strict (useful for pages with timestamps, ads, or animations), increase the value:

```json
"misMatchThreshold": 0.5
```

You can set this globally in the root of `backstop.json`, or per-scenario for specific pages.

---

## Project Structure

```
backstop.json                          Main config — scenarios, viewports, paths
generate-scenarios.js                  Fetches sitemap and regenerates backstop.json
package.json                           npm scripts
backstop_data/
  bitmaps_reference/                   Reference screenshots (production)
  bitmaps_test/                        Test screenshots (development)
  html_report/                         Visual diff report (open in browser)
  engine_scripts/puppet/               Puppeteer lifecycle hooks
```

---

## Troubleshooting

**Tests time out or fail to load pages**
Increase the `delay` value (milliseconds) in `backstop.json` to give pages more time to render before the screenshot is taken.

**Too many false positives**
Raise `misMatchThreshold` or add dynamic elements (banners, timestamps) to `hideSelectors` in the relevant scenario.

**"No reference file found" error**
You need to run `npm run reference` before `npm run test`.
