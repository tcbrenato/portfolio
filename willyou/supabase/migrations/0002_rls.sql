-- =====================================================================
-- WillYou – 0002 : sécurité (RLS sans aucune politique publique)
-- Tous les accès passent par le serveur Next.js avec la clé service_role,
-- qui contourne la RLS. Les rôles anon et authenticated n'ont accès à rien.
-- =====================================================================

alter table public.proposals enable row level security;
alter table public.responses enable row level security;
alter table public.reports   enable row level security;

alter table public.proposals force row level security;
alter table public.responses force row level security;
alter table public.reports   force row level security;

-- Défense en profondeur : aucun droit pour les rôles publics de l'API.
revoke all on table public.proposals from anon, authenticated;
revoke all on table public.responses from anon, authenticated;
revoke all on table public.reports   from anon, authenticated;

grant select, insert, update, delete on table public.proposals to service_role;
grant select, insert, update, delete on table public.responses to service_role;
grant select, insert, update, delete on table public.reports   to service_role;

revoke execute on function public.set_updated_at()              from public, anon, authenticated;
revoke execute on function public.responses_answer_immutable()  from public, anon, authenticated;

-- Volontairement : AUCUNE instruction "create policy".
