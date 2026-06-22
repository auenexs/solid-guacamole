-- Verdant — Supabase schema
-- ---------------------------------------------------------------------------
-- Run this once in your Supabase project: SQL Editor → New query → paste →
-- Run. It is safe to run again; existing objects and policies are reused.
-- ---------------------------------------------------------------------------

-- 1. Tables -----------------------------------------------------------------

create table if not exists public.plants (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  name text not null,
  species text,
  scientific_name text,
  environment text not null default 'indoor',
  room text,
  light_level text,
  shade_tolerant boolean not null default false,
  water_every_days integer,
  last_watered_at date,
  fertilizer_type text,
  feed_every_days integer,
  last_fed_at date,
  humidity text,
  temp_min integer,
  temp_max integer,
  soil_type text,
  pot_size text,
  has_drainage boolean not null default true,
  toxic_to_cats boolean not null default false,
  toxic_to_dogs boolean not null default false,
  toxicity_notes text,
  health_status text not null default 'okay',
  acquired_at date,
  notes text,
  primary_photo_url text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.photos (
  id uuid primary key default gen_random_uuid(),
  plant_id uuid not null references public.plants (id) on delete cascade,
  user_id uuid not null references auth.users (id) on delete cascade,
  url text not null,
  storage_path text not null,
  caption text,
  taken_at date,
  is_primary boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.activity_logs (
  id uuid primary key default gen_random_uuid(),
  plant_id uuid not null references public.plants (id) on delete cascade,
  user_id uuid not null references auth.users (id) on delete cascade,
  type text not null,
  date date not null default current_date,
  notes text,
  created_at timestamptz not null default now()
);

create index if not exists plants_user_id_idx on public.plants (user_id);
create index if not exists photos_plant_id_idx on public.photos (plant_id);
create index if not exists activity_logs_plant_id_idx on public.activity_logs (plant_id);

-- 2. Row Level Security -----------------------------------------------------
-- Each user can only read and write their own rows.

alter table public.plants enable row level security;
alter table public.photos enable row level security;
alter table public.activity_logs enable row level security;

drop policy if exists "plants_select_own" on public.plants;
drop policy if exists "plants_insert_own" on public.plants;
drop policy if exists "plants_update_own" on public.plants;
drop policy if exists "plants_delete_own" on public.plants;
create policy "plants_select_own" on public.plants for select using (auth.uid() = user_id);
create policy "plants_insert_own" on public.plants for insert with check (auth.uid() = user_id);
create policy "plants_update_own" on public.plants for update using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "plants_delete_own" on public.plants for delete using (auth.uid() = user_id);

drop policy if exists "photos_select_own" on public.photos;
drop policy if exists "photos_insert_own" on public.photos;
drop policy if exists "photos_update_own" on public.photos;
drop policy if exists "photos_delete_own" on public.photos;
create policy "photos_select_own" on public.photos for select using (auth.uid() = user_id);
create policy "photos_insert_own" on public.photos for insert with check (auth.uid() = user_id);
create policy "photos_update_own" on public.photos for update using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "photos_delete_own" on public.photos for delete using (auth.uid() = user_id);

drop policy if exists "activity_select_own" on public.activity_logs;
drop policy if exists "activity_insert_own" on public.activity_logs;
drop policy if exists "activity_update_own" on public.activity_logs;
drop policy if exists "activity_delete_own" on public.activity_logs;
create policy "activity_select_own" on public.activity_logs for select using (auth.uid() = user_id);
create policy "activity_insert_own" on public.activity_logs for insert with check (auth.uid() = user_id);
create policy "activity_update_own" on public.activity_logs for update using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "activity_delete_own" on public.activity_logs for delete using (auth.uid() = user_id);

-- 3. Photo storage ----------------------------------------------------------
-- A public-read bucket; writes are limited to each user's own folder.
-- File layout used by the app: <user_id>/<plant_id>/<random>.<ext>

insert into storage.buckets (id, name, public)
values ('plant-photos', 'plant-photos', true)
on conflict (id) do nothing;

drop policy if exists "plant_photos_read" on storage.objects;
create policy "plant_photos_read"
  on storage.objects for select
  using (bucket_id = 'plant-photos');

drop policy if exists "plant_photos_insert" on storage.objects;
create policy "plant_photos_insert"
  on storage.objects for insert to authenticated
  with check (
    bucket_id = 'plant-photos'
    and (storage.foldername(name))[1] = auth.uid()::text
  );

drop policy if exists "plant_photos_update" on storage.objects;
create policy "plant_photos_update"
  on storage.objects for update to authenticated
  using (
    bucket_id = 'plant-photos'
    and (storage.foldername(name))[1] = auth.uid()::text
  );

drop policy if exists "plant_photos_delete" on storage.objects;
create policy "plant_photos_delete"
  on storage.objects for delete to authenticated
  using (
    bucket_id = 'plant-photos'
    and (storage.foldername(name))[1] = auth.uid()::text
  );
