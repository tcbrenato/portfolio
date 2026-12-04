import "server-only";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { serverEnv } from "@/lib/env";

/**
 * Client Supabase « administrateur » (service_role).
 * `server-only` fait échouer le build si ce module est importé
 * depuis un composant client : la clé ne peut pas atteindre le navigateur.
 */
let client: SupabaseClient | null = null;

export function supabaseAdmin(): SupabaseClient {
  if (client) return client;
  const env = serverEnv();
  client = createClient(env.SUPABASE_URL, env.SUPABASE_SERVICE_ROLE_KEY, {
    auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
    global: { headers: { "x-application-name": "willyou" } },
  });
  return client;
}

export const BUCKETS = {
  proposal: "proposal-media",
  response: "response-media",
} as const;

/** Durée de validité des URL signées de lecture (secondes). */
export const SIGNED_URL_TTL = 60 * 10;
