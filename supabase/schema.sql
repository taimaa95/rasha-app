-- Run this in Supabase → SQL Editor

-- Table: anonymous pings
create table pings (
  id uuid default gen_random_uuid() primary key,
  created_at timestamptz default now()
);

-- Table: named notes
create table notes (
  id uuid default gen_random_uuid() primary key,
  from_name text not null,
  message text not null,
  created_at timestamptz default now()
);

-- Table: push subscriptions (one row per browser/device mom uses)
create table push_subscriptions (
  id uuid default gen_random_uuid() primary key,
  endpoint text unique not null,
  subscription text not null,
  created_at timestamptz default now()
);

-- Enable realtime on pings and notes
alter publication supabase_realtime add table pings;
alter publication supabase_realtime add table notes;

-- Allow anyone to insert pings and notes (public app)
alter table pings enable row level security;
alter table notes enable row level security;
alter table push_subscriptions enable row level security;

create policy "anyone can ping" on pings for insert with check (true);
create policy "anyone can read pings count" on pings for select using (true);
create policy "anyone can leave a note" on notes for insert with check (true);
create policy "anyone can read notes" on notes for select using (true);
create policy "anyone can subscribe" on push_subscriptions for insert with check (true);
create policy "anyone can upsert subscription" on push_subscriptions for update using (true);
