const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const appRoot = path.resolve(__dirname, '..', 'app');
const read = file => fs.readFileSync(path.join(appRoot, file), 'utf8');

test('SaaS foundation is isolated from the GitHub Pages root app', () => {
  assert.ok(fs.existsSync(path.join(appRoot, 'package.json')));
  assert.ok(fs.existsSync(path.join(appRoot, 'app/page.tsx')));
  assert.ok(fs.existsSync(path.join(__dirname, '..', 'index.html')));
});

test('server secrets are protected by a server-only module boundary', () => {
  const env = read('lib/server-env.ts');
  assert.match(env, /^import ["']server-only["'];/);
  assert.match(env, /SUPABASE_URL/);
  assert.match(env, /SUPABASE_ANON_KEY/);
  assert.doesNotMatch(env.slice(env.indexOf('export function getSupabaseServerConfig'), env.indexOf('/** Privileged key accessor')), /SERVICE_ROLE/);
  assert.match(env, /export function getSupabaseServiceRoleKey/);
  assert.ok(env.includes('return required("SUPABASE_SERVICE_ROLE_KEY");'));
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
  assert.match(sql, /revoke all on public\.projects, public\.artwork_assets, public\.audit_events from public, anon, authenticated/);
  assert.match(sql, /grant select, insert, update, delete on public\.projects to authenticated/);
  assert.match(sql, /create or replace function public\.cican_set_updated_at/);
  assert.ok(sql.includes('as $$' + String.fromCharCode(10) + 'begin'));
  assert.ok(sql.includes('end;' + String.fromCharCode(10) + '$$;' + String.fromCharCode(10) + 'revoke all on function'));
  assert.match(sql, /set search_path = ''/);
  assert.match(sql, /create trigger projects_set_updated_at/);
  assert.match(sql, /revoke all on function public\.cican_set_updated_at\(\) from public, anon, authenticated/);
});
