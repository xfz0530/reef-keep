-- Enable UUID extension (usually enabled by default, but good to be explicit)
create extension if not exists "uuid-ossp";

-- 1. Create profiles table
create table public.profiles (
  id uuid references auth.users on delete cascade not null primary key,
  email text,
  is_pro boolean default false,
  subscription_id text,
  updated_at timestamp with time zone,
  
  constraint username_length check (char_length(email) >= 3)
);

-- Enable RLS for profiles
alter table public.profiles enable row level security;

-- Policies for profiles
create policy "Public profiles are viewable by everyone."
  on profiles for select
  using ( true );

create policy "Users can insert their own profile."
  on profiles for insert
  with check ( auth.uid() = id );

create policy "Users can update own profile."
  on profiles for update
  using ( auth.uid() = id );

-- 2. Create tanks table
create table public.tanks (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users on delete cascade not null default auth.uid(),
  name text not null,
  tank_type text not null, -- 'Saltwater', 'Freshwater', etc.
  created_at timestamp with time zone default now() not null,
  updated_at timestamp with time zone default now() not null
);

-- Enable RLS for tanks
alter table public.tanks enable row level security;

-- Policies for tanks
create policy "Users can view their own tanks."
  on tanks for select
  using ( auth.uid() = user_id );

create policy "Users can insert their own tanks."
  on tanks for insert
  with check ( auth.uid() = user_id );

create policy "Users can update their own tanks."
  on tanks for update
  using ( auth.uid() = user_id );

create policy "Users can delete their own tanks."
  on tanks for delete
  using ( auth.uid() = user_id );

-- 3. Create equipment table
create table public.equipment (
  id uuid default gen_random_uuid() primary key,
  tank_id uuid references public.tanks(id) on delete cascade not null,
  name text not null,
  brand text,
  install_date date,
  cycle_days int,
  last_maintenance_date date,
  is_active boolean default true,
  created_at timestamp with time zone default now() not null,
  updated_at timestamp with time zone default now() not null
);

-- Enable RLS for equipment
alter table public.equipment enable row level security;

-- Policies for equipment
-- We check if the associated tank belongs to the user
create policy "Users can view equipment for their tanks."
  on equipment for select
  using ( exists ( select 1 from tanks where id = equipment.tank_id and user_id = auth.uid() ) );

create policy "Users can insert equipment for their tanks."
  on equipment for insert
  with check ( exists ( select 1 from tanks where id = equipment.tank_id and user_id = auth.uid() ) );

create policy "Users can update equipment for their tanks."
  on equipment for update
  using ( exists ( select 1 from tanks where id = equipment.tank_id and user_id = auth.uid() ) );

create policy "Users can delete equipment for their tanks."
  on equipment for delete
  using ( exists ( select 1 from tanks where id = equipment.tank_id and user_id = auth.uid() ) );

-- Optional: Auto-create profile on signup
-- This trigger automatically creates an entry in public.profiles when a new user signs up via Supabase Auth.
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, email)
  values (new.id, new.email);
  return new;
end;
$$ language plpgsql security definer;

create or replace trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();
