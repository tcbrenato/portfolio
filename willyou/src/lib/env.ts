import "server-only";
import { z } from "zod";

/**
 * Variables d'environnement serveur, validées à la première utilisation
 * (et non au build) pour que `next build` fonctionne sans secrets.
 */
const serverEnvSchema = z.object({
  NEXT_PUBLIC_SITE_URL: z.url().transform((u) => u.replace(/\/+$/, "")),
  SUPABASE_URL: z.url(),
  SUPABASE_SERVICE_ROLE_KEY: z.string().min(20, "Clé Supabase serveur manquante"),
  IP_HASH_SALT: z.string().min(32, "IP_HASH_SALT doit faire au moins 32 caractères"),
  CRON_SECRET: z.string().min(32, "CRON_SECRET doit faire au moins 32 caractères"),
});

export type ServerEnv = z.infer<typeof serverEnvSchema>;

let cached: ServerEnv | null = null;

export function serverEnv(): ServerEnv {
  if (cached) return cached;
  const parsed = serverEnvSchema.safeParse(process.env);
  if (!parsed.success) {
    const details = parsed.error.issues
      .map((i) => `${i.path.join(".")}: ${i.message}`)
      .join("; ");
    throw new Error(`Configuration invalide (.env) – ${details}`);
  }
  cached = parsed.data;
  return cached;
}
