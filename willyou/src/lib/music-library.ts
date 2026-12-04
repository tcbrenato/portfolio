/**
 * Bibliothèque musicale : UNIQUEMENT des titres libres de droits fournis
 * par le propriétaire du projet, déposés dans public/music/.
 *
 * Aucun titre n'est encore fourni : la liste est volontairement vide.
 * Pour ajouter un titre, dépose le fichier MP3 dans public/music/ puis
 * ajoute une entrée ici (voir public/music/README.md).
 */
export type MusicTrack = {
  /** Identifiant stable, enregistré en base (music_path). */
  id: string;
  title: string;
  artist: string;
  /** Licence exacte (ex. « CC BY 4.0 », « Pixabay Content License »). */
  license: string;
  /** Mention à afficher si la licence l'exige. */
  attribution?: string;
  /** Chemin public, ex. "/music/mon-titre.mp3". */
  file: `/music/${string}.mp3`;
  durationSeconds: number;
  /** Ambiance : "romantique" pour la demande, "joyeuse" pour le OUI. */
  mood: "romantique" | "joyeuse";
};

export const MUSIC_LIBRARY: readonly MusicTrack[] = [];

export function findTrack(id: string): MusicTrack | undefined {
  return MUSIC_LIBRARY.find((t) => t.id === id);
}
