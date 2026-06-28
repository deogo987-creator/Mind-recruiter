-- =========================================================
-- RecruiterMind AI — Supabase schema
-- Run this in: Supabase Dashboard → SQL Editor → New query
-- =========================================================

-- 1. JOB DESCRIPTIONS the user has analyzed
create table if not exists public.job_intelligence (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  title text,
  raw_text text not null,
  parsed jsonb,                -- structured output from Gemini (skills, seniority, etc.)
  created_at timestamptz not null default now()
);

-- 2. CANDIDATES — the persisted, per-user candidate pool
create table if not exists public.candidates (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  source_file_name text,
  source_file_type text,        -- 'pdf' | 'docx' | 'csv' | 'json' | 'txt' | 'xlsx'
  raw_extracted_text text,      -- the raw text pulled from the file, kept for re-analysis
  candidate jsonb not null,     -- full structured Candidate object (matches src/data/candidates.ts shape)
  scores jsonb,                 -- last computed CandidateScores, cached so we don't recompute every load
  analysis_status text not null default 'pending', -- 'pending' | 'analyzing' | 'done' | 'error'
  analysis_error text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 3. COPILOT conversations (so chat history persists across sessions/devices)
create table if not exists public.copilot_conversations (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null default 'New chat',
  created_at timestamptz not null default now()
);

create table if not exists public.copilot_messages (
  id uuid primary key default gen_random_uuid(),
  conversation_id uuid not null references public.copilot_conversations(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  role text not null check (role in ('user', 'assistant')),
  content text not null,
  created_at timestamptz not null default now()
);

-- =========================================================
-- Row Level Security — every table only ever shows YOUR rows
-- =========================================================
alter table public.job_intelligence enable row level security;
alter table public.candidates enable row level security;
alter table public.copilot_conversations enable row level security;
alter table public.copilot_messages enable row level security;

create policy "own rows only - job_intelligence select" on public.job_intelligence
  for select using (auth.uid() = user_id);
create policy "own rows only - job_intelligence insert" on public.job_intelligence
  for insert with check (auth.uid() = user_id);
create policy "own rows only - job_intelligence update" on public.job_intelligence
  for update using (auth.uid() = user_id);
create policy "own rows only - job_intelligence delete" on public.job_intelligence
  for delete using (auth.uid() = user_id);

create policy "own rows only - candidates select" on public.candidates
  for select using (auth.uid() = user_id);
create policy "own rows only - candidates insert" on public.candidates
  for insert with check (auth.uid() = user_id);
create policy "own rows only - candidates update" on public.candidates
  for update using (auth.uid() = user_id);
create policy "own rows only - candidates delete" on public.candidates
  for delete using (auth.uid() = user_id);

create policy "own rows only - conversations select" on public.copilot_conversations
  for select using (auth.uid() = user_id);
create policy "own rows only - conversations insert" on public.copilot_conversations
  for insert with check (auth.uid() = user_id);
create policy "own rows only - conversations delete" on public.copilot_conversations
  for delete using (auth.uid() = user_id);

create policy "own rows only - messages select" on public.copilot_messages
  for select using (auth.uid() = user_id);
create policy "own rows only - messages insert" on public.copilot_messages
  for insert with check (auth.uid() = user_id);

-- Helpful indexes
create index if not exists candidates_user_id_idx on public.candidates(user_id);
create index if not exists job_intelligence_user_id_idx on public.job_intelligence(user_id);
create index if not exists copilot_messages_conversation_id_idx on public.copilot_messages(conversation_id);

-- Keep updated_at fresh on candidates
create or replace function public.set_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists candidates_set_updated_at on public.candidates;
create trigger candidates_set_updated_at
  before update on public.candidates
  for each row execute function public.set_updated_at();
