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

    const userA = 'aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa';
    const userB = 'bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb';
    await client.query('insert into auth.users(id) values ($1), ($2)', [userA, userB]);
    const projectA = '11111111-1111-4111-8111-111111111111';
    const projectB = '22222222-2222-4222-8222-222222222222';
    await client.query('insert into public.projects(id, owner_id, name) values ($1, $2, $3), ($4, $5, $6)', [projectA,userA,'A project',projectB,userB,'B project']);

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
  } finally {
    await client.end();
  }
});
