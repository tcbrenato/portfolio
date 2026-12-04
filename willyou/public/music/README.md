# Bibliothèque musicale

Ce dossier accueille **uniquement des titres libres de droits** fournis par le
propriétaire du projet. Aucun fichier n'est inclus pour l'instant.

## Ajouter un titre

1. Dépose le fichier ici, en MP3 (128–192 kbit/s conseillé, 3 Mo max pour un
   chargement rapide sur mobile), avec un nom simple : `mon-titre.mp3`.
2. Ajoute une entrée dans `src/lib/music-library.ts` :

```ts
{
  id: "mon-titre",
  title: "Mon titre",
  artist: "Nom de l'artiste",
  license: "CC BY 4.0",            // licence exacte
  attribution: "« Mon titre » par X, CC BY 4.0",  // si la licence l'exige
  file: "/music/mon-titre.mp3",
  durationSeconds: 154,
  mood: "romantique",              // ou "joyeuse" (musique jouée après un OUI)
}
```

3. Conserve une preuve de la licence (capture ou lien) hors du dépôt.

Il faut au moins **un titre « joyeuse »** pour l'écran « VOUS ÊTES FIANCÉS ! ».
Sans titre, l'expérience fonctionne en silence.
