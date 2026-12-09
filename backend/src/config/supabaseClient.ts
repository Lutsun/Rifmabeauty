import { createClient } from '@supabase/supabase-js';
import 'dotenv/config';

declare const process: { env: { [key: string]: string | undefined } };

const supabaseUrl = (process.env.SUPABASE_URL || '') as string;
// Clé secrète côté serveur (voir supabase.js), clé publique en secours.
const supabaseAnonKey = (process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_ANON_KEY || '') as string;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);