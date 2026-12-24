// js/config/supabase.js
import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js/+esm';

const SUPABASE_URL = 'https://cjspyxesrzmxkpgpouug.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_jLVljYgiNK1csmBmHn-Dxg_otna7LWS';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

if (typeof window !== 'undefined') {
  window.awsaSupabase = supabase;
}