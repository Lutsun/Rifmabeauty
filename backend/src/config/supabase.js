// src/config/supabase.js
const { createClient } = require('@supabase/supabase-js');
require('dotenv').config();

const supabaseUrl = process.env.SUPABASE_URL;
// Le serveur utilise la clé secrète (service_role) : elle passe outre les règles RLS,
// ce qui permet de bloquer la lecture publique des tables sans casser l'API.
// Cette clé ne doit JAMAIS être mise dans le frontend.
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
const supabaseKey = serviceKey || process.env.SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseKey) {
  throw new Error('SUPABASE_URL et SUPABASE_SERVICE_ROLE_KEY requis dans .env');
}
if (!serviceKey) {
  console.warn('⚠️ SUPABASE_SERVICE_ROLE_KEY absente : utilisation de la clé publique (accès limité par RLS).');
}

const supabase = createClient(supabaseUrl, supabaseKey);

// Fonction de test de connexion
async function testConnection() {
  try {
    const { data, error } = await supabase
      .from('products')
      .select('*', { count: 'exact', head: true });
    
    if (error) {
      console.error('❌ Erreur Supabase:', error.message);
      return false;
    }
    
    console.log('✅ Connexion Supabase réussie');
    return true;
  } catch (error) {
    console.error('❌ Exception Supabase:', error.message);
    return false;
  }
}

module.exports = { supabase, testConnection };