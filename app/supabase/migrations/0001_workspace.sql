-- Apply only to an approved Supabase project. This migration is not auto-run.
create extension if not exists pgcrypto;
create table if not exists public.projects (
 id uuid primary key default gen_random_uuid(),
 owner_id uuid not null references auth.users(id) on delete cascade,
 name text not null check (char_length(name) between 1 and 120),
 description text not null default '',
 created_at timestamptz not null default now(),
 updated_at timestamptz not null default now(),
 unique (id, owner_id)
);
create index if not exists projects_owner_updated_idx on public.projects(owner_id, updated_at desc);

create or replace function public.cican_set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
 new.updated_at = now();
 return new;
end;
$$;
revoke all on function public.cican_set_updated_at() from public, anon, authenticated;
create trigger projects_set_updated_at
 before update on public.projects
 for each row execute function public.cican_set_updated_at();
create table if not exists public.artwork_assets (
 id uuid primary key default gen_random_uuid(),
 owner_id uuid not null references auth.users(id) on delete cascade,
 project_id uuid not null,
 storage_key text not null unique,
 original_name text not null,
 mime_type text not null check (mime_type in ('image/png','image/jpeg','image/webp')),
 byte_size bigint not null check (byte_size > 0 and byte_size <= 52428800),
 width integer not null check (width > 0 and width <= 13500),
 height integer not null check (height > 0 and height <= 13500),
 check (width::bigint * height::bigint <= 100000000),
 created_at timestamptz not null default now(),
 foreign key (project_id, owner_id) references public.projects(id, owner_id) on delete cascade
);
create index if not exists artwork_assets_owner_created_idx on public.artwork_assets(owner_id, created_at desc);
create table if not exists public.audit_events (
 id bigint generated always as identity primary key,
 owner_id uuid not null references auth.users(id) on delete cascade,
 event_type text not null check (char_length(event_type) between 1 and 80),
 resource_type text not null check (char_length(resource_type) between 1 and 80),
 resource_id text,
 metadata jsonb not null default '{}'::jsonb,
 created_at timestamptz not null default now()
);
create index if not exists audit_events_owner_created_idx on public.audit_events(owner_id, created_at desc);
alter table public.projects enable row level security;
alter table public.artwork_assets enable row level security;
alter table public.audit_events enable row level security;
create policy "owners manage their projects" on public.projects for all using (auth.uid() = owner_id) with check (auth.uid() = owner_id);
create policy "owners manage their artwork metadata" on public.artwork_assets for all using (auth.uid() = owner_id) with check (auth.uid() = owner_id and exists (select 1 from public.projects p where p.id = project_id and p.owner_id = auth.uid()));
create policy "owners read their audit events" on public.audit_events for select using (auth.uid() = owner_id);
create policy "owners create their audit events" on public.audit_events for insert with check (auth.uid() = owner_id);
-- Explicitly remove inherited/default access before granting the minimum app role.
revoke all on public.projects, public.artwork_assets, public.audit_events from public, anon, authenticated;
grant select, insert, update, delete on public.projects to authenticated;
grant select, insert, update, delete on public.artwork_assets to authenticated;
grant select, insert on public.audit_events to authenticated;
