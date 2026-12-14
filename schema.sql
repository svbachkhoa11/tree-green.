-- TREE GREEN: schema khởi tạo cho Supabase (PostgreSQL)
-- Chạy trong Supabase SQL Editor sau khi tạo project.
-- Không lưu số điện thoại/địa chỉ riêng của học sinh trong hồ sơ công khai.

create type public.member_role as enum ('student', 'vendor', 'admin');
create type public.listing_category as enum ('shop', 'food', 'exchange', 'service');
create type public.listing_status as enum ('pending', 'approved', 'hidden');

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text not null,
  role public.member_role not null default 'student',
  created_at timestamptz not null default now()
);

create table public.stores (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references public.profiles(id) on delete cascade,
  name text not null,
  description text,
  public_area text,
  is_verified boolean not null default false,
  created_at timestamptz not null default now()
);

create table public.listings (
  id uuid primary key default gen_random_uuid(),
  store_id uuid references public.stores(id) on delete set null,
  owner_id uuid not null references public.profiles(id) on delete cascade,
  name text not null,
  category public.listing_category not null,
  tag text,
  description text,
  price_vnd bigint not null default 0 check (price_vnd >= 0),
  public_area text,
  status public.listing_status not null default 'pending',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.reviews (
  id uuid primary key default gen_random_uuid(),
  listing_id uuid not null references public.listings(id) on delete cascade,
  author_id uuid not null references public.profiles(id) on delete cascade,
  rating int not null check (rating between 1 and 5),
  content text,
  created_at timestamptz not null default now(),
  unique (listing_id, author_id)
);

create table public.favorites (
  profile_id uuid not null references public.profiles(id) on delete cascade,
  listing_id uuid not null references public.listings(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (profile_id, listing_id)
);

alter table public.profiles enable row level security;
alter table public.stores enable row level security;
alter table public.listings enable row level security;
alter table public.reviews enable row level security;
alter table public.favorites enable row level security;

-- Hồ sơ: thành viên xem hồ sơ công khai; chỉ chủ tài khoản sửa hồ sơ của mình.
create policy "profiles readable by authenticated" on public.profiles
for select to authenticated using (true);
create policy "profile owner inserts" on public.profiles
for insert to authenticated with check (auth.uid() = id);
create policy "profile owner updates" on public.profiles
for update to authenticated using (auth.uid() = id) with check (auth.uid() = id);

-- Cửa hàng: người dùng xem cửa hàng; chủ cửa hàng tạo/sửa cửa hàng của mình.
create policy "stores readable" on public.stores
for select to anon, authenticated using (true);
create policy "store owner inserts" on public.stores
for insert to authenticated with check (auth.uid() = owner_id);
create policy "store owner updates" on public.stores
for update to authenticated using (auth.uid() = owner_id) with check (auth.uid() = owner_id);

-- Tin đăng: công khai chỉ đọc nội dung đã duyệt; chủ sở hữu quản lý tin của mình.
create policy "approved listings readable" on public.listings
for select to anon, authenticated using (status = 'approved' or auth.uid() = owner_id);
create policy "listing owner inserts pending" on public.listings
for insert to authenticated with check (auth.uid() = owner_id and status = 'pending');
create policy "listing owner updates own" on public.listings
for update to authenticated using (auth.uid() = owner_id) with check (auth.uid() = owner_id and status <> 'approved');

-- Đánh giá: người dùng đã đăng nhập đọc và tạo đánh giá; chỉ chủ đánh giá sửa/xóa.
create policy "reviews readable" on public.reviews
for select to anon, authenticated using (true);
create policy "review author inserts" on public.reviews
for insert to authenticated with check (auth.uid() = author_id);
create policy "review author updates" on public.reviews
for update to authenticated using (auth.uid() = author_id) with check (auth.uid() = author_id);
create policy "review author deletes" on public.reviews
for delete to authenticated using (auth.uid() = author_id);

create policy "favorites private to owner" on public.favorites
for all to authenticated using (auth.uid() = profile_id) with check (auth.uid() = profile_id);

-- Lưu ý quan trọng:
-- Không cấp quyền tự nâng role thành admin từ giao diện người dùng.
-- Việc duyệt listing cần được thực hiện qua backend/Edge Function có kiểm tra quyền admin,
-- hoặc quy trình quản trị được bảo vệ. Không dùng service_role key ở frontend.
