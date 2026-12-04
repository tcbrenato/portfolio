-- =====================================================================
-- WillYou – 0004 : limitation du nombre de requêtes
-- Compteur par clé (ex. "create:<hash IP>") et par fenêtre fixe.
-- Aucune adresse IP n'est stockée en clair : la clé contient un hachage salé.
-- =====================================================================

create table public.rate_limits (
  key           text not null check (char_length(key) <= 200),
  window_start  timestamptz not null,
  count         integer not null default 0,
  primary key (key, window_start)
);

create index rate_limits_window_start_idx on public.rate_limits (window_start);

alter table public.rate_limits enable row level security;
alter table public.rate_limits force row level security;
revoke all on table public.rate_limits from anon, authenticated;
grant select, insert, update, delete on table public.rate_limits to service_role;

-- Enregistre une requête et renvoie true si elle est autorisée.
create or replace function public.rate_limit_hit(
  p_key            text,
  p_limit          integer,
  p_window_seconds integer
)
returns boolean
language plpgsql
set search_path = ''
as $$
declare
  v_window timestamptz;
  v_count  integer;
begin
  if p_limit < 1 or p_window_seconds < 1 then
    raise exception 'Paramètres de limitation invalides';
  end if;

  v_window := to_timestamp(
    floor(extract(epoch from now()) / p_window_seconds) * p_window_seconds
  );

  insert into public.rate_limits as rl (key, window_start, count)
  values (p_key, v_window, 1)
  on conflict (key, window_start)
    do update set count = rl.count + 1
  returning rl.count into v_count;

  return v_count <= p_limit;
end;
$$;

revoke execute on function public.rate_limit_hit(text, integer, integer) from public, anon, authenticated;
grant  execute on function public.rate_limit_hit(text, integer, integer) to service_role;

-- Nettoyage des anciennes fenêtres (appelé par la purge quotidienne, phase 6).
create or replace function public.rate_limits_cleanup()
returns void
language sql
set search_path = ''
as $$
  delete from public.rate_limits where window_start < now() - interval '1 day';
$$;

revoke execute on function public.rate_limits_cleanup() from public, anon, authenticated;
grant  execute on function public.rate_limits_cleanup() to service_role;
