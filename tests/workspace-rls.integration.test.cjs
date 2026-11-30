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
  } finally {
    await client.end();
  }
});
