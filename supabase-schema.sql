-- ============================================================
-- Invitraa — Supabase Schema
-- Run these in your Supabase SQL Editor (Dashboard → SQL Editor)
-- ============================================================

-- ── 1. profiles ──────────────────────────────────────────────
-- Auto-created on signup via auth trigger
create table if not exists public.profiles (
  id         uuid primary key references auth.users(id) on delete cascade,
  full_name  text,
  email      text,
  created_at timestamptz default now()
);

-- Trigger: create profile when user signs up
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, full_name, email)
  values (
    new.id,
    new.raw_user_meta_data->>'full_name',
    new.email
  );
  return new;
end;
$$ language plpgsql security definer;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- ── 2. invitations ────────────────────────────────────────────
create table if not exists public.invitations (
  id         uuid primary key default gen_random_uuid(),
  user_id    uuid not null references auth.users(id) on delete cascade,
  title      text not null default 'My Invitation',
  occasion   text not null default 'wedding',
  theme_id   text not null default 'ivory-garden',
  status     text not null default 'draft' check (status in ('draft', 'published')),
  slug       text unique,
  event_date date,
  blocks     jsonb not null default '[]',
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Add slug column if it doesn't exist yet (safe to run again)
alter table public.invitations
  add column if not exists slug text unique;

-- ── 3. rsvp_responses ────────────────────────────────────────
create table if not exists public.rsvp_responses (
  id             uuid primary key default gen_random_uuid(),
  invitation_id  uuid not null references public.invitations(id) on delete cascade,
  guest_name     text not null,
  attending      boolean not null,
  meal_choice    text,
  plus_one       boolean default false,
  message        text,
  created_at     timestamptz default now()
);

-- ── 4. Row Level Security ─────────────────────────────────────

-- profiles: users can only read/update their own profile
alter table public.profiles enable row level security;
create policy "Own profile" on public.profiles
  for all using (auth.uid() = id);

-- invitations: owners can do everything; public can read published ones
alter table public.invitations enable row level security;

create policy "Owner full access" on public.invitations
  for all using (auth.uid() = user_id);

create policy "Public read published" on public.invitations
  for select using (status = 'published');

-- rsvp_responses: anyone can insert; only invitation owner can read
alter table public.rsvp_responses enable row level security;

create policy "Anyone can submit RSVP" on public.rsvp_responses
  for insert with check (
    exists (
      select 1 from public.invitations
      where id = invitation_id and status = 'published'
    )
  );

create policy "Owner reads RSVPs" on public.rsvp_responses
  for select using (
    exists (
      select 1 from public.invitations
      where id = invitation_id and user_id = auth.uid()
    )
  );

-- ── 5. Indexes ────────────────────────────────────────────────
create index if not exists idx_invitations_user_id   on public.invitations(user_id);
create index if not exists idx_invitations_slug      on public.invitations(slug);
create index if not exists idx_rsvp_invitation_id    on public.rsvp_responses(invitation_id);
