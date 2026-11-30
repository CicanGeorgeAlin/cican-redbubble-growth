const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');

const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
const start = html.indexOf('const CRC32_TABLE=');
const end = html.indexOf('async function renderProductCanvas', start);
assert.ok(start >= 0 && end > start, 'production ZIP and canvas helpers must be present');

const productionHelpers = vm.runInNewContext(
  html.slice(start, end) + ';({ crc32, makeZip, productCanvasMetrics });',
  { TextEncoder, Uint8Array, Blob }
);

function independentCrc32(bytes) {
  let crc = 0xffffffff;
  for (const byte of bytes) {
    crc ^= byte;
    for (let bit = 0; bit < 8; bit++) {
      crc = (crc >>> 1) ^ ((crc & 1) ? 0xedb88320 : 0);
    }
  }
  return (crc ^ 0xffffffff) >>> 0;
}

function readU16(bytes, offset) {
  return bytes[offset] | (bytes[offset + 1] << 8);
}

function readU32(bytes, offset) {
  return (bytes[offset] | (bytes[offset + 1] << 8) |
    (bytes[offset + 2] << 16) | (bytes[offset + 3] << 24)) >>> 0;
}

function readPngU32(bytes, offset) {
  return ((bytes[offset] * 0x1000000) + (bytes[offset + 1] << 16) +
    (bytes[offset + 2] << 8) + bytes[offset + 3]) >>> 0;
}

function inspectZip(bytes) {
  let eocd = -1;
  for (let i = bytes.length - 22; i >= Math.max(0, bytes.length - 65557); i--) {
    if (readU32(bytes, i) === 0x06054b50) { eocd = i; break; }
  }
  assert.notEqual(eocd, -1, 'ZIP end-of-central-directory record exists');
  const count = readU16(bytes, eocd + 10);
  const centralSize = readU32(bytes, eocd + 12);
  const centralOffset = readU32(bytes, eocd + 16);
  assert.equal(centralOffset + centralSize, eocd, 'central directory ends at EOCD');

  const entries = [];
  let cursor = centralOffset;
  for (let i = 0; i < count; i++) {
    assert.equal(readU32(bytes, cursor), 0x02014b50, 'central directory signature');
    const crc = readU32(bytes, cursor + 16);
    const compressedSize = readU32(bytes, cursor + 20);
    const uncompressedSize = readU32(bytes, cursor + 24);
    const nameLength = readU16(bytes, cursor + 28);
    const extraLength = readU16(bytes, cursor + 30);
    const commentLength = readU16(bytes, cursor + 32);
    const localOffset = readU32(bytes, cursor + 42);
    const name = new TextDecoder().decode(bytes.slice(cursor + 46, cursor + 46 + nameLength));
    assert.equal(compressedSize, uncompressedSize, 'stored entry sizes agree');
    assert.equal(readU32(bytes, localOffset), 0x04034b50, 'local file header signature');
    const localNameLength = readU16(bytes, localOffset + 26);
    const localExtraLength = readU16(bytes, localOffset + 28);
    const dataStart = localOffset + 30 + localNameLength + localExtraLength;
    const data = bytes.slice(dataStart, dataStart + uncompressedSize);
    assert.equal(independentCrc32(data), crc, name + ' CRC-32 validates');
    entries.push({ name, data, crc });
    cursor += 46 + nameLength + extraLength + commentLength;
  }
  assert.equal(cursor, centralOffset + centralSize, 'all central directory bytes consumed');
  return entries;
}

const transparentPng = Uint8Array.from(Buffer.from(
  '89504e470d0a1a0a0000000d49484452000000010000000108060000001f15c489' +
  '0000000b49444154789c636000020000050001a5f645400000000049454e44ae426082',
  'hex'
));

test('production ZIP writer creates an extractable archive with valid directory and CRCs', async () => {
  const files = [
    { name: 'primary/transparent.png', data: transparentPng },
    { name: 'listing/description.txt', data: new TextEncoder().encode('CICAN GROWTH test export') }
  ];
  const blob = productionHelpers.makeZip(files);
  assert.equal(blob.type, 'application/zip');
  const entries = inspectZip(new Uint8Array(await blob.arrayBuffer()));
  assert.deepEqual(entries.map(entry => entry.name), files.map(file => file.name));
  for (let i = 0; i < files.length; i++) {
    assert.deepEqual([...entries[i].data], [...files[i].data]);
  }
});

test('ZIP export preserves PNG signature, dimensions and alpha-capable colour type', async () => {
  const blob = productionHelpers.makeZip([{ name: 'artwork.png', data: transparentPng }]);
  const [entry] = inspectZip(new Uint8Array(await blob.arrayBuffer()));
  assert.deepEqual([...entry.data.slice(0, 8)], [137, 80, 78, 71, 13, 10, 26, 10]);
  assert.equal(readPngU32(entry.data, 16), 1, 'fixture PNG width');
  assert.equal(readPngU32(entry.data, 20), 1, 'fixture PNG height');
  assert.equal(entry.data[25], 6, 'fixture PNG uses RGBA colour type');
});

test('production CRC-32 agrees with an independent implementation', () => {
  const bytes = new TextEncoder().encode('CICAN GROWTH');
  assert.equal(productionHelpers.crc32(bytes), independentCrc32(bytes));
});

test('product canvas metrics preserve contain artwork without crop', () => {
  const metrics = productionHelpers.productCanvasMetrics(1000, 1000, 2000, 1000, 'contain');
  assert.equal(metrics.cropPercent, 0);
  assert.equal(metrics.cropAxis, 'none');
  assert.equal(metrics.scale, 1);
});

test('cover-fit metrics quantify crop so the existing 8 percent guard can reject risky variants', () => {
  const risky = productionHelpers.productCanvasMetrics(2000, 1000, 1000, 1000, 'cover');
  assert.equal(risky.cropAxis, 'horizontal');
  assert.ok(risky.cropPercent > 8);
  assert.match(html, /fitMode==="cover"&&rendered\.metrics\.cropPercent>8/);
  const safe = productionHelpers.productCanvasMetrics(1000, 1000, 1000, 1000, 'cover');
  assert.equal(safe.cropPercent, 0);
});
