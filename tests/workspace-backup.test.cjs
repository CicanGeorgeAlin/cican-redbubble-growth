const test = require('node:test');
const assert = require('node:assert/strict');

let adapter;
test.before(async () => { adapter = await import('../app/lib/workspace-backup.mjs'); });

const sample = {
  ideas: [{ id: 'd0-0', title: 'Fox', customField: { keep: true } }],
  prepared: ['d0-0'],
  saved: [{ designId: 'd0-0', listing: { tags: ['fox', 'woodland'] } }],
  performance: [{ name: 'Fox sticker', views: 12, sales: 2, earnings: 1.5 }]
};

test('imports exact legacy V42/V49 backup structure without losing record fields', () => {
  const result = adapter.parseWorkspaceBackup(JSON.stringify({ version: 42, ...sample }));
  assert.equal(result.sourceAppVersion, 42);
  assert.deepEqual(result.workspace, sample);
  assert.deepEqual(result.workspace.ideas[0].customField, { keep: true });
});

test('normalizes omitted prepared IDs to an empty list', () => {
  const result = adapter.parseWorkspaceBackup(JSON.stringify({ version: 42, ideas: [], saved: [], performance: [] }));
  assert.deepEqual(result.workspace.prepared, []);
});

test('round-trips the versioned transfer envelope', () => {
  const json = adapter.stringifyWorkspaceBackup(sample, '2026-11-30T00:00:00.000Z');
  const parsed = adapter.parseWorkspaceBackup(json);
  assert.equal(parsed.formatVersion, 1);
  assert.equal(parsed.exportedAt, '2026-11-30T00:00:00.000Z');
  assert.deepEqual(parsed.workspace, sample);
});

test('rejects malformed, incomplete and unsupported backups without partial import', () => {
  assert.throws(() => adapter.parseWorkspaceBackup('{'), /valid JSON/);
  assert.throws(() => adapter.parseWorkspaceBackup(JSON.stringify({ version: 42, ideas: [], saved: [] })), /performance/);
  assert.throws(() => adapter.parseWorkspaceBackup(JSON.stringify({ version: 42, ideas: [], saved: [], performance: [], prepared: [4] })), /design IDs/);
  assert.throws(() => adapter.parseWorkspaceBackup(JSON.stringify({ version: 43, ...sample })), /V42/);
  const future = adapter.createWorkspaceBackup(sample);
  future.formatVersion = 2;
  assert.throws(() => adapter.parseWorkspaceBackup(future), /Unsupported/);
});

test('rejects oversized backup text before parsing', () => {
  assert.throws(() => adapter.parseWorkspaceBackup(' '.repeat(25 * 1024 * 1024 + 1)), /25 MB/);
});
