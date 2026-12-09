-- Mubarmeg: the CRM layer behind the admin dashboard.
-- Customers, service requests, projects (with stage history) and one activity log.
-- Safe to run more than once: every object is created only if it is missing, and
-- every policy and grant is dropped or revoked first, so this replaces any earlier
-- version of itself. Supabase dashboard, SQL Editor, New query, paste, Run.
--
-- Everything here is private to the owner. Row level security keys on the email
-- inside the JWT, the same way public.messages does, so a signed-in stranger reads
-- nothing and the public anon key cannot touch any of it.

-- ---------------------------------------------------------------- helpers
create or replace function public.touch_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end $$;

-- ---------------------------------------------------------------- customers
create table if not exists public.customers (
  id            uuid primary key default gen_random_uuid(),
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now(),
  name          text not null check (char_length(name) between 1 and 120),
  email         text check (email is null or char_length(email) <= 200),
  phone         text check (phone is null or char_length(phone) <= 40),
  company       text check (company is null or char_length(company) <= 160),
  business_type text check (business_type is null or business_type in
                  ('clinic','restaurant','shop','office','education','other')),
  service       text check (service is null or char_length(service) <= 60),
  contact_date  date not null default current_date,
  status        text not null default 'lead' check (status in ('lead','active','past')),
  notes         text check (notes is null or char_length(notes) <= 4000)
);

create index if not exists customers_status_idx on public.customers (status);
create index if not exists customers_contact_date_idx on public.customers (contact_date desc);
create unique index if not exists customers_email_key on public.customers (lower(email)) where email is not null;
create unique index if not exists customers_phone_key on public.customers (phone) where phone is not null;

drop trigger if exists customers_touch on public.customers;
create trigger customers_touch before update on public.customers
  for each row execute function public.touch_updated_at();

-- ---------------------------------------------------------------- backfill
-- One pass over the enquiries that already exist, so the customers list starts
-- from the people who actually wrote in rather than from nothing.
insert into public.customers (name, email, phone, service, status, contact_date, created_at)
select distinct on (coalesce(lower(m.email), m.phone))
       m.name, m.email, m.phone, m.service, 'lead', m.created_at::date, m.created_at
  from public.messages m
 where (m.email is not null or m.phone is not null)
   and not exists (
     select 1 from public.customers c
      where (m.email is not null and lower(c.email) = lower(m.email))
         or (m.phone is not null and c.phone = m.phone))
 order by coalesce(lower(m.email), m.phone), m.created_at;

-- ---------------------------------------------------------------- service requests
create table if not exists public.service_requests (
  id            uuid primary key default gen_random_uuid(),
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now(),
  customer_id   uuid references public.customers (id) on delete restrict,
  message_id    uuid references public.messages (id) on delete set null,
  title         text not null check (char_length(title) between 1 and 160),
  service_type  text not null default 'other' check (service_type in
                  ('websites','systems','automation','support','other')),
  details       text check (details is null or char_length(details) <= 4000),
  budget        numeric(12,2) check (budget is null or budget >= 0),
  currency      text not null default 'EGP' check (currency in ('EGP','USD','EUR','SAR','AED')),
  delivery_date date,
  status        text not null default 'new' check (status in
                  ('new','review','progress','completed','cancelled')),
  notes         text check (notes is null or char_length(notes) <= 4000)
);

create index if not exists service_requests_status_idx on public.service_requests (status);
create index if not exists service_requests_customer_idx on public.service_requests (customer_id);
create index if not exists service_requests_created_idx on public.service_requests (created_at desc);
create index if not exists service_requests_delivery_idx on public.service_requests (delivery_date);

drop trigger if exists service_requests_touch on public.service_requests;
create trigger service_requests_touch before update on public.service_requests
  for each row execute function public.touch_updated_at();

-- ---------------------------------------------------------------- projects
create table if not exists public.projects (
  id            uuid primary key default gen_random_uuid(),
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now(),
  customer_id   uuid references public.customers (id) on delete restrict,
  request_id    uuid references public.service_requests (id) on delete set null,
  name          text not null check (char_length(name) between 1 and 160),
  service_type  text not null default 'other' check (service_type in
                  ('websites','systems','automation','support','other')),
  budget        numeric(12,2) check (budget is null or budget >= 0),
  currency      text not null default 'EGP' check (currency in ('EGP','USD','EUR','SAR','AED')),
  start_date    date,
  delivery_date date,
  status        text not null default 'new' check (status in
                  ('new','review','progress','completed','cancelled')),
  notes         text check (notes is null or char_length(notes) <= 4000)
);

create index if not exists projects_status_idx on public.projects (status);
create index if not exists projects_customer_idx on public.projects (customer_id);
create index if not exists projects_created_idx on public.projects (created_at desc);

drop trigger if exists projects_touch on public.projects;
create trigger projects_touch before update on public.projects
  for each row execute function public.touch_updated_at();

-- ---------------------------------------------------------------- project stage history
create table if not exists public.project_stages (
  id         uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.projects (id) on delete cascade,
  created_at timestamptz not null default now(),
  status     text not null check (status in
               ('new','review','progress','completed','cancelled')),
  note       text check (note is null or char_length(note) <= 1000)
);

create index if not exists project_stages_project_idx on public.project_stages (project_id, created_at);

-- ---------------------------------------------------------------- activity log
create table if not exists public.activity_log (
  id          uuid primary key default gen_random_uuid(),
  created_at  timestamptz not null default now(),
  entity_type text not null check (entity_type in
                ('message','customer','request','project','settings')),
  entity_id   uuid,
  action      text not null check (char_length(action) between 1 and 40),
  detail      text check (detail is null or char_length(detail) <= 500),
  actor_email text check (actor_email is null or char_length(actor_email) <= 200)
);

create index if not exists activity_log_created_idx on public.activity_log (created_at desc);

-- ---------------------------------------------------------------- activity triggers
-- Written by the database itself, so the feed is right even when a row is changed
-- from somewhere other than the dashboard. Security definer: the writer only needs
-- the row-level policy on its own table, not on the log.
create or replace function public.log_activity()
returns trigger language plpgsql security definer set search_path = public as $$
declare
  etype text := tg_argv[0];
  label text;
  detail text;
  eid uuid;
  actor text;
begin
  if tg_op = 'DELETE' then
    eid := old.id;
    label := 'deleted';
    detail := null;
  elsif tg_op = 'INSERT' then
    eid := new.id;
    label := 'created';
    detail := coalesce(to_jsonb(new) ->> 'title', to_jsonb(new) ->> 'name');
  else
    eid := new.id;
    if to_jsonb(new) ->> 'status' is distinct from to_jsonb(old) ->> 'status' then
      label := 'status';
      detail := (to_jsonb(old) ->> 'status') || '>' || (to_jsonb(new) ->> 'status');
    else
      label := 'updated';
      detail := coalesce(to_jsonb(new) ->> 'title', to_jsonb(new) ->> 'name');
    end if;
  end if;
  actor := coalesce((select auth.jwt()) ->> 'email', 'system');
  insert into public.activity_log (entity_type, entity_id, action, detail, actor_email)
  values (etype, eid, label, detail, actor);
  return null;
end $$;

drop trigger if exists customers_activity on public.customers;
create trigger customers_activity after insert or update on public.customers
  for each row execute function public.log_activity('customer');

drop trigger if exists service_requests_activity on public.service_requests;
create trigger service_requests_activity after insert or update on public.service_requests
  for each row execute function public.log_activity('request');

drop trigger if exists projects_activity on public.projects;
create trigger projects_activity after insert or update on public.projects
  for each row execute function public.log_activity('project');

drop trigger if exists messages_activity on public.messages;
create trigger messages_activity after insert on public.messages
  for each row execute function public.log_activity('message');

-- ---------------------------------------------------------------- a new enquiry becomes a customer
-- The public form may only insert into messages. This runs as the table owner, so
-- the person who wrote in shows up under Customers without the public key ever
-- getting near that table. Existing rows are matched on email or phone first.
create or replace function public.message_to_customer()
returns trigger language plpgsql security definer set search_path = public as $$
declare
  cid uuid;
begin
  if new.email is null and new.phone is null then
    return new;
  end if;
  select id into cid from public.customers
   where (new.email is not null and lower(email) = lower(new.email))
      or (new.phone is not null and phone = new.phone)
   limit 1;
  if cid is null then
    insert into public.customers (name, email, phone, service, status, contact_date)
    values (new.name, new.email, new.phone, new.service, 'lead', coalesce(new.created_at::date, current_date))
    returning id into cid;
  else
    update public.customers
       set email = coalesce(email, new.email),
           phone = coalesce(phone, new.phone),
           service = coalesce(service, new.service)
     where id = cid;
  end if;
  return new;
end $$;

drop trigger if exists messages_to_customer on public.messages;
create trigger messages_to_customer after insert on public.messages
  for each row execute function public.message_to_customer();

-- ---------------------------------------------------------------- row level security
alter table public.customers        enable row level security;
alter table public.service_requests enable row level security;
alter table public.projects         enable row level security;
alter table public.project_stages   enable row level security;
alter table public.activity_log     enable row level security;

drop policy if exists "owner can read customers"   on public.customers;
drop policy if exists "owner can add customers"    on public.customers;
drop policy if exists "owner can change customers" on public.customers;
create policy "owner can read customers" on public.customers for select to authenticated
  using (((select auth.jwt()) ->> 'email') = 'ahmed.ai.dev12@gmail.com');
create policy "owner can add customers" on public.customers for insert to authenticated
  with check (((select auth.jwt()) ->> 'email') = 'ahmed.ai.dev12@gmail.com');
create policy "owner can change customers" on public.customers for update to authenticated
  using (((select auth.jwt()) ->> 'email') = 'ahmed.ai.dev12@gmail.com')
  with check (((select auth.jwt()) ->> 'email') = 'ahmed.ai.dev12@gmail.com');

drop policy if exists "owner can read requests"   on public.service_requests;
drop policy if exists "owner can add requests"    on public.service_requests;
drop policy if exists "owner can change requests" on public.service_requests;
create policy "owner can read requests" on public.service_requests for select to authenticated
  using (((select auth.jwt()) ->> 'email') = 'ahmed.ai.dev12@gmail.com');
create policy "owner can add requests" on public.service_requests for insert to authenticated
  with check (((select auth.jwt()) ->> 'email') = 'ahmed.ai.dev12@gmail.com');
create policy "owner can change requests" on public.service_requests for update to authenticated
  using (((select auth.jwt()) ->> 'email') = 'ahmed.ai.dev12@gmail.com')
  with check (((select auth.jwt()) ->> 'email') = 'ahmed.ai.dev12@gmail.com');

drop policy if exists "owner can read projects"   on public.projects;
drop policy if exists "owner can add projects"    on public.projects;
drop policy if exists "owner can change projects" on public.projects;
create policy "owner can read projects" on public.projects for select to authenticated
  using (((select auth.jwt()) ->> 'email') = 'ahmed.ai.dev12@gmail.com');
create policy "owner can add projects" on public.projects for insert to authenticated
  with check (((select auth.jwt()) ->> 'email') = 'ahmed.ai.dev12@gmail.com');
create policy "owner can change projects" on public.projects for update to authenticated
  using (((select auth.jwt()) ->> 'email') = 'ahmed.ai.dev12@gmail.com')
  with check (((select auth.jwt()) ->> 'email') = 'ahmed.ai.dev12@gmail.com');

drop policy if exists "owner can read stages" on public.project_stages;
drop policy if exists "owner can add stages"  on public.project_stages;
create policy "owner can read stages" on public.project_stages for select to authenticated
  using (((select auth.jwt()) ->> 'email') = 'ahmed.ai.dev12@gmail.com');
create policy "owner can add stages" on public.project_stages for insert to authenticated
  with check (((select auth.jwt()) ->> 'email') = 'ahmed.ai.dev12@gmail.com');

drop policy if exists "owner can read activity" on public.activity_log;
drop policy if exists "owner can add activity"  on public.activity_log;
create policy "owner can read activity" on public.activity_log for select to authenticated
  using (((select auth.jwt()) ->> 'email') = 'ahmed.ai.dev12@gmail.com');
create policy "owner can add activity" on public.activity_log for insert to authenticated
  with check (((select auth.jwt()) ->> 'email') = 'ahmed.ai.dev12@gmail.com');

-- ---------------------------------------------------------------- privileges
-- The public key gets nothing. The owner reads and writes; nothing here can be
-- deleted, so a customer, a request or a project is never lost by a stray click.
revoke all on public.customers        from anon, authenticated;
revoke all on public.service_requests from anon, authenticated;
revoke all on public.projects         from anon, authenticated;
revoke all on public.project_stages   from anon, authenticated;
revoke all on public.activity_log     from anon, authenticated;

grant select, insert, update on public.customers        to authenticated;
grant select, insert, update on public.service_requests to authenticated;
grant select, insert, update on public.projects         to authenticated;
grant select, insert         on public.project_stages   to authenticated;
grant select, insert         on public.activity_log     to authenticated;
