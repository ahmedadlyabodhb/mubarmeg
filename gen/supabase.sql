-- Mubarmeg: the messages table, and row level security that keeps it private.
-- Run this once in the Supabase dashboard: SQL Editor, New query, paste, Run.

create table if not exists public.messages (
  id          uuid primary key default gen_random_uuid(),
  created_at  timestamptz not null default now(),
  client_ts   timestamptz,
  name        text not null check (char_length(name) between 1 and 120),
  phone       text check (phone is null or char_length(phone) <= 40),
  email       text check (email is null or char_length(email) <= 200),
  service     text check (service is null or char_length(service) <= 120),
  message     text not null check (char_length(message) between 1 and 4000),
  lang        text check (lang in ('en', 'ar')),
  path        text check (path is null or char_length(path) <= 300),
  is_read     boolean not null default false
);

create index if not exists messages_created_at_idx on public.messages (created_at desc);

alter table public.messages enable row level security;

-- The public form may only add a row. It may not read, change or delete anything.
drop policy if exists "public can send a message" on public.messages;
create policy "public can send a message"
  on public.messages for insert to anon with check (true);

-- Only a signed-in user (the owner account) may read or mark messages.
drop policy if exists "owner can read messages" on public.messages;
create policy "owner can read messages"
  on public.messages for select to authenticated using (true);

drop policy if exists "owner can update messages" on public.messages;
create policy "owner can update messages"
  on public.messages for update to authenticated using (true) with check (true);

-- No delete policy on purpose: nothing in the site deletes a message.

revoke all on public.messages from anon;
grant insert on public.messages to anon;
grant select, update on public.messages to authenticated;
