create extension if not exists "pgcrypto";

create table if not exists public.scan_history (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  owner_name text,
  survey_number text,
  village text,
  issues_count int not null default 0,
  summary text
);

create index if not exists idx_scan_history_created_at
  on public.scan_history (created_at desc);
