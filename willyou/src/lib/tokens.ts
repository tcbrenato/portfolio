import "server-only";
import { createHash, randomInt } from "node:crypto";

const ALPHABET = "abcdefghijklmnopqrstuvwxyz0123456789";

/**
 * Jeton aléatoire uniforme (minuscules + chiffres), généré côté serveur.
 * 22 caractères ≈ 113 bits d'entropie ; 32 caractères ≈ 165 bits.
 */
export function randomToken(length: number): string {
  if (length < 16) throw new Error("Un jeton doit faire au moins 16 caractères");
  let out = "";
  for (let i = 0; i < length; i++) out += ALPHABET[randomInt(ALPHABET.length)];
  return out;
}

/** Prénom → segment d'URL sûr : « Zoé-Ange » → « zoe-ange ». */
export function slugifyName(name: string): string {
  const s = name
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 20)
    .replace(/-+$/g, "");
  return s || "surprise";
}

/** Slug public : /p/[prenom]-[jeton de 22 caractères]. */
export function createSlug(recipientName: string): string {
  return `${slugifyName(recipientName)}-${randomToken(22)}`;
}

/** Jeton de gestion (lien de suivi), différent du slug. */
export function createManageToken(): string {
  return randomToken(32);
}

/** Seul ce hachage est stocké en base. */
export function hashToken(token: string): string {
  return createHash("sha256").update(token, "utf8").digest("hex");
}

export const SLUG_PATTERN = /^[a-z0-9-]{20,80}$/;
export const MANAGE_TOKEN_PATTERN = /^[a-z0-9]{32}$/;
