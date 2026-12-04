-- =====================================================================
-- WillYou – 0003 : stockage privé
-- Buckets non publics, sans aucune politique sur storage.objects :
-- seul le serveur (service_role) crée des URL d'envoi et de lecture signées.
-- Les plafonds ci-dessous sont des garde-fous ; les limites fines par type
-- (images 5 Mo, MP3 8 Mo, audio 3 Mo, vidéo 25 Mo) sont vérifiées côté serveur.
-- =====================================================================

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values
  (
    'proposal-media',
    'proposal-media',
    false,
    8 * 1024 * 1024,              -- 8 Mo (MP3 personnel) ; images limitées à 5 Mo côté serveur
    array['image/jpeg', 'image/webp', 'image/png', 'audio/mpeg']
  ),
  (
    'response-media',
    'response-media',
    false,
    25 * 1024 * 1024,             -- 25 Mo (vidéo) ; audio limité à 3 Mo côté serveur
    array[
      'audio/webm', 'audio/ogg', 'audio/mp4', 'audio/mpeg', 'audio/aac',
      'video/webm', 'video/mp4', 'video/quicktime'
    ]
  )
on conflict (id) do update
  set public             = excluded.public,
      file_size_limit    = excluded.file_size_limit,
      allowed_mime_types = excluded.allowed_mime_types;

-- Volontairement : AUCUNE politique sur storage.objects.
