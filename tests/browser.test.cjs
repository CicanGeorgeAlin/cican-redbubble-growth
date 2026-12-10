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


async function seedLicensedOpportunity(page, celebrity = 'Test Celebrity') {
  await page.locator('[data-tab="discover"]').click();
  await page.locator('#radarCelebrity').fill(celebrity);
  await page.locator('#radarEvent').fill('Confirmed upcoming public event');
  await page.locator('#radarDate').fill(new Date(Date.now() + 7 * 86400000).toISOString().slice(0, 10));
  await page.locator('#radarEventSource').fill('https://example.com/official-event');
  await page.locator('#radarEventEvidence').fill('Official announcement confirms the event date and public appearance.');
  await page.locator('#radarCertainty').selectOption('confirmed');
  await page.locator('#radarCount').fill('74');
  await page.locator('#radarSignal').selectOption('top-selling');
  await page.locator('#radarRights').selectOption('licensed');
  await page.locator('#radarRightsEvidence').fill('Test licence reference: name, likeness and event terms authorised for merchandise.');
  await page.locator('#radarSource').fill('https://www.redbubble.com/shop/?query=' + encodeURIComponent(celebrity));
  await page.locator('#radarEvidence').fill('Manual Redbubble check: 74 results and visible related listings.');
  await page.locator('#saveRadarCandidate').click();
}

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

test('application boots without uncaught browser errors and exposes its production canvas helpers', async () => {
  const page = await browser.newPage();
  const errors = [];
  page.on('pageerror', error => errors.push(error.stack || error.message));
  await page.goto(origin);
  await page.waitForTimeout(100);
  const helpers = await page.evaluate(() => ({
    makeIdeas: typeof window.makeIdeas,
    renderProductCanvas: typeof window.renderProductCanvas,
    imageToProductPng: typeof window.imageToProductPng,
    generateButton: !!document.querySelector('#generate')
  }));
  assert.deepEqual(errors, [], 'uncaught browser errors: ' + errors.join('\n'));
  assert.equal(helpers.generateButton, true);
  assert.equal(helpers.makeIdeas, 'function');
  assert.equal(helpers.renderProductCanvas, 'function');
  assert.equal(helpers.imageToProductPng, 'function');
  await page.close();
});


test('browser workflow generates ideas, switches tabs and persists workspace data', async () => {
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
  await page.goto(origin);
  await seedLicensedOpportunity(page);
  await page.getByRole('button', { name: /PREPARE SELECTED OPPORTUNITY · 30 BRIEFS/i }).click();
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


test('a documented written licence unlocks exactly 30 distinct event-specific design briefs', async () => {
  const page = await browser.newPage();
  await page.goto(origin);
  await seedLicensedOpportunity(page, 'Licensed Actor');
  const build = page.locator('[data-radar-build]');
  assert.equal(await build.isDisabled(), false);
  await build.click();
  await page.waitForFunction(() => document.querySelectorAll('#ideas .idea').length === 30);
  const batch = await page.evaluate(() => JSON.parse(localStorage.getItem('cican29_ideas') || '[]'));
  assert.equal(batch.length, 30);
  assert.equal(new Set(batch.map(x => x.id)).size, 30);
  assert.equal(new Set(batch.map(x => x.title)).size, 30);
  assert.ok(batch.every(x => x.candidateName === 'Licensed Actor'));
  assert.ok(batch.every(x => x.eventName === 'Confirmed upcoming public event'));
  assert.ok(batch.every(x => x.recommendation && x.recommendation.primary));
  assert.equal(new Set(batch.map(x => x.lane)).size, 5);
  await page.locator('#ideas [data-open]').first().click();
  assert.equal(await page.locator('#campaignTimeline .radar-card').count(), 6, 'campaign calendar should include six event-timed posts');
  assert.match(await page.locator('#socialCaption').textContent(), /Licensed Actor/);
  assert.match(await page.locator('#artPrompt').textContent(), /RIGHTS SCOPE/);
  await page.locator('[data-tab="discover"]').click();
  await page.locator('#newRadarCandidate').click();
  await seedLicensedOpportunity(page, 'Licensed Actor');
  const duplicateCard = page.locator('#radarCandidates .radar-card').filter({ hasText: 'Licensed Actor' }).last();
  const duplicateDialog = page.waitForEvent('dialog');
  const duplicateClick = duplicateCard.locator('[data-radar-build]').click();
  const duplicateAlert = await duplicateDialog;
  assert.match(duplicateAlert.message(), /already has a 30-brief batch/);
  await duplicateAlert.accept();
  await duplicateClick;
  assert.equal(Object.keys(JSON.parse(await page.evaluate(() => localStorage.getItem('cican43_batches') || '{}'))).length, 1);
  assert.equal(await page.locator('#ideas .idea').count(), 0, 'duplicate candidate must not create another batch');
  await page.close();
});

test('browser backup export and import restores the saved workspace', async () => {
  const context = await browser.newContext({ acceptDownloads: true });
  const page = await context.newPage();
  await page.goto(origin);
  await seedLicensedOpportunity(page);
  await page.getByRole('button', { name: /PREPARE SELECTED OPPORTUNITY · 30 BRIEFS/i }).click();
  await page.waitForFunction(() => JSON.parse(localStorage.getItem('cican29_ideas') || '[]').length === 30);

  // Populate all workspace categories before exporting, not just generated ideas.
  await page.locator('#ideas [data-open]').first().click();
  await page.locator('#saveDesign').click();
  await page.locator('[data-tab="learn"]').click();
  await page.locator('#perfName').fill('Backup fidelity check');
  await page.locator('#perfProduct').selectOption({ label: 'Sticker' });
  await page.locator('#perfViews').fill('120');
  await page.locator('#perfSales').fill('6');
  await page.locator('#perfEarnings').fill('24');
  await page.locator('#performanceForm button[type="submit"]').click();
  await page.waitForFunction(() =>
    JSON.parse(localStorage.getItem('cican29_saved') || '[]').length === 1 &&
    JSON.parse(localStorage.getItem('cican29_performance') || '[]').length === 1
  );
  await page.locator('[data-tab="discover"]').click();
  await page.locator('#newRadarCandidate').click();
  await page.locator('#radarCelebrity').fill('Backup Actor');
  await page.locator('#radarEvent').fill('Upcoming anniversary');
  await page.locator('#radarEventSource').fill('https://example.com/official-anniversary');
  await page.locator('#radarEventEvidence').fill('Official source confirms the anniversary event.');
  await page.locator('#radarDate').fill(new Date(Date.now() + 30 * 86400000).toISOString().slice(0, 10));
  await page.locator('#radarCount').fill('120');
  await page.locator('#radarSource').fill('https://www.redbubble.com/shop/?query=Backup%20Actor');
  await page.locator('#radarEvidence').fill('Manual result count and listing observation.');
  await page.locator('#saveRadarCandidate').click();

  const workspaceBefore = await page.evaluate(() => ({
    ideas: localStorage.getItem('cican29_ideas'),
    prepared: localStorage.getItem('cican29_prepared'),
    saved: localStorage.getItem('cican29_saved'),
    performance: localStorage.getItem('cican29_performance'),
    radar: localStorage.getItem('cican43_radar'),
    batches: localStorage.getItem('cican43_batches')
  }));

  await page.locator('#intelligence').evaluate(el => el.classList.add('active'));
  await page.waitForFunction(() => document.querySelector('#intelligence')?.classList.contains('active'));
  const downloadPromise = page.waitForEvent('download');
  await page.evaluate(() => document.querySelector('#exportBackup').click());
  const download = await downloadPromise;
  const backupPath = await download.path();
  assert.ok(backupPath);
  const backup = fs.readFileSync(backupPath, 'utf8');
  const exported = JSON.parse(backup);
  assert.equal(exported.ideas.length, 0, 'active unlicensed candidate should not expose another candidate batch');
  assert.equal(exported.saved.length, 1, 'backup should include saved designs');
  assert.equal(exported.performance.length, 1, 'backup should include performance records');
  assert.ok(Array.isArray(exported.prepared), 'backup should include prepared design IDs');
  assert.equal(exported.radarCandidates.length, 2, 'backup should include all celebrity event candidates');
  assert.equal(Object.keys(exported.radarBatches).length, 1, 'backup should include archived candidate batches');
  assert.equal(Object.values(exported.radarBatches)[0].length, 30, 'archived candidate batch should retain all 30 briefs');

  await page.evaluate(() => {
    for (const key of ['cican29_ideas', 'cican29_prepared', 'cican29_saved', 'cican29_performance', 'cican43_radar', 'cican43_active_radar', 'cican43_batches']) localStorage.removeItem(key);
  });
  await page.locator('#importFile').setInputFiles({
    name: 'cican-backup.json',
    mimeType: 'application/json',
    buffer: Buffer.from(backup)
  });
  await page.waitForFunction(() =>
    JSON.parse(localStorage.getItem('cican29_ideas') || '[]').length === 0 &&
    JSON.parse(localStorage.getItem('cican29_saved') || '[]').length === 1 &&
    JSON.parse(localStorage.getItem('cican29_performance') || '[]').length === 1 &&
    Object.keys(JSON.parse(localStorage.getItem('cican43_batches') || '{}')).length === 1
  );
  const workspaceAfter = await page.evaluate(() => ({
    ideas: localStorage.getItem('cican29_ideas'),
    prepared: localStorage.getItem('cican29_prepared'),
    saved: localStorage.getItem('cican29_saved'),
    performance: localStorage.getItem('cican29_performance'),
    radar: localStorage.getItem('cican43_radar'),
    batches: localStorage.getItem('cican43_batches')
  }));
  assert.deepEqual(workspaceAfter, workspaceBefore, 'restore must preserve every workspace category exactly');
  assert.equal(await page.locator('#ideas .idea').count(), 0, 'active unlicensed candidate should not show another candidate’s batch');
  const firstCandidate = page.locator('#radarCandidates .radar-card').filter({ hasText: 'Test Celebrity' });
  await firstCandidate.locator('[data-radar-select]').click();
  assert.equal(await page.locator('#ideas .idea').count(), 30, 'archived licensed batch should be restored when its candidate is selected');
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
    const sourceCanvas = document.createElement('canvas');
    sourceCanvas.width = 100; sourceCanvas.height = 200;
    const sourceContext = sourceCanvas.getContext('2d');
    sourceContext.fillStyle = '#ff0000';
    sourceContext.fillRect(20, 0, 60, 200);
    const blob = await new Promise(resolve => sourceCanvas.toBlob(resolve, 'image/png'));
    const file = new File([blob], 'transparent-art.png', { type: 'image/png' });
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
    const sourceCanvas = document.createElement('canvas');
    sourceCanvas.width = 100; sourceCanvas.height = 1000;
    const sourceContext = sourceCanvas.getContext('2d');
    sourceContext.fillStyle = '#00aaee';
    sourceContext.fillRect(0, 0, 100, 1000);
    const blob = await new Promise(resolve => sourceCanvas.toBlob(resolve, 'image/png'));
    const file = new File([blob], 'extreme-portrait.png', { type: 'image/png' });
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


test('complete multi-product UI workflow exports every recommended PNG in one valid ZIP', async () => {
  const context = await browser.newContext({ acceptDownloads: true });
  const page = await context.newPage({ viewport: { width: 1280, height: 900 } });
  await page.goto(origin);
  await seedLicensedOpportunity(page);
  await page.getByRole('button', { name: /PREPARE SELECTED OPPORTUNITY · 30 BRIEFS/i }).click();
  await page.waitForFunction(() => document.querySelectorAll('#ideas .idea').length === 30);
  await page.locator('#ideas [data-open]').first().click();
  await page.waitForFunction(() => document.querySelectorAll('#variantUploads [data-vfile]').length >= 3);

  const productIds = await page.locator('#variantUploads [data-vfile]').evaluateAll(nodes => nodes.map(node => node.dataset.vfile));
  assert.ok(productIds.length >= 3 && productIds.length <= 5, 'the design should have its complete tailored product range');

  // Match each source fixture to the target product ratio so the real crop guard
  // tests the ZIP workflow rather than rejecting an intentionally mismatched square.
  for (const id of productIds) {
    const fixture = await page.evaluate(productId => {
      const [width, height] = productProfiles[productId].dims
        .split('×').map(value => Number(value.replace(/[^0-9]/g, '')));
      const canvas = document.createElement('canvas');
      canvas.width = 320;
      canvas.height = Math.max(1, Math.round(320 * height / width));
      const ctx = canvas.getContext('2d');
      ctx.fillStyle = '#e34b28';
      ctx.fillRect(Math.round(canvas.width * 0.2), Math.round(canvas.height * 0.2),
        Math.round(canvas.width * 0.6), Math.round(canvas.height * 0.6));
      return canvas.toDataURL('image/png').split(',')[1];
    }, id);
    await page.locator('[data-vfile="' + id + '"]').setInputFiles({
      name: id + '-fixture.png',
      mimeType: 'image/png',
      buffer: Buffer.from(fixture, 'base64')
    });
  }

  await page.waitForFunction(() => {
    const button = document.querySelector('#exportProductZip');
    return button && !button.disabled;
  });
  const downloadPromise = page.waitForEvent('download');
  await page.locator('#exportProductZip').click();
  const download = await downloadPromise;
  const zipPath = await download.path();
  assert.ok(zipPath);
  const zip = fs.readFileSync(zipPath);
  assert.equal(zip.readUInt32LE(zip.length - 22), 0x06054b50, 'ZIP end-of-central-directory record should exist');

  const eocd = zip.length - 22;
  const entries = zip.readUInt16LE(eocd + 10);
  assert.equal(entries, productIds.length, 'ZIP should contain every recommended product image');
  let offset = zip.readUInt32LE(eocd + 16);
  const names = [];
  const dimensions = [];
  for (let i = 0; i < entries; i++) {
    assert.equal(zip.readUInt32LE(offset), 0x02014b50, 'central directory entry signature');
    const method = zip.readUInt16LE(offset + 10);
    const compressedSize = zip.readUInt32LE(offset + 20);
    const nameLength = zip.readUInt16LE(offset + 28);
    const extraLength = zip.readUInt16LE(offset + 30);
    const commentLength = zip.readUInt16LE(offset + 32);
    const localOffset = zip.readUInt32LE(offset + 42);
    const name = zip.subarray(offset + 46, offset + 46 + nameLength).toString('utf8');
    names.push(name);
    assert.ok(name.endsWith('.png'));
    assert.equal(method, 0, 'production ZIP uses stored PNG payloads');
    assert.equal(zip.readUInt32LE(localOffset), 0x04034b50, 'local file header signature');
    const localNameLength = zip.readUInt16LE(localOffset + 26);
    const localExtraLength = zip.readUInt16LE(localOffset + 28);
    const dataStart = localOffset + 30 + localNameLength + localExtraLength;
    const png = zip.subarray(dataStart, dataStart + compressedSize);
    assert.equal(png.subarray(0, 8).toString('hex'), '89504e470d0a1a0a');
    assert.equal(png.toString('ascii', 12, 16), 'IHDR');
    dimensions.push([png.readUInt32BE(16), png.readUInt32BE(20)]);
    offset += 46 + nameLength + extraLength + commentLength;
  }
  assert.equal(new Set(names).size, productIds.length, 'every product filename should be unique');
  assert.ok(dimensions.every(([w, h]) => w > 0 && h > 0), 'every exported PNG should have valid dimensions');
  await context.close();
});

test('representative large-image multi-product export completes sequentially and reports output sizes', async () => {
  const page = await browser.newPage();
  await page.goto(origin);
  const result = await page.evaluate(async () => {
    const sourceCanvas = document.createElement('canvas');
    sourceCanvas.width = 900; sourceCanvas.height = 1200;
    const sourceContext = sourceCanvas.getContext('2d');
    sourceContext.fillStyle = '#17212b';
    sourceContext.fillRect(0, 0, 900, 1200);
    sourceContext.fillStyle = '#f2b84b';
    sourceContext.beginPath();
    sourceContext.arc(450, 600, 260, 0, Math.PI * 2);
    sourceContext.fill();
    const sourceBlob = await new Promise(resolve => sourceCanvas.toBlob(resolve, 'image/png'));
    const file = new File([sourceBlob], 'large-source-fixture.png', { type: 'image/png' });
    const ids = ['graphic-tee', 'sticker', 'tote'];
    const outputs = [];
    const started = Date.now();
    const heapBefore = performance.memory?.usedJSHeapSize ?? null;
    for (const id of ids) {
      const productStarted = Date.now();
      const png = await imageToProductPng(file, id);
      outputs.push({
        id,
        bytes: png.byteLength,
        elapsedMs: Math.round(Date.now() - productStarted),
        dimensions: productProfiles[id].dims
      });
      // Keep each completed PNG, matching the current production ZIP assembly path.
      outputs[outputs.length - 1].data = png;
    }
    const zipStarted = Date.now();
    const zip = makeZip(outputs.map(item => ({
      name: item.id + '.png',
      data: item.data
    })));
    const zipBytes = zip.size;
    const zipElapsedMs = Math.round(Date.now() - zipStarted);
    const heapAfter = performance.memory?.usedJSHeapSize ?? null;
    return {
      products: outputs.map(({ id, bytes, elapsedMs, dimensions }) => ({ id, bytes, elapsedMs, dimensions })),
      zipBytes,
      zipElapsedMs,
      totalElapsedMs: Math.round(Date.now() - started),
      jsHeapBefore: heapBefore,
      jsHeapAfter: heapAfter,
      canvasMemoryIncludedInHeap: false
    };
  });
  assert.equal(result.products.length, 3);
  assert.ok(result.products.every(item => item.bytes > 1000), 'each product should produce a non-empty PNG');
  assert.ok(result.zipBytes > result.products.reduce((sum, item) => sum + item.bytes, 0));
  assert.deepEqual(result.products.map(item => item.dimensions), [
    '3873 × 4814 px', '2800 × 2800 px', '2400 × 3200 px'
  ]);
  assert.equal(result.canvasMemoryIncludedInHeap, false);
  console.log('HIGH_RES_EXPORT_DIAGNOSTIC ' + JSON.stringify(result));
  await page.close();
});


test('production PNG export releases its full-resolution canvas after encoding', async () => {
  const page = await browser.newPage();
  await page.goto(origin);
  const result = await page.evaluate(async () => {
    const sourceCanvas = document.createElement('canvas');
    sourceCanvas.width = 320; sourceCanvas.height = 320;
    const context = sourceCanvas.getContext('2d');
    context.fillStyle = '#d34a2c';
    context.fillRect(0, 0, 320, 320);
    const blob = await new Promise(resolve => sourceCanvas.toBlob(resolve, 'image/png'));
    const file = new File([blob], 'release-fixture.png', { type: 'image/png' });
    const original = renderProductCanvas;
    let exportCanvas = null;
    renderProductCanvas = async (...args) => {
      const rendered = await original(...args);
      exportCanvas = rendered.canvas;
      return rendered;
    };
    try {
      const bytes = await imageToProductPng(file, 'sticker');
      return {
        bytes: bytes.byteLength,
        widthAfterExport: exportCanvas.width,
        heightAfterExport: exportCanvas.height
      };
    } finally {
      renderProductCanvas = original;
    }
  });
  assert.ok(result.bytes > 1000, 'PNG output should remain valid and non-empty');
  assert.equal(result.widthAfterExport, 0, 'full-size canvas width should be released');
  assert.equal(result.heightAfterExport, 0, 'full-size canvas height should be released');
  await page.close();
});


test('Optimize loads a newly saved pack and preserves original listing fields after edits', async () => {
  const page = await browser.newPage();
  page.on('dialog', dialog => dialog.accept());
  await page.goto(origin);
  await seedLicensedOpportunity(page);
  await page.getByRole('button', { name: /PREPARE SELECTED OPPORTUNITY · 30 BRIEFS/i }).click();
  await page.waitForFunction(() => document.querySelectorAll('#ideas .idea').length === 30);
  await page.locator('#ideas [data-open]').first().click();
  await page.locator('#saveDesign').click();

  const savedBefore = await page.evaluate(() => JSON.parse(localStorage.getItem('cican29_saved') || '[]')[0]);
  assert.ok(savedBefore);
  await page.locator('[data-tab="intelligence"]').click();
  await page.waitForFunction(() => document.querySelectorAll('#optDesign option').length > 1);
  await page.locator('#optDesign').selectOption(savedBefore.id);

  await page.locator('#optTitle').fill('Woodland Fox Illustration');
  await page.locator('#optTags').fill('fox, woodland, fox');
  await page.locator('#optDescription').fill('An original woodland fox illustration with a warm forest palette.');
  await page.locator('#runListingCheck').click();
  assert.match(await page.locator('#listingCheckResults').textContent(), /repeated tags/i);
  await page.locator('#saveOptimizedListing').click();

  const savedAfter = await page.evaluate(() => JSON.parse(localStorage.getItem('cican29_saved') || '[]')[0]);
  assert.equal(savedAfter.optimizedTitle, 'Woodland Fox Illustration');
  assert.equal(savedAfter.optimizedTags, 'fox, woodland, fox');
  assert.equal(savedAfter.optimizedDescription, 'An original woodland fox illustration with a warm forest palette.');
  assert.equal(savedAfter.productTitle, savedBefore.productTitle, 'original title must remain unchanged');
  assert.equal(savedAfter.tags, savedBefore.tags, 'original tags must remain unchanged');
  assert.equal(savedAfter.description, savedBefore.description, 'original description must remain unchanged');
  await page.close();
});

test('Grow aggregates manually entered results by product with safe conversion calculations', async () => {
  const page = await browser.newPage();
  await page.goto(origin);
  await page.locator('[data-tab="learn"]').click();

  await page.locator('#perfName').fill('Test Fox');
  await page.locator('#perfProduct').selectOption({ label: 'Sticker' });
  await page.locator('#perfViews').fill('100');
  await page.locator('#perfSales').fill('5');
  await page.locator('#perfEarnings').fill('20');
  await page.locator('#performanceForm button[type="submit"]').click();

  await page.locator('#perfName').fill('Test Fox');
  await page.locator('#perfProduct').selectOption({ label: 'Mug' });
  await page.locator('#perfViews').fill('50');
  await page.locator('#perfSales').fill('2');
  await page.locator('#perfEarnings').fill('8');
  await page.locator('#performanceForm button[type="submit"]').click();

  const rows = await page.locator('#growProductRows').innerText();
  assert.match(rows, /Sticker/);
  assert.match(rows, /Mug/);
  assert.match(rows, /5\.00%/);
  assert.match(rows, /4\.00%/);
  assert.match(rows, /€4\.00/);
  assert.match(await page.locator('#growProductNote').textContent(), /2 manually entered records across 2 product groups/);
  await page.close();
});



test('backup import rejects malformed records without replacing the current workspace', async () => {
  const page = await browser.newPage();
  page.on('dialog', dialog => dialog.accept());
  await page.goto(origin);
  await seedLicensedOpportunity(page);
  await page.getByRole('button', { name: /PREPARE SELECTED OPPORTUNITY · 30 BRIEFS/i }).click();
  await page.waitForFunction(() => JSON.parse(localStorage.getItem('cican29_ideas') || '[]').length === 30);
  const before = await page.evaluate(() => localStorage.getItem('cican29_ideas'));
  await page.locator('#importFile').setInputFiles({
    name: 'malformed-backup.json',
    mimeType: 'application/json',
    buffer: Buffer.from(JSON.stringify({
      version: 42,
      ideas: [],
      prepared: [],
      saved: [null],
      performance: []
    }))
  });
  await page.waitForFunction(() => document.querySelectorAll('#ideas .idea').length === 30);
  const after = await page.evaluate(() => localStorage.getItem('cican29_ideas'));
  assert.equal(after, before, 'invalid backup must not overwrite existing ideas');
  await page.close();
});


test('workflow tabs expose tab semantics, keyboard navigation and visible focus', async () => {
  const page = await browser.newPage();
  await page.goto(origin);

  const tabs = page.getByRole('tab');
  assert.equal(await tabs.count(), 4);
  assert.equal(await page.getByRole('tablist', { name: 'Workflow' }).count(), 1);
  assert.equal(await page.getByRole('tabpanel', { name: /01 RADAR/i }).getAttribute('aria-hidden'), 'false');

  await page.locator('#tab-discover').focus();
  await page.keyboard.press('ArrowRight');
  assert.equal(await page.locator('#tab-create').getAttribute('aria-selected'), 'true');
  assert.equal(await page.evaluate(() => document.activeElement.id), 'tab-create');
  assert.equal(await page.locator('#create').getAttribute('aria-hidden'), 'false');
  assert.equal(await page.locator('#discover').getAttribute('aria-hidden'), 'true');

  await page.keyboard.press('End');
  assert.equal(await page.locator('#tab-learn').getAttribute('aria-selected'), 'true');
  assert.equal(await page.evaluate(() => document.activeElement.id), 'tab-learn');

  await page.keyboard.press('ArrowLeft');
  assert.equal(await page.locator('#tab-intelligence').getAttribute('aria-selected'), 'true');
  await page.keyboard.press('Home');
  assert.equal(await page.locator('#tab-discover').getAttribute('aria-selected'), 'true');

  const focusStyle = await page.locator('#tab-discover').evaluate(element => {
    const style = getComputedStyle(element);
    return { outlineStyle: style.outlineStyle, outlineWidth: style.outlineWidth };
  });
  assert.equal(focusStyle.outlineStyle, 'solid');
  assert.equal(focusStyle.outlineWidth, '3px');
  await page.close();
});


test('artwork upload controls have programmatic labels after a design is opened', async () => {
  const page = await browser.newPage();
  await page.goto(origin);
  await seedLicensedOpportunity(page);
  await page.getByRole('button', { name: /PREPARE SELECTED OPPORTUNITY · 30 BRIEFS/i }).click();
  await page.waitForFunction(() => document.querySelectorAll('#ideas .idea').length === 30);
  await page.locator('#ideas [data-open]').first().click();

  const fileInputs = await page.locator('#pack input[type="file"]').evaluateAll(inputs =>
    inputs.map(input => ({
      id: input.id,
      labels: [...(input.labels || [])].map(label => label.textContent.trim()).filter(Boolean)
    }))
  );
  assert.ok(fileInputs.length > 1, 'main artwork and product-specific upload controls should be present');
  for (const input of fileInputs) {
    assert.ok(input.labels.length > 0, input.id + ' should have an associated label');
  }
  await page.close();
});


test('form controls have an associated label or explicit accessible name', async () => {
  const page = await browser.newPage();
  await page.goto(origin);
  await seedLicensedOpportunity(page);
  await page.getByRole('button', { name: /PREPARE SELECTED OPPORTUNITY · 30 BRIEFS/i }).click();
  await page.waitForFunction(() => document.querySelectorAll('#ideas .idea').length === 30);
  await page.locator('#ideas [data-open]').first().click();

  const unlabeled = await page.locator('input:not([type="hidden"]), select, textarea').evaluateAll(elements =>
    elements.filter(element => {
      const explicit = element.getAttribute('aria-label') || element.getAttribute('aria-labelledby');
      const labels = [...(element.labels || [])].some(label => label.textContent.trim());
      return !explicit && !labels;
    }).map(element => ({ tag: element.tagName, type: element.type || '', id: element.id }))
  );
  assert.deepEqual(unlabeled, [], 'all form controls should have an accessible name');
  await page.close();
});


test('responsive layout avoids horizontal overflow at narrow, tablet and desktop widths', async () => {
  const page = await browser.newPage();
  await page.goto(origin);
  for (const width of [320, 360, 390, 520, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    for (const tab of ['discover', 'create', 'intelligence', 'learn']) {
      await page.locator('[data-tab="' + tab + '"]').click();
      const metrics = await page.evaluate(() => ({
        viewport: document.documentElement.clientWidth,
        page: document.documentElement.scrollWidth
      }));
      assert.ok(metrics.page <= metrics.viewport + 1,
        'horizontal overflow at ' + width + 'px in ' + tab + ': ' + JSON.stringify(metrics));
    }
  }
  await page.close();
});


test('Pixel 6-sized touch emulation can switch stages and generate the daily batch', async () => {
  const page = await browser.newPage({
    viewport: { width: 412, height: 915 },
    deviceScaleFactor: 2.625,
    isMobile: true,
    hasTouch: true
  });
  await page.goto(origin);
  await page.locator('#tab-create').tap();
  assert.equal(await page.locator('#tab-create').getAttribute('aria-selected'), 'true');
  await page.locator('#tab-discover').tap();
  await seedLicensedOpportunity(page, 'Pixel Test Celebrity');
  await page.locator('#generate').tap();
  await page.waitForFunction(() => document.querySelectorAll('#ideas .idea').length === 30);
  const metrics = await page.evaluate(() => ({
    viewport: document.documentElement.clientWidth,
    page: document.documentElement.scrollWidth,
    pixelRatio: devicePixelRatio,
    ideas: document.querySelectorAll('#ideas .idea').length
  }));
  assert.equal(metrics.pixelRatio, 2.625);
  assert.equal(metrics.ideas, 30);
  assert.ok(metrics.page <= metrics.viewport + 1, 'touch layout should not overflow: ' + JSON.stringify(metrics));
  await page.close();
});

test('celebrity event radar records Redbubble competition, evidence, rights status and a transparent priority score', async () => {
  const page = await browser.newPage();
  await page.goto(origin);
  const eventDate = new Date(Date.now() + 7 * 86400000).toISOString().slice(0, 10);
  await page.locator('#radarCelebrity').fill('Example Actor');
  await page.locator('#radarEvent').fill('Confirmed upcoming film release');
  await page.locator('#radarEventSource').fill('https://example.com/official-film-announcement');
  await page.locator('#radarEventEvidence').fill('Official source confirms the release date.');
  await page.locator('#radarDate').fill(eventDate);
  await page.locator('#radarCertainty').selectOption('confirmed');
  await page.locator('#radarCount').fill('74');
  await page.locator('#radarSignal').selectOption('top-selling');
  await page.locator('#radarRights').selectOption('unverified');
  await page.locator('#radarSource').fill('https://www.redbubble.com/shop/?query=Example%20Actor');
  await page.locator('#radarEvidence').fill('Manual Redbubble check: 74 results and visible related listings.');
  await page.locator('#saveRadarCandidate').click();

  const candidate = await page.evaluate(() => JSON.parse(localStorage.getItem('cican43_radar') || '[]')[0]);
  assert.equal(candidate.celebrity, 'Example Actor');
  assert.equal(candidate.redbubbleCount, 74);
  assert.equal(candidate.signal, 'top-selling');
  assert.equal(candidate.rights, 'unverified');
  assert.equal(await page.locator('#radarCandidates .radar-card').count(), 1);
  assert.match(await page.locator('#radarCandidates').textContent(), /RIGHTS HOLD/);
  assert.match(await page.locator('#radarCandidates').textContent(), /UNDER 100/);
  assert.match(await page.locator('#radarCandidates').textContent(), /100\/100/);
  assert.equal(await page.locator('#radarCountLabel').textContent(), '1 CANDIDATES');
  assert.equal(await page.locator('[data-radar-build]').isDisabled(), true, 'unlicensed celebrity candidate must not unlock a batch');
  const rightsDialog = page.waitForEvent('dialog');
  const blockedClick = page.locator('#generate').click();
  const blocked = await rightsDialog;
  assert.match(blocked.message(), /written commercial licence/);
  await blocked.accept();
  await blockedClick;
  assert.equal(await page.locator('#ideas .idea').count(), 0, 'unlicensed candidate must not generate celebrity designs');

  await page.reload();
  assert.equal(await page.locator('#radarCandidates .radar-card').count(), 1, 'candidate should survive a reload');
  assert.match(await page.locator('#radarCandidates').textContent(), /100\/100/);
  await page.close();
});

