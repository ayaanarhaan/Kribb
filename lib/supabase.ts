import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL;
const supbaseKey = process.env.EXPO_PUBLIC_SUPABASE_KEY;

if (!supabaseUrl || !supbaseKey) {
  throw new Error(
    `Missing Supabase env vars: ${!supabaseUrl ? "EXPO_PUBLIC_SUPABASE_URL" : ""} ${!supbaseKey ? "EXPO_PUBLIC_SUPABASE_KEY" : ""}`,
  );
}

export const supabase = createClient(supabaseUrl, supbaseKey);

export function createClerkSupabaseClient(
  getToken: () => Promise<string | null>,
) {
  return createClient(supabaseUrl, supbaseKey, {
    async accessToken() {
      return getToken();
    },
  });
}
