import "server-only";
import { createHash } from "node:crypto";
import { headers } from "next/headers";
import { serverEnv } from "@/lib/env";
import { supabaseAdmin } from "@/lib/supabase/server";

export const RATE_LIMITS = {
  /** Création de demandes : 5 par heure et par adresse. */
  create: { limit: 5, windowSeconds: 60 * 60 },
  /** URL d'envoi de fichiers : 40 par heure et par adresse. */
  upload: { limit: 40, windowSeconds: 60 * 60 },
  /** Réponses et signalements : 20 par heure et par adresse. */
  respond: { limit: 20, windowSeconds: 60 * 60 },
} as const;

export type RateLimitName = keyof typeof RATE_LIMITS;

async function clientIpHash(): Promise<string> {
  const h = await headers();
  const ip =
    h.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    h.get("x-real-ip") ||
    "unknown";
  return createHash("sha256")
    .update(`${serverEnv().IP_HASH_SALT}:${ip}`)
    .digest("hex")
    .slice(0, 32);
}

/** Renvoie true si la requête est autorisée. En cas d'erreur, refuse (fail-closed). */
export async function checkRateLimit(name: RateLimitName): Promise<boolean> {
  const { limit, windowSeconds } = RATE_LIMITS[name];
  const key = `${name}:${await clientIpHash()}`;
  const { data, error } = await supabaseAdmin().rpc("rate_limit_hit", {
    p_key: key,
    p_limit: limit,
    p_window_seconds: windowSeconds,
  });
  if (error) {
    console.error("rate_limit_hit", error.message);
    return false;
  }
  return data === true;
}
