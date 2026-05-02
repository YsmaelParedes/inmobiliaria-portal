import { createClient } from "@supabase/supabase-js";

// SOLO usar en Route Handlers bajo /app/api/ o scripts internos.
// Bypasa RLS completo — NUNCA importar desde componentes o páginas de /app/.
export function createAdminClient() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
    { auth: { autoRefreshToken: false, persistSession: false } }
  );
}
