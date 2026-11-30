const test = require('node:test');
const assert = require('node:assert/strict');
let migration;
test.before(async () => { migration = await import('../app/lib/workspace-migration.mjs'); });
const workspace = { ideas: [{ id: 'fox' }], prepared: ['fox'], saved: [{ designId: 'fox' }], performance: [{ sales: 3 }] };
const parsed = { sourceAppVersion: 42, exportedAt: null, workspace };
test('creates a read-only import review with counts and source version', () => {
 const review = migration.createWorkspaceImportReview(parsed);
 assert.equal(review.sourceAppVersion, 42);
 assert.deepEqual(review.counts, { ideas: 1, prepared: 1, saved: 1, performance: 1 });
 assert.equal(review.workspace, workspace);
 assert.equal(Object.isFrozen(review), true);
 assert.equal(Object.isFrozen(review.counts), true);
});
test('reviewing a backup does not replace current workspace before confirmation', () => {
 const current = { ideas: [{ id: 'existing' }], prepared: [], saved: [], performance: [] };
 const review = migration.createWorkspaceImportReview(parsed);
 assert.deepEqual(current.ideas, [{ id: 'existing' }]);
 assert.equal(review.workspace.ideas[0].id, 'fox');
});
test('returns the reviewed workspace only through explicit confirmation', () => {
 const review = migration.createWorkspaceImportReview(parsed);
 assert.equal(migration.confirmWorkspaceImport(review), workspace);
});
test('rejects invalid review inputs and missing record collections', () => {
 assert.throws(() => migration.createWorkspaceImportReview(null), /validated workspace/);
 assert.throws(() => migration.createWorkspaceImportReview({ workspace: { ideas: [] } }), /saved/);
 assert.throws(() => migration.confirmWorkspaceImport(null), /awaiting confirmation/);
});
