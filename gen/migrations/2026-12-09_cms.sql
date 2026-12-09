create table if not exists public.site_services(
  id uuid primary key default gen_random_uuid(),
  sort int not null default 0,
  visible boolean not null default true,
  name_en text not null default '', name_ar text not null default '',
  desc_en text not null default '', desc_ar text not null default '',
  price_en text not null default '', price_ar text not null default '',
  updated_at timestamptz not null default now());
alter table public.site_services enable row level security;
grant select on public.site_services to anon, authenticated;
grant insert, update, delete on public.site_services to authenticated;
drop policy if exists site_services_read on public.site_services;
create policy site_services_read on public.site_services for select using (true);
drop policy if exists site_services_write on public.site_services;
create policy site_services_write on public.site_services for all to authenticated
  using (lower(auth.jwt()->>'email')='ahmed.ai.dev12@gmail.com')
  with check (lower(auth.jwt()->>'email')='ahmed.ai.dev12@gmail.com');

create table if not exists public.site_articles(
  id uuid primary key default gen_random_uuid(),
  sort int not null default 0,
  published boolean not null default false,
  published_on date,
  title_en text not null default '', title_ar text not null default '',
  body_en text not null default '', body_ar text not null default '',
  url text not null default '',
  updated_at timestamptz not null default now());
alter table public.site_articles enable row level security;
grant select on public.site_articles to anon, authenticated;
grant insert, update, delete on public.site_articles to authenticated;
drop policy if exists site_articles_read on public.site_articles;
create policy site_articles_read on public.site_articles for select using (true);
drop policy if exists site_articles_write on public.site_articles;
create policy site_articles_write on public.site_articles for all to authenticated
  using (lower(auth.jwt()->>'email')='ahmed.ai.dev12@gmail.com')
  with check (lower(auth.jwt()->>'email')='ahmed.ai.dev12@gmail.com');

create table if not exists public.site_images(
  key text primary key,
  url text not null default '',
  alt_en text not null default '', alt_ar text not null default '',
  updated_at timestamptz not null default now());
alter table public.site_images enable row level security;
grant select on public.site_images to anon, authenticated;
grant insert, update, delete on public.site_images to authenticated;
drop policy if exists site_images_table_read on public.site_images;
create policy site_images_table_read on public.site_images for select using (true);
drop policy if exists site_images_table_write on public.site_images;
create policy site_images_table_write on public.site_images for all to authenticated
  using (lower(auth.jwt()->>'email')='ahmed.ai.dev12@gmail.com')
  with check (lower(auth.jwt()->>'email')='ahmed.ai.dev12@gmail.com');

create table if not exists public.site_sections(
  key text primary key,
  visible boolean not null default true,
  updated_at timestamptz not null default now());
alter table public.site_sections enable row level security;
grant select on public.site_sections to anon, authenticated;
grant insert, update, delete on public.site_sections to authenticated;
drop policy if exists site_sections_read on public.site_sections;
create policy site_sections_read on public.site_sections for select using (true);
drop policy if exists site_sections_write on public.site_sections;
create policy site_sections_write on public.site_sections for all to authenticated
  using (lower(auth.jwt()->>'email')='ahmed.ai.dev12@gmail.com')
  with check (lower(auth.jwt()->>'email')='ahmed.ai.dev12@gmail.com');

insert into storage.buckets (id, name, public) values ('site','site',true) on conflict (id) do nothing;
drop policy if exists site_storage_read on storage.objects;
create policy site_storage_read on storage.objects for select using (bucket_id='site');
drop policy if exists site_storage_insert on storage.objects;
create policy site_storage_insert on storage.objects for insert to authenticated
  with check (bucket_id='site' and lower(auth.jwt()->>'email')='ahmed.ai.dev12@gmail.com');
drop policy if exists site_storage_update on storage.objects;
create policy site_storage_update on storage.objects for update to authenticated
  using (bucket_id='site' and lower(auth.jwt()->>'email')='ahmed.ai.dev12@gmail.com');
drop policy if exists site_storage_delete on storage.objects;
create policy site_storage_delete on storage.objects for delete to authenticated
  using (bucket_id='site' and lower(auth.jwt()->>'email')='ahmed.ai.dev12@gmail.com');
