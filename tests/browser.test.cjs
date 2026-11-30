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
  await page.locator('#exportBackup').waitFor({ state: 'visible' });
  const downloadPromise = page.waitForEvent('download');
  await page.locator('#exportBackup').click();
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
