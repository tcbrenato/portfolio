# WillYou

Application web de demande en mariage interactive. Le demandeur crée une demande
et l'envoie par un lien privé ; le destinataire vit une expérience immersive,
puis répond. Gratuit, sans compte, sans publicité. Interface en français,
pensée mobile d'abord (360 px).

**Stack :** Next.js 16 (App Router, Cache Components) · TypeScript · Tailwind CSS 4
· Framer Motion · Zod · Supabase (Postgres + stockage privé) · Vercel.

> État : **phase 1 (socle)** terminée — design system, accueil, confidentialité,
> migrations SQL, stockage privé, couche serveur sécurisée.

---

## 1. Prérequis

- Node.js 20.9 ou plus récent (22 recommandé) et npm
- Un compte [Supabase](https://supabase.com) (offre gratuite)
- Un compte [Vercel](https://vercel.com) (offre Hobby) pour la mise en ligne

## 2. Installation locale

```bash
git clone <url-du-depot> willyou
cd willyou
npm install
cp .env.example .env.local
```

Renseigne ensuite `.env.local` (voir § 4).

```bash
npm run dev      # http://localhost:3000
npm run lint
npm run build
```

## 3. Créer la base Supabase

1. Sur supabase.com : **New project** (région conseillée : Europe, ex. `eu-west-1` ou `eu-west-3`).
2. Applique les migrations **dans l'ordre**, au choix :
   - **SQL Editor** du tableau de bord : colle et exécute successivement
     `supabase/migrations/0001_schema.sql`, `0002_rls.sql`, `0003_storage.sql`, `0004_rate_limit.sql` ;
   - ou **Supabase CLI** :
     ```bash
     npx supabase login
     npx supabase link --project-ref <ref-du-projet>
     npx supabase db push
     ```
3. Vérifie dans **Storage** que les buckets `proposal-media` et `response-media`
   existent et sont **privés** (pas de cadenas ouvert).
4. Vérifie dans **Authentication > Policies** que les tables ont la RLS activée
   et **aucune politique** : c'est voulu.

### Modèle de sécurité

- RLS activée sur toutes les tables, **sans aucune politique** ; droits retirés
  aux rôles `anon` et `authenticated`.
- Tous les accès passent par le serveur Next.js avec la clé serveur
  (`service_role` / « secret key »). Le module `src/lib/supabase/server.ts` est
  marqué `server-only` : l'importer depuis le navigateur fait échouer le build.
- Le jeton de gestion (lien de suivi) n'est stocké que haché (SHA-256).
- Fichiers dans des buckets privés, servis par URL signées de courte durée,
  envoyés directement par URL d'envoi signée.
- Limitation des requêtes dans Postgres (`rate_limit_hit`), IP hachées et salées.
- En-têtes : `Referrer-Policy: no-referrer`, `X-Frame-Options: DENY`,
  `X-Robots-Tag: noindex` sur `/p/*`, `/suivi/*`, `/creer`, `/api/*`.
- Aperçu de lien (WhatsApp…) neutre : « Une surprise t'attend ».

## 4. Variables d'environnement

| Variable | Où la trouver | Exposée au navigateur |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | URL du site (sans `/` final) | oui (non sensible) |
| `SUPABASE_URL` | Supabase > Project Settings > API | non |
| `SUPABASE_SERVICE_ROLE_KEY` | Supabase > API Keys > *secret key* (ou ancienne `service_role`) | **jamais** |
| `IP_HASH_SALT` | `openssl rand -hex 32` | non |
| `CRON_SECRET` | `openssl rand -hex 32` | non |

Les variables sont validées par Zod à la première utilisation (`src/lib/env.ts`).

## 5. Musique

Voir [`public/music/README.md`](public/music/README.md). La bibliothèque est vide
tant que des titres libres de droits n'ont pas été fournis.

## 6. Limites des offres gratuites (vérifiées en décembre 2026)

**Supabase Free**
- 500 Mo de base, **1 Go de stockage**, 5 Go de bande passante sortante / mois,
  50 Mo max par fichier, 2 projets actifs par compte.
- **Mise en pause après 7 jours d'inactivité.** La tâche quotidienne de purge
  (phase 6) sollicite la base chaque jour pour l'éviter.
- Le stockage est le facteur limitant : une demande « maximale » (5 photos,
  MP3, photo de bague, vidéo de réponse) pèse jusqu'à ~70 Mo ; en pratique,
  avec la compression des photos, 3 à 10 Mo. Surveille **Storage > Usage**.

**Vercel Hobby**
- Usage **non commercial** uniquement.
- Tâches planifiées : au plus une fois par jour, précision ±59 min.
- Corps de requête des fonctions limité (~4,5 Mo) : c'est pourquoi les fichiers
  sont envoyés directement à Supabase par URL signée.

Vérifie toujours les limites à jour sur supabase.com/pricing et vercel.com/docs/limits.

## 7. Arborescence

```
supabase/migrations/     Migrations SQL (schéma, RLS, stockage, limitation)
public/music/            Titres libres de droits (à fournir)
src/app/                 Pages (App Router)
src/components/ui/       Design system : Button, Card, Input, Spinner, Container
src/components/home/     Sections de l'accueil
src/lib/env.ts           Variables d'environnement validées
src/lib/tokens.ts        Jetons aléatoires, slugs, hachage
src/lib/rate-limit.ts    Limitation des requêtes
src/lib/supabase/        Client serveur (service_role)
src/lib/themes.ts        4 thèmes
src/lib/music-library.ts Liste des titres (vide)
src/lib/grammar.ts       Accords « elle / lui »
src/lib/validation/      Schémas Zod du formulaire
```
