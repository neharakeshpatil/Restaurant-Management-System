-- The Bay View: booking tables. Run once in Supabase: SQL Editor > New query > paste > Run.

create table public.table_bookings (
  id          bigint generated always as identity primary key,
  name        text not null check (char_length(btrim(name)) between 1 and 80),
  phone       text not null check (phone ~ '^\+?[0-9 ]{7,15}$'),
  guests      text not null check (guests in ('2','3','4','5','6','7+')),
  booking_at  timestamp not null,   -- the date and time at the restaurant
  status      text not null default 'new' check (status in ('new','confirmed','cancelled')),
  created_at  timestamptz not null default now(),
  unique (phone, booking_at)        -- stops the same request being sent twice
);

create table public.catering_requests (
  id          bigint generated always as identity primary key,
  name        text not null check (char_length(btrim(name)) between 1 and 80),
  phone       text not null check (phone ~ '^\+?[0-9 ]{7,15}$'),
  occasion    text not null check (occasion in ('Birthday','Anniversary','Cocktail Party','Retirement','Other')),
  guests      text not null check (guests in ('20','40','60','90','100+')),
  notes       text not null default '' check (char_length(notes) <= 1000),
  booking_at  timestamp not null,
  status      text not null default 'new' check (status in ('new','confirmed','cancelled')),
  created_at  timestamptz not null default now(),
  unique (phone, booking_at)
);

-- Security: website visitors may only ADD bookings. They cannot read, change or delete any.
alter table public.table_bookings    enable row level security;
alter table public.catering_requests enable row level security;

revoke all on public.table_bookings, public.catering_requests from anon, authenticated;

grant insert (name, phone, guests, booking_at)
  on public.table_bookings to anon;
grant insert (name, phone, occasion, guests, notes, booking_at)
  on public.catering_requests to anon;

-- One day of slack covers time zone differences.
create policy "visitors can request a table" on public.table_bookings
  for insert to anon
  with check (booking_at > (now() at time zone 'utc') - interval '1 day');

create policy "visitors can request catering" on public.catering_requests
  for insert to anon
  with check (booking_at > (now() at time zone 'utc') - interval '1 day');
