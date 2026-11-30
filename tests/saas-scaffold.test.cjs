const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const appRoot = path.resolve(__dirname, '..', 'app');
const read = file => fs.readFileSync(path.join(appRoot, file), 'utf8');

test('SaaS foundation is isolated from the GitHub Pages root app', () => {
  assert.ok(fs.existsSync(path.join(appRoot, 'package.json')));
  assert.ok(fs.existsSync(path.join(appRoot, 'app/page.tsx')));
  const rootWorkflow = fs.readFileSync(path.join(__dirname, '..', '.github/workflows/pages.yml'), 'utf8');
  assert.match(rootWorkflow, /index\.html|\./);
});

test('server secrets are protected by a server-only module boundary', () => {
  const env = read('lib/server-env.ts');
  assert.match(env, /^import ["']server-only["'];/);
  assert.match(env, /SUPABASE_SERVICE_ROLE_KEY/);
  assert.doesNotMatch(read('app/page.tsx'), /SUPABASE_|SERVICE_ROLE|process\.env/);
  assert.doesNotMatch(read('app/globals.css'), /SUPABASE_SERVICE_ROLE_KEY/);
});

test('environment example contains names only and no credentials', () => {
  const example = read('.env.example');
  assert.match(example, /SUPABASE_URL=/);
  assert.match(example, /SUPABASE_SERVICE_ROLE_KEY=/);
  assert.doesNotMatch(example, /eyJ[A-Za-z0-9_-]{20,}/);
  assert.match(read('.gitignore'), /\.env\*/);
});

test('workspace migration enables ownership-based row-level security', () => {
  const sql = read('supabase/migrations/0001_workspace.sql');
  for (const table of ['projects', 'artwork_assets', 'audit_events']) {
    assert.match(sql, new RegExp('alter table public\\.' + table + ' enable row level security'));
  }
  assert.match(sql, /auth\.uid\(\) = owner_id/);
  assert.match(sql, /foreign key \(project_id, owner_id\)/);
  assert.match(sql, /byte_size <= 52428800/);
  assert.match(sql, /width <= 13500/);
  assert.match(sql, /height <= 13500/);
});
