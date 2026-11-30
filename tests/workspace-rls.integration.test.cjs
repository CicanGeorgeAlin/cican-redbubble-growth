const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

test('workspace migration enforces two-user isolation in PostgreSQL', { skip: !process.env.TEST_DATABASE_URL }, async () => {
  const { Client } = require('pg');
  const client = new Client({ connectionString: process.env.TEST_DATABASE_URL });
  await client.connect();
  try {
    await client.query('drop schema if exists public cascade; create schema public;');
    await client.query('drop schema if exists auth cascade; create schema auth;');
    await client.query('create table auth.users (id uuid primary key);');
    await client.query(`create or replace function auth.uid() returns uuid language sql stable as $$ select nullif(current_setting('request.jwt.claim.sub', true), '')::uuid $$;`);
    await client.query('create role anon nologin;');
    await client.query('create role authenticated nologin;');
    await client.query('grant usage on schema public, auth to anon, authenticated; grant execute on function auth.uid() to authenticated;');
    const migration = fs.readFileSync(path.join(__dirname, '..', 'app', 'supabase', 'migrations', '0001_workspace.sql'), 'utf8');
    await client.query(migration);

    // Minimal Supabase Storage schema simulation for the private-bucket policy migration.
    await client.query('create schema storage;');
    await client.query("create table storage.buckets (id text primary key, name text not null, public boolean not null default false, file_size_limit bigint, allowed_mime_types text[]);");
    await client.query("create table storage.objects (id uuid primary key default gen_random_uuid(), bucket_id text not null references storage.buckets(id), name text not null);");
    await client.query('alter table storage.objects enable row level security;');
    await client.query("create or replace function storage.foldername(object_name text) returns text[] language sql immutable as $$ select (string_to_array(object_name, '/'))[1:array_length(string_to_array(object_name, '/'), 1)-1] $$;");
    await client.query('grant usage on schema storage to anon, authenticated; grant execute on function storage.foldername(text) to authenticated; grant select, insert, update, delete on storage.objects to authenticated;');
    const storageMigration = fs.readFileSync(path.join(__dirname, '..', 'app', 'supabase', 'migrations', '0002_private_artwork_storage.sql'), 'utf8');
    await client.query(storageMigration);

    const userA = 'aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa';
    const userB = 'bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb';
    await client.query('insert into auth.users(id) values ($1), ($2)', [userA, userB]);
    const bucket = await client.query("select id, public, file_size_limit, allowed_mime_types from storage.buckets where id = 'cican-artwork'");
    assert.equal(bucket.rows.length, 1);
    assert.equal(bucket.rows[0].public, false);
    assert.equal(Number(bucket.rows[0].file_size_limit), 52428800);
    assert.deepEqual(bucket.rows[0].allowed_mime_types.sort(), ['image/jpeg','image/png','image/webp']);

    const projectA = '11111111-1111-4111-8111-111111111111';
    const projectB = '22222222-2222-4222-8222-222222222222';
    await client.query('insert into public.projects(id, owner_id, name) values ($1, $2, $3), ($4, $5, $6)', [projectA,userA,'A project',projectB,userB,'B project']);

    await client.query("insert into storage.objects(bucket_id,name) values ('cican-artwork',$1),('cican-artwork',$2)", [userA+'/'+projectA+'/a.png', userB+'/'+projectB+'/b.png']);


    await client.query('begin');
    await client.query('set local role authenticated');
    await client.query("select set_config('request.jwt.claim.sub', $1, true)", [userA]);
    const visible = await client.query('select id, owner_id from public.projects order by id');
    assert.deepEqual(visible.rows.map(row => row.id), [projectA]);
    await client.query('savepoint cross_owner_insert');
    await assert.rejects(
      client.query('insert into public.projects(owner_id, name) values ($1, $2)', [userB, 'forbidden']),
      error => error.code === '42501'
    );
    await client.query('rollback to savepoint cross_owner_insert');
    await client.query('insert into public.projects(owner_id, name) values ($1, $2)', [userA, 'A new project']);
    const ownCount = await client.query('select count(*)::int as count from public.projects');
    assert.equal(ownCount.rows[0].count, 2);
    await client.query('rollback');

    await client.query('begin');
    await client.query('set local role authenticated');
    await client.query("select set_config('request.jwt.claim.sub', $1, true)", [userA]);
    await assert.rejects(
      client.query('insert into public.artwork_assets(owner_id, project_id, storage_key, original_name, mime_type, byte_size, width, height) values ($1,$2,$3,$4,$5,$6,$7,$8)', [userA,projectB,'a/foreign.png','foreign.png','image/png',100,10,10]),
      error => error.code === '23503' || error.code === '42501'
    );
    await client.query('rollback');

    await client.query('begin');
    await client.query('set local role authenticated');
    await client.query("select set_config('request.jwt.claim.sub', $1, true)", [userB]);
    const visibleB = await client.query('select id from public.projects');
    assert.deepEqual(visibleB.rows.map(row => row.id), [projectB]);
    await client.query('rollback');

    // Seed one artwork and one audit event for each owner as the database owner.
    await client.query(
      'insert into public.artwork_assets(owner_id, project_id, storage_key, original_name, mime_type, byte_size, width, height) values ($1,$2,$3,$4,$5,$6,$7,$8), ($9,$10,$11,$12,$13,$14,$15,$16)',
      [userA,projectA,'a/own.png','own.png','image/png',100,10,10,userB,projectB,'b/own.png','own.png','image/png',100,10,10]
    );
    await client.query(
      'insert into public.audit_events(owner_id,event_type,resource_type,resource_id) values ($1,$2,$3,$4), ($5,$6,$7,$8)',
      [userA,'created','project',projectA,userB,'created','project',projectB]
    );

    // User A can see and manage only their artwork metadata.
    await client.query('begin');
    await client.query('set local role authenticated');
    await client.query("select set_config('request.jwt.claim.sub', $1, true)", [userA]);
    const ownArtwork = await client.query('select storage_key from public.artwork_assets order by storage_key');
    assert.deepEqual(ownArtwork.rows.map(row => row.storage_key), ['a/own.png']);
    const artworkUpdate = await client.query(
      "update public.artwork_assets set original_name = 'renamed.png' where storage_key = 'a/own.png' returning original_name"
    );
    assert.equal(artworkUpdate.rows[0].original_name, 'renamed.png');
    await client.query('rollback');

    // Audit events are owner-readable/insertable but not updateable or deletable.
    await client.query('begin');
    await client.query('set local role authenticated');
    await client.query("select set_config('request.jwt.claim.sub', $1, true)", [userA]);
    const ownAudit = await client.query('select owner_id from public.audit_events');
    assert.deepEqual(ownAudit.rows.map(row => row.owner_id), [userA]);
    await client.query(
      "insert into public.audit_events(owner_id,event_type,resource_type) values ($1,'exported','project')",
      [userA]
    );
    await client.query('savepoint reject_spoofed_audit');
    await assert.rejects(
      client.query("insert into public.audit_events(owner_id,event_type,resource_type) values ($1,'spoofed','project')", [userB]),
      error => error.code === '42501'
    );
    await client.query('rollback to savepoint reject_spoofed_audit');
    await client.query('savepoint reject_audit_update');
    await assert.rejects(
      client.query("update public.audit_events set event_type = 'tampered' where owner_id = $1", [userA]),
      error => error.code === '42501'
    );
    await client.query('rollback to savepoint reject_audit_update');
    await client.query('savepoint reject_audit_delete');
    await assert.rejects(
      client.query('delete from public.audit_events where owner_id = $1', [userA]),
      error => error.code === '42501'
    );
    await client.query('rollback to savepoint reject_audit_delete');
    await client.query('rollback');

    // The timestamp trigger overwrites caller-supplied stale timestamps.
    await client.query('begin');
    await client.query('set local role authenticated');
    await client.query("select set_config('request.jwt.claim.sub', $1, true)", [userA]);
    const timestamp = await client.query(
      "update public.projects set updated_at = '2000-01-01T00:00:00Z' where id = $1 returning updated_at",
      [projectA]
    );
    assert.ok(new Date(timestamp.rows[0].updated_at).getTime() > Date.parse('2000-01-01T00:00:00Z'));
    await client.query('rollback');

    // User B remains isolated from A's artwork and audit records.
    await client.query('begin');
    await client.query('set local role authenticated');
    await client.query("select set_config('request.jwt.claim.sub', $1, true)", [userB]);
    const bArtwork = await client.query('select storage_key from public.artwork_assets');
    assert.deepEqual(bArtwork.rows.map(row => row.storage_key), ['b/own.png']);
    const bAudit = await client.query('select owner_id from public.audit_events');
    assert.deepEqual(bAudit.rows.map(row => row.owner_id), [userB]);
    await client.query('rollback');

    // The private Storage bucket only exposes objects under the authenticated user's first path segment.
    await client.query('begin');
    await client.query('set local role authenticated');
    await client.query("select set_config('request.jwt.claim.sub', $1, true)", [userA]);
    const aObjects = await client.query("select name from storage.objects where bucket_id = 'cican-artwork'");
    assert.deepEqual(aObjects.rows.map(row => row.name), [userA+'/'+projectA+'/a.png']);
    await client.query('savepoint reject_foreign_storage_path');
    await assert.rejects(
      client.query("insert into storage.objects(bucket_id,name) values ('cican-artwork',$1)", [userB+'/'+projectB+'/spoof.png']),
      error => error.code === '42501'
    );
    await client.query('rollback to savepoint reject_foreign_storage_path');
    await client.query("insert into storage.objects(bucket_id,name) values ('cican-artwork',$1)", [userA+'/'+projectA+'/new.png']);
    await client.query('savepoint reject_unowned_project_path');
    await assert.rejects(
      client.query("insert into storage.objects(bucket_id,name) values ('cican-artwork',$1)", [userA+'/'+projectB+'/not-owned.png']),
      error => error.code === '42501'
    );
    await client.query('rollback to savepoint reject_unowned_project_path');
    const ownObjectCount = await client.query("select count(*)::int as count from storage.objects where bucket_id = 'cican-artwork'");
    assert.equal(ownObjectCount.rows[0].count, 2);
    await client.query('rollback');

    await client.query('begin');
    await client.query('set local role authenticated');
    await client.query("select set_config('request.jwt.claim.sub', $1, true)", [userB]);
    const bObjects = await client.query("select name from storage.objects where bucket_id = 'cican-artwork'");
    assert.deepEqual(bObjects.rows.map(row => row.name), [userB+'/'+projectB+'/b.png']);
    await client.query('rollback');
  } finally {
    await client.end();
  }
});
