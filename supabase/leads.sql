-- Run this in the SQL editor of CleverStock's OWN Supabase project
-- (not Che Bong's IMS database). One table for demo requests.

create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null check (char_length(name) between 1 and 200),
  shop text not null check (char_length(shop) between 1 and 200),
  contact text not null check (char_length(contact) between 1 and 200),
  pos text,
  locations int not null default 1 check (locations between 1 and 50),
  notes text,
  status text not null default 'new' check (status in ('new', 'contacted', 'demo_booked', 'won', 'lost'))
);

-- RLS on with NO policies = the public anon key can do nothing at all.
-- Only the server-side service-role key (which bypasses RLS) can insert.
-- Compare with the IMS today, where `using (true)` lets anyone in.
alter table public.leads enable row level security;
