create extension if not exists "pgcrypto";
create table if not exists public.products (
 id uuid primary key default gen_random_uuid(),
 name text not null,
 category text not null check (category in ('Akun Free Fire','Produk digital lainnya')),
 price numeric(14,2) not null default 0 check (price >= 0),
 stock integer not null default 0 check (stock >= 0),
 description text,
 image_url text,
 is_active boolean not null default true,
 created_at timestamptz not null default now()
);
alter table public.products enable row level security;
create policy "Public can view active products" on public.products for select using (is_active = true);
create policy "Authenticated admins can view all products" on public.products for select to authenticated using (true);
create policy "Authenticated admins can insert products" on public.products for insert to authenticated with check (true);
create policy "Authenticated admins can update products" on public.products for update to authenticated using (true) with check (true);
create policy "Authenticated admins can delete products" on public.products for delete to authenticated using (true);
-- Create the first admin user in Supabase Dashboard > Authentication > Users.
-- IMPORTANT: For a real store, restrict admin access to approved user IDs/emails
-- rather than allowing every authenticated account. See README security checklist.
