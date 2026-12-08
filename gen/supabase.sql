-- Mubarmeg: the messages table, and row level security that keeps it private.
-- Safe to run more than once: every policy and every grant is dropped or revoked first,
-- so this replaces any earlier version of itself.
-- Supabase dashboard, SQL Editor, New query, paste, Run.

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

-- Remove any policy an earlier version of this script created.
drop policy if exists "public can send a message" on public.messages;
drop policy if exists "owner can read messages"   on public.messages;
drop policy if exists "owner can update messages" on public.messages;
drop policy if exists "admin can read messages"   on public.messages;
drop policy if exists "admin can update messages" on public.messages;

-- The public form may add a row, and nothing else. It also works while the owner is
-- signed in: the browser sends the owner's token, and the role is then authenticated.
create policy "public can send a message"
  on public.messages for insert to anon, authenticated
  with check (true);

-- Only the owner's account may read or change a row. Keyed on the email inside the
-- JWT, so it holds before the user id is known, and for anyone else it returns nothing.
create policy "owner can read messages"
  on public.messages for select to authenticated
  using (((select auth.jwt()) ->> 'email') = 'ahmed.ai.dev12@gmail.com');

create policy "owner can update messages"
  on public.messages for update to authenticated
  using (((select auth.jwt()) ->> 'email') = 'ahmed.ai.dev12@gmail.com')
  with check (((select auth.jwt()) ->> 'email') = 'ahmed.ai.dev12@gmail.com');

-- Column level privileges: the form cannot set id, created_at or is_read,
-- and the owner can change nothing except is_read.
revoke all on public.messages from anon;
revoke all on public.messages from authenticated;

grant insert (name, phone, email, service, message, lang, path, client_ts)
  on public.messages to anon, authenticated;
grant select on public.messages to authenticated;
grant update (is_read) on public.messages to authenticated;

-- No delete privilege and no delete policy: nothing in the site can delete a message.
