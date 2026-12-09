-- Sample enquiries from the initial setup are flagged so they never read as real leads.
alter table public.messages add column if not exists is_demo boolean not null default false;
alter table public.customers add column if not exists is_demo boolean not null default false;
alter table public.service_requests add column if not exists is_demo boolean not null default false;
alter table public.projects add column if not exists is_demo boolean not null default false;

-- The ten seeded enquiries and their ten customers went in as one batch on 2026-12-08 23:40 UTC.
update public.messages set is_demo = true
 where created_at >= '2026-12-08 23:40:00+00' and created_at < '2026-12-08 23:41:00+00';
update public.customers set is_demo = true
 where created_at >= '2026-12-08 23:40:00+00' and created_at < '2026-12-08 23:41:00+00';
