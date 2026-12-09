create table public.orders (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) default auth.uid(),
  customer_email text,
  item text not null,
  total_cents int not null,
  ship_to text,
  created_at timestamptz not null default now()
);
alter table public.orders enable row level security;
create policy "customers read their own orders" on public.orders
  for select to authenticated using (user_id = (select auth.uid()));
create policy "customers place their own orders" on public.orders
  for insert to authenticated with check (user_id = (select auth.uid()));
