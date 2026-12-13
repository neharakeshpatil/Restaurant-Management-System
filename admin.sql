-- The Bay View: admin access. Run AFTER supabase.sql, in Supabase: SQL Editor > New query.
-- FIRST replace YOUR_EMAIL on the line marked below with the email of the user you created.

begin;

create table public.admins (
  user_id uuid primary key references auth.users (id) on delete cascade
);
alter table public.admins enable row level security;
revoke all on public.admins from anon, authenticated;

insert into public.admins (user_id)
select id from auth.users
where lower(email) = lower('YOUR_EMAIL');          -- <== change this

do $$
begin
  if not exists (select 1 from public.admins) then
    raise exception 'No user has that email. Check Authentication > Users, fix the line above and run again.';
  end if;
end $$;

-- true only when the logged-in user is listed in admins
create function public.is_admin() returns boolean
language sql stable security definer set search_path = ''
as $$ select exists (select 1 from public.admins where user_id = auth.uid()) $$;

revoke all on function public.is_admin() from public, anon;
grant execute on function public.is_admin() to authenticated;

-- admins may read bookings and change only their status
grant select, update (status) on public.table_bookings, public.catering_requests to authenticated;

create policy "admins read table bookings" on public.table_bookings
  for select to authenticated using (public.is_admin());
create policy "admins update table bookings" on public.table_bookings
  for update to authenticated using (public.is_admin()) with check (public.is_admin());

create policy "admins read catering requests" on public.catering_requests
  for select to authenticated using (public.is_admin());
create policy "admins update catering requests" on public.catering_requests
  for update to authenticated using (public.is_admin()) with check (public.is_admin());

commit;
