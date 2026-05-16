-- Run this SQL in the Supabase SQL Editor (supabase.com → your project → SQL Editor)

-- Create products table
create table if not exists products (
  id uuid default gen_random_uuid() primary key,
  name text not null,
  slug text not null unique,
  description text default '',
  price decimal(10,2) not null,
  images text[] default '{}',
  width integer,
  length integer,
  material text,
  category text not null default 'asude',
  origin text,
  in_stock boolean default true,
  featured boolean default false,
  created_at timestamptz default now()
);

-- Enable Row Level Security
alter table products enable row level security;

-- Allow public reads
create policy "Public can read products"
  on products for select
  using (true);

-- Only service role can write (admin operations)
create policy "Service role can write products"
  on products for all
  using (auth.role() = 'service_role');

-- Create storage bucket for carpet images
-- Run this in the Storage section of Supabase dashboard:
-- 1. Go to Storage → New bucket
-- 2. Name: carpet-images
-- 3. Make it PUBLIC
-- 4. File size limit: 5MB
-- 5. Allowed MIME types: image/jpeg, image/png, image/webp

-- Or run this:
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'carpet-images',
  'carpet-images',
  true,
  5242880,
  array['image/jpeg', 'image/png', 'image/webp', 'image/gif']
)
on conflict (id) do nothing;

-- Storage policy: public read
create policy "Public read carpet images"
  on storage.objects for select
  using (bucket_id = 'carpet-images');

-- Storage policy: admin write
create policy "Admin upload carpet images"
  on storage.objects for insert
  with check (bucket_id = 'carpet-images');

-- Homepage hero slider (managed from /admin/hero)
create table if not exists hero_slides_config (
  id smallint primary key default 1 check (id = 1),
  slides jsonb not null,
  updated_at timestamptz default now()
);

alter table hero_slides_config enable row level security;

create policy "Public read hero slides config"
  on hero_slides_config for select
  using (true);
-- Inserts/updates use the service role from API routes (bypasses RLS)
