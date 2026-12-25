-- Run once in Supabase: SQL Editor > New query > paste > Run.

create table public.admission_leads (
  id uuid primary key default gen_random_uuid(),
  student_name text not null check (char_length(student_name) between 2 and 80),
  submitted_by text not null check (submitted_by in ('parent_or_guardian', 'student_18_plus')),
  phone text not null check (phone ~ '^[6-9][0-9]{9}$'),
  email text,
  grade text not null,
  subject text not null,
  message text check (char_length(message) <= 1000),
  status text not null default 'new' check (status in ('new', 'contacted', 'closed')),
  -- 'failed' means n8n did not receive this lead: follow it up by hand.
  automation_status text not null default 'pending'
    check (automation_status in ('pending', 'sent', 'failed')),
  consent_at timestamptz not null,
  ip_hash text not null,
  created_at timestamptz not null default now()
);

create index admission_leads_rate_limit on public.admission_leads (ip_hash, created_at desc);

-- RLS on with no policies: the public keys can read and write nothing.
alter table public.admission_leads enable row level security;
revoke all on public.admission_leads from anon, authenticated;
-- The website's secret key acts as service_role.
grant select, insert, update on public.admission_leads to service_role;

-- Leads n8n missed:
--   select * from public.admission_leads where automation_status <> 'sent' order by created_at desc;
