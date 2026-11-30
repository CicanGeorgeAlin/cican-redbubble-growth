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
  assert.match(sql, /width::bigint \* height::bigint <= 100000000/);
  assert.match(sql, /revoke all on public\.projects, public\.artwork_assets, public\.audit_events from public, anon, authenticated/);
  assert.match(sql, /grant select, insert, update, delete on public\.projects to authenticated/);
  assert.match(sql, /create or replace function public\.cican_set_updated_at/);
  assert.ok(sql.includes('as $$' + String.fromCharCode(10) + 'begin'));
  assert.ok(sql.includes('end;' + String.fromCharCode(10) + '$$;' + String.fromCharCode(10) + 'revoke all on function'));
  assert.match(sql, /set search_path = ''/);
  assert.match(sql, /create trigger projects_set_updated_at/);
  assert.match(sql, /revoke all on function public\.cican_set_updated_at\(\) from public, anon, authenticated/);
});

 
test('Supabase SSR auth keeps service credentials server-side and disables public sign-up', () => {
  const server = read('lib/supabase/server.ts');
  const browser = read('lib/supabase/client.ts');
  const proxy = read('proxy.ts');
  const actions = read('app/auth/actions.ts');
  const callback = read('app/auth/callback/route.ts');
  assert.match(server, /^import ["']server-only["'];/);
  assert.match(server, /createServerClient/);
  assert.match(server, /cookieStore\.getAll/);
  assert.match(server, /cookieStore\.set/);
  assert.doesNotMatch(browser, /SERVICE_ROLE|SUPABASE_SERVICE_ROLE_KEY/);
  assert.match(browser, /NEXT_PUBLIC_SUPABASE_ANON_KEY/);
  assert.match(proxy, /supabase\.auth\.getUser\(\)/);
  assert.match(actions, /shouldCreateUser:\s*false/);
  assert.match(actions, /signInWithOtp/);
  assert.doesNotMatch(actions, /SERVICE_ROLE|SUPABASE_SERVICE_ROLE_KEY/);
  assert.match(callback, /exchangeCodeForSession/);
  assert.match(read('.env.example'), /NEXT_PUBLIC_SITE_URL=/);
  assert.match(read('app/page.tsx'), /href="\/auth\/sign-in"/);
});


test('private artwork storage migration pins a private bucket and user-owned paths', () => {
  const sql = fs.readFileSync(path.join(appRoot, 'supabase/migrations/0002_private_artwork_storage.sql'), 'utf8');
  assert.match(sql, /'cican-artwork'[\s\S]*false[\s\S]*52428800/);
  assert.match(sql, /allowed_mime_types/);
  assert.match(sql, /configured_bucket\.public is distinct from false/);
  assert.match(sql, /storage\.foldername\(storage\.objects\.name\)\)\[1\] = \(select auth\.uid\(\)\)::text/);
  for (const operation of ['select', 'insert', 'update', 'delete']) {
    assert.match(sql, new RegExp('on storage\\.objects for ' + operation));
  }
  assert.doesNotMatch(sql, /public\s*=\s*true/i);
});

test('private workspace creates and lists projects through the signed-in user client', () => {
  const page = read('app/workspace/page.tsx');
  const actions = read('app/workspace/actions.ts');
  assert.match(page, /supabase\.auth\.getUser\(\)/);
  assert.match(page, /\.from\("projects"\)/);
  assert.match(page, /\.select\("id,name,description,created_at,updated_at"\)/);
  assert.match(page, /\.order\("updated_at"/);
  assert.match(page, /action=\{createProject\}/);
  assert.match(actions, /supabase\.auth\.getUser\(\)/);
  assert.match(actions, /\.from\("projects"\)/);
  assert.match(actions, /\.insert\(\{ owner_id: user\.id, name \}\)/);
  assert.match(actions, /name\.length > 120/);
  assert.doesNotMatch(actions, /SERVICE_ROLE|SUPABASE_SERVICE_ROLE_KEY/);
});

test('artwork upload validates file bytes and uses private owner-scoped storage', () => {
  const action = read('app/workspace/actions.ts');
  const page = read('app/workspace/page.tsx');
  const config = read('next.config.ts');
  const validator = read('lib/image-validation.mjs');
  assert.match(action, /fileValue\.size > 50 \* 1024 \* 1024/);
  assert.match(action, /supabase\.auth\.getUser\(\)/);
  assert.match(action, /\.from\("projects"\)[\s\S]*?\.eq\("id", projectId\)/);
  assert.match(action, /validateArtworkBytes/);
  assert.match(action, /user\.id \+ "\/" \+ project\.id/);
  assert.match(action, /\.from\("cican-artwork"\)[\s\S]*?\.upload\(/);
  assert.match(action, /\.from\("artwork_assets"\)\.insert/);
  assert.match(action, /\.remove\(\[storageKey\]\)/);
  assert.doesNotMatch(action, /SERVICE_ROLE|SUPABASE_SERVICE_ROLE_KEY/);
  assert.match(page, /action=\{uploadArtwork\}/);
  assert.match(validator, /image\/png/);
  assert.match(validator, /image\/jpeg/);
  assert.match(validator, /image\/webp/);
  assert.match(validator, /MAX_BYTES = 50 \* 1024 \* 1024/);
  assert.match(validator, /MAX_DIMENSION = 13500/);
  assert.match(config, /bodySizeLimit: "51mb"/);
});

test('storage object paths must also belong to a real project owned by the session', () => {
  const sql = read('supabase/migrations/0002_private_artwork_storage.sql');
  assert.equal(sql.split('p.id::text = (storage.foldername(storage.objects.name))[2]').length - 1, 5);
  assert.equal(sql.split('p.owner_id = (select auth.uid())').length - 1, 5);
});

test('private artwork previews use short-lived owner-scoped signed URLs', () => {
  const page = read('app/workspace/page.tsx');
  assert.match(page, /\.createSignedUrl\(asset\.storage_key, 60\)/);
  assert.match(page, /alt=\{asset\.original_name\}/);
  assert.match(page, /previewUrl: signedError \? undefined : signed\?\.signedUrl/);
  assert.doesNotMatch(page, /getPublicUrl/);
});
