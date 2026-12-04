-- =====================================================================
-- WillYou – 0001 : schéma principal
-- =====================================================================

create extension if not exists pgcrypto with schema extensions;

-- ---------------------------------------------------------------------
-- Demandes
-- ---------------------------------------------------------------------
create table public.proposals (
  id                 uuid primary key default extensions.gen_random_uuid(),
  -- Lien à envoyer : /p/[prenom]-[jeton] (minuscules, chiffres, tirets)
  slug               text not null unique
                     check (slug ~ '^[a-z0-9-]{20,80}$'),
  -- SHA-256 (hexadécimal) du jeton de gestion ; le jeton n'est jamais stocké
  manage_token_hash  text not null unique
                     check (manage_token_hash ~ '^[a-f0-9]{64}$'),
  sender_name        text not null check (char_length(btrim(sender_name)) between 1 and 40),
  recipient_name     text not null check (char_length(btrim(recipient_name)) between 1 and 40),
  recipient_gender   text not null check (recipient_gender in ('elle', 'lui')),
  message            text not null check (char_length(message) between 1 and 1000),
  question           text not null check (char_length(btrim(question)) between 1 and 120),
  ring_type          text not null
                     check (ring_type in ('or', 'diamant', 'argent', 'coeur', 'classique', 'royal', 'photo')),
  ring_photo_path    text,
  theme              text not null
                     check (theme in ('romantique', 'royal', 'plage', 'nuit')),
  music_source       text not null default 'none'
                     check (music_source in ('none', 'library', 'upload')),
  -- Bibliothèque : identifiant du titre ; MP3 personnel : chemin dans le stockage
  music_path         text,
  photo_paths        text[] not null
                     check (cardinality(photo_paths) between 1 and 5),
  status             text not null default 'created'
                     check (status in ('created', 'opened', 'yes', 'no')),
  view_count         integer not null default 0 check (view_count >= 0),
  last_seen_at       timestamptz,
  created_at         timestamptz not null default now(),
  expires_at         timestamptz not null default (now() + interval '90 days'),

  constraint ring_photo_consistent
    check ((ring_type = 'photo') = (ring_photo_path is not null)),
  constraint music_consistent
    check ((music_source = 'none') = (music_path is null)),
  constraint expires_after_creation
    check (expires_at > created_at)
);

comment on table public.proposals is
  'Demandes en mariage. Accès uniquement par le serveur (service_role).';

create index proposals_expires_at_idx on public.proposals (expires_at);

-- ---------------------------------------------------------------------
-- Réponses (une seule par demande)
-- ---------------------------------------------------------------------
create table public.responses (
  id            uuid primary key default extensions.gen_random_uuid(),
  proposal_id   uuid not null unique
                references public.proposals (id) on delete cascade,
  answer        text not null check (answer in ('yes', 'no')),
  message_text  text check (message_text is null or char_length(message_text) <= 1000),
  audio_path    text,
  video_path    text,
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now()
);

comment on table public.responses is
  'Réponse OUI/NON (unique par demande) et message facultatif.';

-- Mise à jour automatique de updated_at
create or replace function public.set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at := now();
  return new;
end;
$$;

create trigger responses_set_updated_at
  before update on public.responses
  for each row execute function public.set_updated_at();

-- La réponse OUI/NON est définitive : seul le message facultatif peut changer.
create or replace function public.responses_answer_immutable()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  if new.answer is distinct from old.answer
     or new.proposal_id is distinct from old.proposal_id then
    raise exception 'La réponse OUI/NON ne peut pas être modifiée';
  end if;
  return new;
end;
$$;

create trigger responses_answer_immutable
  before update on public.responses
  for each row execute function public.responses_answer_immutable();

-- ---------------------------------------------------------------------
-- Signalements (« Signaler cette demande »)
-- ---------------------------------------------------------------------
create table public.reports (
  id           uuid primary key default extensions.gen_random_uuid(),
  proposal_id  uuid not null references public.proposals (id) on delete cascade,
  reason       text not null
               check (reason in ('harcelement', 'contenu_choquant', 'arnaque', 'autre')),
  details      text check (details is null or char_length(details) <= 500),
  created_at   timestamptz not null default now()
);

create index reports_proposal_id_idx on public.reports (proposal_id);
