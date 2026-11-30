const test = require('node:test');
const assert = require('node:assert/strict');
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const { chromium } = require('playwright');

const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'));
let server;
let origin;
let browser;

test.before(async () => {
  server = http.createServer((req, res) => {
    res.writeHead(200, { 'content-type': 'text/html; charset=utf-8' });
    res.end(html);
  });
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  origin = 'http://127.0.0.1:' + server.address().port;
  browser = await chromium.launch({ headless: true });
});

test.after(async () => {
  if (browser) await browser.close();
  if (server) await new Promise(resolve => server.close(resolve));
});

test('browser workflow generates ideas, switches tabs and persists workspace data', async () => {
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
  await page.goto(origin);
  await page.getByRole('button', { name: /GENERATE TODAY'S 30/i }).click();
  await page.waitForFunction(() => document.querySelectorAll('#ideas .idea').length === 30);
  assert.match(await page.locator('#count').textContent(), /30/);

  await page.locator('[data-tab="create"]').click();
  assert.equal(await page.locator('#create').evaluate(el => el.classList.contains('active')), true);
  await page.locator('[data-tab="intelligence"]').click();
  assert.equal(await page.locator('#intelligence').evaluate(el => el.classList.contains('active')), true);

  const stored = await page.evaluate(() => JSON.parse(localStorage.getItem('cican29_ideas') || '[]'));
  assert.equal(stored.length, 30);
  await page.close();
});

test('browser backup export and import restores the saved workspace', async () => {
  const context = await browser.newContext({ acceptDownloads: true });
  const page = await context.newPage();
  await page.goto(origin);
  await page.getByRole('button', { name: /GENERATE TODAY'S 30/i }).click();
  await page.waitForFunction(() => JSON.parse(localStorage.getItem('cican29_ideas') || '[]').length === 30);

  await page.locator('#intelligence').evaluate(el => el.classList.add('active'));
  await page.waitForFunction(() => document.querySelector('#intelligence')?.classList.contains('active'));
  const downloadPromise = page.waitForEvent('download');
  await page.evaluate(() => document.querySelector('#exportBackup').click());
  const download = await downloadPromise;
  const backupPath = await download.path();
  assert.ok(backupPath);
  const backup = fs.readFileSync(backupPath, 'utf8');
  assert.equal(JSON.parse(backup).ideas.length, 30);

  await page.evaluate(() => {
    for (const key of ['cican29_ideas', 'cican29_prepared', 'cican29_saved', 'cican29_performance']) localStorage.removeItem(key);
  });
  await page.locator('#importFile').setInputFiles({
    name: 'cican-backup.json',
    mimeType: 'application/json',
    buffer: Buffer.from(backup)
  });
  await page.waitForFunction(() => JSON.parse(localStorage.getItem('cican29_ideas') || '[]').length === 30);
  assert.equal(await page.locator('#ideas .idea').count(), 30);
  await context.close();
});

test('mobile layout keeps the workflow usable without horizontal page overflow', async () => {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1 });
  await page.goto(origin);
  await page.locator('[data-tab="create"]').click();
  const metrics = await page.evaluate(() => ({
    viewport: document.documentElement.clientWidth,
    page: document.documentElement.scrollWidth,
    tabs: document.querySelector('.tabs').getBoundingClientRect().width
  }));
  assert.ok(metrics.page <= metrics.viewport + 1, 'mobile page should not overflow horizontally: ' + JSON.stringify(metrics));
  assert.ok(metrics.tabs > 0);
  await page.close();
});

test('browser artwork upload displays a local preview without sending the file to a server', async () => {
  const page = await browser.newPage();
  const requests = [];
  page.on('request', request => {
    if (request.method() !== 'GET' && request.url() !== origin + '/') requests.push(request.url());
  });
  await page.goto(origin);
  await page.locator('#artUpload').setInputFiles({
    name: 'test-artwork.png',
    mimeType: 'image/png',
    buffer: Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+jZ1sAAAAASUVORK5CYII=', 'base64')
  });
  await page.waitForFunction(() => document.querySelector('#artPreview img')?.src.startsWith('blob:'));
  assert.match(await page.locator('#thumbnailAdvice').textContent(), /test-artwork\.png/);
  assert.equal(requests.length, 0, 'selected artwork should remain local to the browser');
  await page.close();
});


test('production canvas renderer exports exact product pixels and preserves contain transparency', async () => {
  const page = await browser.newPage();
  await page.goto(origin);
  const result = await page.evaluate(async () => {
    const svg = '<svg xmlns="http://www.w3.org/2000/svg" width="100" height="200"><rect x="20" y="0" width="60" height="200" fill="#ff0000"/></svg>';
    const file = new File([svg], 'transparent-art.svg', { type: 'image/svg+xml' });
    const rendered = await renderProductCanvas(file, 'sticker');
    const ctx = rendered.canvas.getContext('2d');
    return {
      width: rendered.canvas.width,
      height: rendered.canvas.height,
      fitMode: productProfiles.sticker.fitMode,
      cornerAlpha: ctx.getImageData(0, 0, 1, 1).data[3],
      centerAlpha: ctx.getImageData(1400, 1400, 1, 1).data[3],
      source: rendered.source
    };
  });
  assert.deepEqual([result.width, result.height], [2800, 2800]);
  assert.equal(result.fitMode, 'contain');
  assert.equal(result.cornerAlpha, 0, 'contain rendering should preserve transparent margins');
  assert.ok(result.centerAlpha > 0, 'artwork should be present in the rendered canvas');
  await page.close();
});

test('production PNG export rejects a cover-fit source that exceeds the crop limit', async () => {
  const page = await browser.newPage();
  await page.goto(origin);
  const message = await page.evaluate(async () => {
    const svg = '<svg xmlns="http://www.w3.org/2000/svg" width="100" height="1000"><rect width="100" height="1000" fill="#00aaee"/></svg>';
    const file = new File([svg], 'extreme-portrait.svg', { type: 'image/svg+xml' });
    try {
      await imageToProductPng(file, 'mug');
      return '';
    } catch (error) {
      return error.message;
    }
  });
  assert.match(message, /would crop/i);
  await page.close();
});
