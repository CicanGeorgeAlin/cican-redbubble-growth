const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const worker = fs.readFileSync(path.join(root, 'worker/worker.js'), 'utf8');
const inlineScripts = [...html.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/gi)].map(match => match[1]);

function staticMarkup() {
  return html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '')
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, '');
}

test('the application contains one inline application script', () => {
  assert.equal(inlineScripts.length, 1);
});

test('the application JavaScript parses without syntax errors', () => {
  assert.doesNotThrow(() => new vm.Script(inlineScripts[0], { filename: 'index.html:inline-script' }));
});

test('static HTML element IDs are unique', () => {
  const ids = [...staticMarkup().matchAll(/\bid="([^"]+)"/g)].map(match => match[1]);
  const duplicates = ids.filter((id, index) => ids.indexOf(id) !== index);
  assert.deepEqual([...new Set(duplicates)], []);
});

test('all direct application DOM references resolve to a static HTML ID', () => {
  const ids = new Set([...staticMarkup().matchAll(/\bid="([^"]+)"/g)].map(match => match[1]));
  const refs = [...inlineScripts[0].matchAll(/\$\(["']([^"']+)["']\)/g)].map(match => match[1]);
  const dynamicIds = new Set(['intelOpenTarget']);
  const missing = [...new Set(refs)].filter(id => !ids.has(id) && !dynamicIds.has(id));
  assert.deepEqual(missing, []);
});

test('the four product workflow areas are present', () => {
  for (const tab of ['discover', 'create', 'learn', 'intelligence']) {
    assert.match(html, new RegExp('data-tab="' + tab + '"'));
    assert.match(html, new RegExp('id="' + tab + '"'));
  }
});

test('the visible workflow is centred on the celebrity event strategy and preserves legacy section IDs', () => {
  assert.match(html, /ONE STRATEGY · EVENT-LED REDBUBBLE GROWTH/);
  assert.match(html, />01 RADAR<small>Find the next event<\/small>/);
  assert.match(html, /PREPARE SELECTED OPPORTUNITY · 30 BRIEFS/);
  assert.match(html, />02 PRODUCE<small>Build 30 design briefs<\/small>/);
  assert.match(html, />03 RIGHTS &amp; LISTING<small>Clear before publishing<\/small>/);
  assert.match(html, />04 RESULTS<small>Measure what sells<\/small>/);
  for (const legacyId of ['learn', 'intelligence']) {
    assert.match(html, new RegExp('data-tab="' + legacyId + '"'));
    assert.match(html, new RegExp('id="' + legacyId + '"'));
  }
});

test('celebrity event radar captures Redbubble evidence, competition and rights status', () => {
  for (const id of ['radarCelebrity', 'radarEvent', 'radarDate', 'radarEventSource', 'radarEventEvidence', 'radarCount', 'radarSignal', 'radarRights', 'radarRightsEvidence', 'radarSource', 'radarEvidence', 'saveRadarCandidate', 'radarCandidates']) {
    assert.match(html, new RegExp('id="' + id + '"'));
  }
  assert.match(inlineScripts[0], /function radarScore/);
  assert.match(inlineScripts[0], /function radarRightsReady/);
  assert.match(inlineScripts[0], /function makeRadarIdeas/);
  assert.match(inlineScripts[0], /radarDesignTemplates=\[/);
  assert.match(inlineScripts[0], /candidate\.rights!=="licensed"/);
  assert.match(inlineScripts[0], /competition\*30\+demand\*30\+certainty\*25\+timing\*15/);
  assert.match(inlineScripts[0], /cican43_radar/);
  assert.doesNotMatch(html, /trends\.google\.com/);
});

test('Optimize includes a saved-listing editor and explicit local quality checks', () => {
  for (const id of ['optDesign', 'optTitle', 'optTags', 'optDescription', 'runListingCheck', 'saveOptimizedListing', 'listingCheckResults']) {
    assert.match(html, new RegExp('id="' + id + '"'));
  }
  assert.match(inlineScripts[0], /function checkOptimizedListing/);
  assert.match(inlineScripts[0], /optimizedTitle/);
  assert.match(inlineScripts[0], /optimizedTags/);
  assert.match(inlineScripts[0], /optimizedDescription/);
  assert.match(inlineScripts[0], /original listing fields are preserved/);
});

test('Grow includes a product-level performance breakdown with safe zero-view handling', () => {
  for (const id of ['growProductRows', 'growProductNote']) assert.match(html, new RegExp('id="' + id + '"'));
  assert.match(html, /function renderGrowProductBreakdown/);
  assert.match(inlineScripts[0], /x\.views\?\(x\.sales\/x\.views\*100\)\.toFixed\(2\)/);
  assert.match(inlineScripts[0], /x\.sales\?'€'\+\(x\.earnings\/x\.sales\)\.toFixed\(2\)/);
  assert.match(inlineScripts[0], /Not specified/);
});

test('all twelve product profiles are defined', () => {
  const match = inlineScripts[0].match(/const productProfiles\s*=\s*\{([\s\S]*?)\n\};/);
  assert.ok(match, 'productProfiles object should exist');
  const keys = [...match[1].matchAll(/^\s*(?:"([^"]+)"|([a-z][\w-]*))\s*:/gm)]
    .map(item => item[1] || item[2]);
  assert.equal(keys.length, 12, 'expected twelve product profiles');
});

test('product-specific ZIP export and crop protection remain present', () => {
  assert.match(inlineScripts[0], /exportProductZip/);
  assert.match(inlineScripts[0], /exportedProductPack/);
  assert.match(inlineScripts[0], /crop/i);
  assert.match(inlineScripts[0], /CRC32_TABLE/);
});

test('local workspace backup and restore remain available', () => {
  for (const key of ['cican29_ideas', 'cican29_prepared', 'cican29_saved', 'cican29_performance']) {
    assert.ok(inlineScripts[0].includes(key), 'missing storage key: ' + key);
  }
  assert.match(inlineScripts[0], /exportBackup/);
  assert.match(inlineScripts[0], /importFile/);
});

test('the experimental worker keeps provider credentials server-side', () => {
  assert.match(worker, /env\.OPENAI_API_KEY/);
  assert.match(worker, /env\.APP_ACCESS_TOKEN/);
  assert.doesNotMatch(worker, /sk-[A-Za-z0-9]{20,}/);
  assert.match(worker, /safeEqual/);
  assert.match(worker, /ALLOWED_ORIGIN/);
});

test('the app does not claim automatic Redbubble publishing', () => {
  assert.match(html, /not automatically uploaded to Redbubble/i);
});
