-- The Bay View: menu editing, table availability, orders and billing.
-- Run ONCE, after supabase.sql and admin.sql, in Supabase: SQL Editor > New query.
begin;

-- ===================== Menu =====================
create table public.menu_items (
  id          text primary key check (id ~ '^[a-z0-9-]+$'),
  name        text not null check (char_length(btrim(name)) between 1 and 80),
  price       numeric(7,2) not null check (price >= 0),
  category    text not null check (category in ('drinks','appetizer','main','dessert')),
  section     text not null check (char_length(btrim(section)) between 1 and 40),
  description text not null default '',
  image       text,
  bestseller  boolean not null default false,
  available   boolean not null default true,
  position    int not null default 1000
);

insert into public.menu_items (id, name, price, category, section, description, image, bestseller, position) values
  ('espresso', 'Espresso', 1, 'drinks', 'Coffee', 'A small, strong shot made by pushing hot water through finely ground coffee under pressure. It is topped with a golden-brown layer called crema.', 'images/espresso.jpg', true, 1),
  ('cafe-latte', 'Cafe Latte', 2, 'drinks', 'Coffee', 'Espresso blended with plenty of steamed milk and finished with a thin layer of foam. Smooth, mellow and often decorated with latte art.', 'images/cafe-latte.jpg', true, 2),
  ('cappuccino', 'Cappuccino', 3, 'drinks', 'Coffee', 'Espresso topped with equal measures of steamed milk and thick milk foam.', null, false, 3),
  ('coffee', 'Coffee', 2, 'drinks', 'Coffee', 'A classic cup of freshly brewed coffee.', null, false, 4),
  ('americano', 'Americano', 2, 'drinks', 'Coffee', 'Espresso lengthened with hot water for a smooth, full cup.', null, false, 5),
  ('cold-brew', 'Cold Brew', 1, 'drinks', 'Coffee', 'Coffee steeped slowly in cold water and served chilled.', null, false, 6),
  ('irish-coffee', 'Irish Coffee', 2, 'drinks', 'Coffee', 'Hot coffee with Irish whiskey and sugar, topped with cream. Contains alcohol.', null, false, 7),
  ('darjeeling-tea', 'Darjeeling Tea', 1, 'drinks', 'Tea', 'Grown in the hills around Darjeeling, West Bengal. A light, fragrant tea, best enjoyed without too much milk.', 'images/darjeeling-tea.jpg', true, 8),
  ('fermented-tea', 'Fermented Tea', 1, 'drinks', 'Tea', 'Also called dark tea. The leaves are aged with the help of microbes, which gives a deep colour and an earthy, smooth taste.', 'images/fermented-tea.jpg', true, 9),
  ('chai', 'Chai', 1, 'drinks', 'Tea', 'Black tea simmered with milk, sugar and warming spices.', null, false, 10),
  ('rose-tea', 'Rose Tea', 2, 'drinks', 'Tea', 'A fragrant tea scented with rose petals.', null, false, 11),
  ('green-tea', 'Green Tea', 1, 'drinks', 'Tea', 'Lightly processed tea leaves with a fresh, grassy taste.', null, false, 12),
  ('black-tea', 'Black Tea', 1, 'drinks', 'Tea', 'A strong, full-bodied tea, served plain or with milk.', null, false, 13),
  ('masala-chai', 'Masala Chai', 2, 'drinks', 'Tea', 'Indian spiced tea brewed with milk, ginger and cardamom.', null, false, 14),
  ('broccoli-cheddar-soup', 'Broccoli Cheddar Soup', 3, 'appetizer', 'Soups', 'Chopped broccoli and shredded carrot simmered in a thick, velvety cheddar sauce. Warm and comforting.', 'images/broccoli-soup.jpg', true, 15),
  ('creamy-french-onion-soup', 'Creamy French Onion Soup', 5, 'appetizer', 'Soups', 'Slowly caramelised onions in a rich stock, topped with toasted bread and melted cheese.', 'images/onion-soup.jpg', true, 16),
  ('thai-tomato-soup', 'Thai Tomato Soup', 5, 'appetizer', 'Soups', 'Tomato soup with coconut milk, lemongrass and a gentle kick of chilli.', null, false, 17),
  ('rustic-italian-soup', 'Rustic Italian Soup', 4, 'appetizer', 'Soups', 'A hearty soup of vegetables, beans and Italian herbs.', null, false, 18),
  ('caribbean-potato-soup', 'Caribbean Potato Soup', 5, 'appetizer', 'Soups', 'A thick potato soup seasoned with Caribbean-style spices.', null, false, 19),
  ('vegan-corn-chowder', 'Vegan Corn Chowder', 4, 'appetizer', 'Soups', 'A creamy, dairy-free soup of sweetcorn and potato.', null, false, 20),
  ('saimin-hawaiis-noodle-soup', 'Saimin - Hawaii''s Noodle Soup', 3, 'appetizer', 'Soups', 'A Hawaiian favourite of soft wheat noodles in a light savoury broth.', null, false, 21),
  ('macaroni-salad', 'Macaroni Salad', 2, 'appetizer', 'Salads', 'A chilled salad of elbow macaroni, crunchy celery, onion and pickles in a creamy mayonnaise dressing.', 'images/macaroni-salad.jpg', true, 22),
  ('caesar-salad', 'Caesar Salad', 3, 'appetizer', 'Salads', 'Crisp romaine lettuce and croutons tossed in Caesar dressing and finished with shaved Parmesan.', 'images/caesar-salad.jpg', true, 23),
  ('zucchini-salad', 'Zucchini Salad', 2, 'appetizer', 'Salads', 'Thin slices of zucchini with herbs and a light lemon dressing.', null, false, 24),
  ('roasted-chickpea-salad', 'Roasted Chickpea Salad', 3, 'appetizer', 'Salads', 'Crunchy roasted chickpeas with fresh vegetables and greens.', null, false, 25),
  ('tomato-avocado-salad', 'Tomato & Avocado Salad', 3, 'appetizer', 'Salads', 'Ripe tomato and creamy avocado with a simple dressing.', null, false, 26),
  ('summer-corn-salad', 'Summer Corn Salad', 2, 'appetizer', 'Salads', 'Sweetcorn, tomato and herbs tossed with lime.', null, false, 27),
  ('waldorf-salad', 'Waldorf Salad', 3, 'appetizer', 'Salads', 'Apple, celery, grapes and walnuts in a creamy dressing.', null, false, 28),
  ('baked-beans-with-buttered-rice', 'Baked Beans with Buttered Rice', 8, 'main', 'Lunch', 'Slow-baked beans in a savoury Spanish-style sauce, served over buttered rice.', 'images/baked-beans.jpg', true, 29),
  ('american-chopsuey', 'American Chopsuey', 6, 'main', 'Lunch', 'A one-pot favourite: macaroni cooked with beef and vegetables in a sweet and tangy tomato sauce.', 'images/american-chopsuey.jpg', true, 30),
  ('corn-mushroom-baked-dish', 'Corn Mushroom Baked Dish', 8, 'main', 'Lunch', 'Sweetcorn and mushrooms baked in a creamy sauce with a golden cheese top.', null, false, 31),
  ('chilli-con-carne', 'Chilli Con Carne', 7, 'main', 'Lunch', 'Minced meat and kidney beans simmered in a spiced tomato sauce.', null, false, 32),
  ('mixed-vegetable-pie', 'Mixed Vegetable Pie', 7, 'main', 'Lunch', 'Seasonal vegetables in a creamy sauce under a baked crust.', null, false, 33),
  ('stuffed-spinach-with-huancaina-sauce', 'Stuffed Spinach with Huancaina Sauce', 7, 'main', 'Lunch', 'Spinach with a savoury filling, served with a creamy Peruvian chilli-cheese sauce.', null, false, 34),
  ('ragi-pancake-with-beet-cheese-sauce', 'Ragi Pancake with Beet Cheese Sauce', 7, 'main', 'Lunch', 'Soft finger-millet pancakes with a bright beetroot and cheese sauce.', null, false, 35),
  ('creamy-low-sodium-mac-and-cheese', 'Creamy Low-Sodium Mac and Cheese', 7, 'main', 'Dinner', 'Extra creamy macaroni with herbed soft cheese and sharp cheddar, made with less salt.', 'images/mac-and-cheese.jpg', true, 36),
  ('creamy-sun-dried-tomato-pasta', 'Creamy Sun-Dried Tomato Pasta', 8, 'main', 'Dinner', 'Pasta in a creamy sauce of sun-dried tomatoes, garlic, basil and a little chilli, with mozzarella.', 'images/tomato-pasta.jpg', true, 37),
  ('easy-milk-and-cheese-casserole', 'Easy Milk and Cheese Casserole', 8, 'main', 'Dinner', 'A comforting oven bake of milk and melted cheese.', null, false, 38),
  ('stuffed-acorn-squash', 'Stuffed Acorn Squash', 7, 'main', 'Dinner', 'Roasted acorn squash filled with a savoury stuffing.', null, false, 39),
  ('green-rice-casserole', 'Green Rice Casserole', 7, 'main', 'Dinner', 'Rice baked with green herbs, vegetables and cheese.', null, false, 40),
  ('creamed-spinach', 'Creamed Spinach', 7, 'main', 'Dinner', 'Tender spinach cooked in a smooth, lightly seasoned cream sauce.', null, false, 41),
  ('vegan-gochujang-cauliflower-tacos', 'Vegan Gochujang Cauliflower Tacos', 9, 'main', 'Dinner', 'Cauliflower in a spicy Korean chilli glaze, served in soft tacos.', null, false, 42),
  ('desert-honey-creme-brulee', 'Desert Honey Crème Brûlée', 7, 'dessert', 'Cakes', 'A silky vanilla custard under a thin, crisp layer of caramelised sugar.', 'images/creme-brulee.jpg', true, 43),
  ('opera-cake', 'Opera Cake', 7, 'dessert', 'Cakes', 'A classic French cake of almond sponge soaked in coffee syrup, layered with coffee buttercream and chocolate ganache, then glazed with chocolate.', 'images/opera-cake.jpg', true, 44),
  ('raspberry-cheesecake', 'Raspberry Cheesecake', 8, 'dessert', 'Cakes', 'Creamy cheesecake on a biscuit base with raspberries.', null, false, 45),
  ('chocolate-mousse-cake', 'Chocolate Mousse Cake', 7, 'dessert', 'Cakes', 'Light chocolate mousse layered on a soft chocolate sponge.', null, false, 46),
  ('almond-chewy-brownie', 'Almond Chewy Brownie', 7, 'dessert', 'Cakes', 'A dense, chewy chocolate brownie with almonds.', null, false, 47),
  ('plum-cake', 'Plum Cake', 8, 'dessert', 'Cakes', 'A moist, spiced fruit cake.', null, false, 48),
  ('tarta-de-santiago', 'Tarta de Santiago', 8, 'dessert', 'Cakes', 'A traditional Spanish almond cake dusted with icing sugar.', null, false, 49),
  ('belgian-hazelnut-chocolate-scoop', 'Belgian Hazelnut Chocolate Scoop', 6, 'dessert', 'Ice Cream', 'Rich Belgian chocolate ice cream with roasted hazelnut.', 'images/hazelnut-scoop.jpg', true, 50),
  ('blackcurrant-gelato', 'Blackcurrant Gelato', 8, 'dessert', 'Ice Cream', 'Creamy gelato with the sharp, fruity tang of blackcurrants. Made for hot days.', 'images/blackcurrant-gelato.jpg', true, 51),
  ('roasted-almond-gelato', 'Roasted Almond Gelato', 7, 'dessert', 'Ice Cream', 'Smooth gelato with the deep flavour of roasted almonds.', null, false, 52),
  ('bueno-scoop', 'Bueno Scoop', 7, 'dessert', 'Ice Cream', 'Hazelnut and milk chocolate ice cream with crisp wafer pieces.', null, false, 53),
  ('melon-mediterraneo', 'Melon Mediterraneo', 8, 'dessert', 'Ice Cream', 'A refreshing scoop made with sweet ripe melon.', null, false, 54),
  ('yoghourt-desnatado', 'Yoghourt Desnatado', 6, 'dessert', 'Ice Cream', 'A light, tangy scoop made with skimmed yoghurt.', null, false, 55),
  ('almendras-al-caramelo', 'Almendras al Caramelo', 7, 'dessert', 'Ice Cream', 'Ice cream with caramelised almonds.', null, false, 56);

alter table public.menu_items enable row level security;
revoke all on public.menu_items from anon, authenticated;
grant select on public.menu_items to anon;
grant select, insert, update, delete on public.menu_items to authenticated;

create policy "visitors see available dishes" on public.menu_items
  for select to anon using (available);
create policy "admins manage the menu" on public.menu_items
  for all to authenticated using (public.is_admin()) with check (public.is_admin());

-- ===================== Tables and availability =====================
create table public.restaurant_tables (
  id    int primary key,        -- table number
  seats int not null check (seats > 0)
);
insert into public.restaurant_tables values
  (1,2),(2,2),(3,2),(4,2),(5,4),(6,4),(7,4),(8,4),(9,6),(10,6),(11,8),(12,10);

alter table public.restaurant_tables enable row level security;
revoke all on public.restaurant_tables from anon, authenticated;
grant select on public.restaurant_tables to authenticated;
create policy "admins see tables" on public.restaurant_tables
  for select to authenticated using (public.is_admin());

alter table public.table_bookings add column table_id int references public.restaurant_tables (id);

-- Gives each booking the smallest free table. A sitting lasts 90 minutes.
create function public.assign_table() returns trigger
language plpgsql security definer set search_path = '' as $$
declare
  party int := case when new.guests = '7+' then 8 else new.guests::int end;
  last_seating time := case when extract(isodow from new.booking_at) >= 6 then time '22:30' else time '21:30' end;
begin
  if tg_op = 'INSERT' and (new.booking_at::time < time '06:00' or new.booking_at::time > last_seating) then
    raise exception 'CLOSED';
  end if;
  if tg_op = 'UPDATE' and not (old.status = 'cancelled' and new.status <> 'cancelled') then
    return new;
  end if;

  perform pg_advisory_xact_lock(7001);   -- one booking at a time, so two cannot take the same table
  select t.id into new.table_id
  from public.restaurant_tables t
  where t.seats >= party
    and not exists (
      select 1 from public.table_bookings b
      where b.table_id = t.id and b.status <> 'cancelled' and b.id is distinct from new.id
        and b.booking_at > new.booking_at - interval '90 minutes'
        and b.booking_at < new.booking_at + interval '90 minutes')
  order by t.seats, t.id
  limit 1;

  if new.table_id is null then
    raise exception 'NO_TABLE';
  end if;
  return new;
end $$;

create trigger assign_table before insert or update of status on public.table_bookings
  for each row execute function public.assign_table();

-- ===================== Orders and billing =====================
create table public.orders (
  id         bigint generated always as identity primary key,
  table_id   int not null references public.restaurant_tables (id),
  status     text not null default 'open' check (status in ('open','paid','cancelled')),
  subtotal   numeric(9,2) not null default 0,
  tax        numeric(9,2) not null default 0,
  total      numeric(9,2) not null default 0,
  created_at timestamptz not null default now(),
  paid_at    timestamptz
);
create table public.order_items (
  id       bigint generated always as identity primary key,
  order_id bigint not null references public.orders (id) on delete cascade,
  item_id  text references public.menu_items (id) on delete set null,
  name     text not null,            -- copied, so old bills never change
  price    numeric(7,2) not null,
  qty      int not null check (qty between 1 and 50)
);

alter table public.orders enable row level security;
alter table public.order_items enable row level security;
revoke all on public.orders, public.order_items from anon, authenticated;
grant select, update (status) on public.orders to authenticated;
grant select on public.order_items to authenticated;

create policy "admins read orders" on public.orders
  for select to authenticated using (public.is_admin());
create policy "admins close orders" on public.orders
  for update to authenticated using (public.is_admin() and status = 'open') with check (public.is_admin());
create policy "admins read order items" on public.order_items
  for select to authenticated using (public.is_admin());

create function public.stamp_paid() returns trigger language plpgsql set search_path = '' as $$
begin
  if new.status = 'paid' then new.paid_at := now(); end if;
  return new;
end $$;
create trigger stamp_paid before update of status on public.orders
  for each row execute function public.stamp_paid();

-- Creates an order. Prices and tax are worked out here, never taken from the browser.
create function public.create_order(p_table int, p_items jsonb) returns bigint
language plpgsql security definer set search_path = '' as $$
declare
  new_id bigint;
  added  int;
  amount numeric(9,2);
begin
  if not public.is_admin() then raise exception 'Not allowed'; end if;
  if coalesce(jsonb_array_length(p_items), 0) = 0 then raise exception 'The order is empty'; end if;

  insert into public.orders (table_id) values (p_table) returning id into new_id;

  insert into public.order_items (order_id, item_id, name, price, qty)
  select new_id, m.id, m.name, m.price, (i->>'qty')::int
  from jsonb_array_elements(p_items) i
  join public.menu_items m on m.id = i->>'id' and m.available;

  get diagnostics added = row_count;
  if added <> jsonb_array_length(p_items) then raise exception 'A dish is no longer available'; end if;

  select sum(price * qty) into amount from public.order_items where order_id = new_id;
  update public.orders
  set subtotal = amount, tax = round(amount * 0.08875, 2), total = amount + round(amount * 0.08875, 2)
  where id = new_id;
  return new_id;
end $$;
revoke all on function public.create_order(int, jsonb) from public, anon;
grant execute on function public.create_order(int, jsonb) to authenticated;

-- Give tables to bookings made before this upgrade (first come, first served).
do $$
declare r record;
begin
  for r in select id from public.table_bookings where status <> 'cancelled' order by created_at loop
    update public.table_bookings b set table_id = (
      select t.id from public.restaurant_tables t
      where t.seats >= case when b.guests = '7+' then 8 else b.guests::int end
        and not exists (select 1 from public.table_bookings o where o.table_id = t.id and o.status <> 'cancelled'
          and o.booking_at > b.booking_at - interval '90 minutes' and o.booking_at < b.booking_at + interval '90 minutes')
      order by t.seats, t.id limit 1)
    where b.id = r.id;
  end loop;
end $$;

commit;
