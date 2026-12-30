create table public.schuldig_games (
  code text primary key, state jsonb not null, prev jsonb not null default '[]'::jsonb, v integer not null default 0,
  created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create index schuldig_games_updated_at_idx on public.schuldig_games (updated_at);
create table public.schuldig_photos (
  code text not null references public.schuldig_games(code) on delete cascade, pid text not null, data text not null, primary key (code, pid)
);
alter table public.schuldig_games enable row level security;
alter table public.schuldig_photos enable row level security;
revoke all on public.schuldig_games, public.schuldig_photos from anon, authenticated;
grant select, insert, update, delete on public.schuldig_games, public.schuldig_photos to service_role;
comment on table public.schuldig_games is 'Nur die Edge Function "schuldig" greift zu. Bewusst keine Policies.';
select cron.schedule('schuldig-aufraeumen', '37 * * * *', $$delete from public.schuldig_games where updated_at < now() - interval '6 hours'$$);
