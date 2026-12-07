-- MEX tables are namespaced to coexist with other Apex applications.
create extension if not exists pgcrypto;

create table if not exists public.mex_conversations (
  id uuid primary key default gen_random_uuid(),
  external_user_id text,
  title text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.mex_messages (
  id uuid primary key default gen_random_uuid(),
  conversation_id uuid not null references public.mex_conversations(id) on delete cascade,
  role text not null check (role in ('user', 'assistant', 'system')),
  content text not null,
  created_at timestamptz not null default now()
);
create index if not exists mex_messages_conversation_created_idx
  on public.mex_messages (conversation_id, created_at);

create table if not exists public.mex_submissions (
  id uuid primary key default gen_random_uuid(),
  external_user_id text,
  payload jsonb not null,
  mode text not null default 'manual'
    check (mode in ('manual', 'after_seconds', 'after_minutes', 'custom_interval')),
  interval_us bigint,
  status text not null default 'pending_approval'
    check (status in ('pending_approval', 'scheduled', 'submitted', 'cancelled', 'failed')),
  authorized boolean not null default false,
  due_at timestamptz,
  approved_at timestamptz,
  submitted_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint mex_interval_positive check (interval_us is null or interval_us > 0)
);
create index if not exists mex_submissions_due_idx on public.mex_submissions(status, due_at);

create table if not exists public.mex_activity_logs (
  id uuid primary key default gen_random_uuid(),
  submission_id uuid references public.mex_submissions(id) on delete set null,
  event text not null,
  details jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

alter table public.mex_conversations enable row level security;
alter table public.mex_messages enable row level security;
alter table public.mex_submissions enable row level security;
alter table public.mex_activity_logs enable row level security;
-- No client policies: access is restricted to the authenticated server using its secret key.
