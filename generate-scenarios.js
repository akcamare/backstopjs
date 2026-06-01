#!/usr/bin/env node
/**
 * Fetches /sitemap.xml from the reference site and writes backstop.json
 * with a scenario for every URL found.
 *
 * Usage: node generate-scenarios.js
 */

const fetch = require('node-fetch');
const xml2js = require('xml2js');
const fs = require('fs');
const path = require('path');

const REFERENCE_BASE = 'https://businesslawreview.uchicago.edu';
const TEST_BASE = 'https://q2-main-26-chicago-business-law-review.pantheonsite.io';
const SITEMAP_URL = `${REFERENCE_BASE}/sitemap.xml`;

function urlToLabel(url) {
  const urlPath = url.replace(REFERENCE_BASE, '').replace(/\/$/, '') || '/';
  if (urlPath === '/') return 'Home';
  return urlPath
    .split('/')
    .filter(Boolean)
    .map(s => s.replace(/-/g, ' '))
    .join(' > ');
}

function buildScenario(referenceUrl) {
  const testUrl = referenceUrl.replace(REFERENCE_BASE, TEST_BASE);
  return {
    label: urlToLabel(referenceUrl),
    url: testUrl,
    referenceUrl,
    delay: 500,
    hideSelectors: [],
    removeSelectors: [],
    selectors: ['document'],
    selectorExpansion: true,
    misMatchThreshold: 0.1,
    requireSameDimensions: false
  };
}

async function fetchAllUrls(sitemapUrl) {
  console.log(`Fetching sitemap: ${sitemapUrl}`);
  const res = await fetch(sitemapUrl);
  if (!res.ok) throw new Error(`HTTP ${res.status} fetching ${sitemapUrl}`);
  const xml = await res.text();
  const parsed = await xml2js.parseStringPromise(xml);

  // Sitemap index — recurse into sub-sitemaps
  if (parsed.sitemapindex) {
    const subSitemaps = parsed.sitemapindex.sitemap.map(s => s.loc[0]);
    const nested = await Promise.all(subSitemaps.map(fetchAllUrls));
    return nested.flat();
  }

  // Regular sitemap
  if (parsed.urlset && parsed.urlset.url) {
    return parsed.urlset.url.map(u => u.loc[0]);
  }

  return [];
}

async function main() {
  const urls = await fetchAllUrls(SITEMAP_URL);
  console.log(`Found ${urls.length} URLs`);

  const existing = JSON.parse(fs.readFileSync(path.join(__dirname, 'backstop.json'), 'utf8'));
  existing.scenarios = urls.map(buildScenario);

  fs.writeFileSync(
    path.join(__dirname, 'backstop.json'),
    JSON.stringify(existing, null, 2)
  );
  console.log('backstop.json updated with', urls.length, 'scenarios.');
}

main().catch(err => {
  console.error(err);
  process.exit(1);
});
