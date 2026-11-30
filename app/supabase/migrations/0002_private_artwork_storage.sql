-- Apply only after the workspace migration, to an approved Supabase project.
-- Artwork objects are private and stored beneath <auth-user-id>/<project-id>/...
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'cican-artwork',
  'cican-artwork',
  false,
  52428800,
  array['image/png', 'image/jpeg', 'image/webp']::text[]
)
on conflict (id) do nothing;

do $$
declare
  configured_bucket storage.buckets%rowtype;
begin
  select * into configured_bucket
  from storage.buckets
  where id = 'cican-artwork';

  if not found then
    raise exception 'CICAN artwork storage bucket was not created';
  end if;
  if configured_bucket.public is distinct from false then
    raise exception 'CICAN artwork bucket must remain private';
  end if;
  if configured_bucket.file_size_limit is distinct from 52428800 then
    raise exception 'CICAN artwork bucket must enforce a 50 MiB upload limit';
  end if;
  if cardinality(configured_bucket.allowed_mime_types) <> 3 or not (configured_bucket.allowed_mime_types @> array['image/png','image/jpeg','image/webp']::text[]) then
    raise exception 'CICAN artwork bucket must allow only the approved image MIME set';
  end if;
end;
$$;

create policy "CICAN owners read their private artwork"
on storage.objects for select to authenticated
using (
  bucket_id = 'cican-artwork'
  and (storage.foldername(storage.objects.name))[1] = (select auth.uid())::text
  and exists (
    select 1 from public.projects p
    where p.id::text = (storage.foldername(storage.objects.name))[2]
      and p.owner_id = (select auth.uid())
  )
);

create policy "CICAN owners upload to their private folder"
on storage.objects for insert to authenticated
with check (
  bucket_id = 'cican-artwork'
  and (storage.foldername(storage.objects.name))[1] = (select auth.uid())::text
  and exists (
    select 1 from public.projects p
    where p.id::text = (storage.foldername(storage.objects.name))[2]
      and p.owner_id = (select auth.uid())
  )
);

create policy "CICAN owners update their private artwork"
on storage.objects for update to authenticated
using (
  bucket_id = 'cican-artwork'
  and (storage.foldername(storage.objects.name))[1] = (select auth.uid())::text
  and exists (
    select 1 from public.projects p
    where p.id::text = (storage.foldername(storage.objects.name))[2]
      and p.owner_id = (select auth.uid())
  )
)
with check (
  bucket_id = 'cican-artwork'
  and (storage.foldername(storage.objects.name))[1] = (select auth.uid())::text
  and exists (
    select 1 from public.projects p
    where p.id::text = (storage.foldername(storage.objects.name))[2]
      and p.owner_id = (select auth.uid())
  )
);

create policy "CICAN owners delete their private artwork"
on storage.objects for delete to authenticated
using (
  bucket_id = 'cican-artwork'
  and (storage.foldername(storage.objects.name))[1] = (select auth.uid())::text
  and exists (
    select 1 from public.projects p
    where p.id::text = (storage.foldername(storage.objects.name))[2]
      and p.owner_id = (select auth.uid())
  )
);
