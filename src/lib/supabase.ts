import { createClient } from "@supabase/supabase-js";

const supabaseUrl =
  import.meta.env.VITE_SUPABASE_URL ||
  "https://azjwvzslnnhorytnhjzg.supabase.co";

const supabaseAnonKey =
  import.meta.env.VITE_SUPABASE_ANON_KEY ||
  "sb_publishable_4cSHAHnfV7J9itZ1JiwvDg_HY0Vpwma";

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
