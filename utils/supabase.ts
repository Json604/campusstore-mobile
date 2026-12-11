import { createClient, type SupabaseClient } from "@supabase/supabase-js";

// Only PUBLIC values may be read from EXPO_PUBLIC_* (they are bundled into the app).
// The key must be the PUBLISHABLE key. A secret / service_role key must never be used here.
const url = process.env.EXPO_PUBLIC_SUPABASE_URL;
const key = process.env.EXPO_PUBLIC_SUPABASE_KEY;

// Missing configuration produces a readable message for the UI instead of crashing at import time.
export const supabaseConfigError: string | null =
  !url || !key
    ? "Supabase is not configured. Copy .env.example to .env and set EXPO_PUBLIC_SUPABASE_URL and EXPO_PUBLIC_SUPABASE_KEY, then restart Expo."
    : null;

export const supabase: SupabaseClient | null =
  url && key
    ? createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false } }) // no sign-in in this app
    : null;
