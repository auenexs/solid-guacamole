import { createClient, SupabaseClient } from '@supabase/supabase-js'

const url = import.meta.env.VITE_SUPABASE_URL
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

/**
 * True only when real Supabase credentials have been provided. When false the
 * app renders a friendly setup screen instead of crashing.
 */
export const isSupabaseConfigured = Boolean(
  url &&
    anonKey &&
    !url.includes('YOUR-PROJECT') &&
    !anonKey.includes('your-anon'),
)

export const supabase: SupabaseClient | null = isSupabaseConfigured
  ? createClient(url as string, anonKey as string, {
      auth: { persistSession: true, autoRefreshToken: true },
    })
  : null

/** Returns the client or throws — use inside code paths that require auth. */
export function db(): SupabaseClient {
  if (!supabase) throw new Error('Supabase is not configured.')
  return supabase
}
