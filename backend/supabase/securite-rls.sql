-- =====================================================================
-- Rifma Beauty : bloquer la lecture publique des données clientes
-- =====================================================================
--
-- PROBLÈME
--   La clé publique Supabase est visible dans le code du site. Aujourd'hui
--   elle permet à n'importe qui de LIRE les tables customers (emails, noms,
--   téléphones, adresses), orders, promo_codes et newsletter_subscribers.
--
-- CE QUE FAIT CE SCRIPT
--   - products : lecture publique seulement (aucune modification).
--   - customers : le public peut seulement s'inscrire à la liste VIP
--     (ajouter un email), plus rien lire ni modifier.
--   - orders, promo_codes, newsletter_subscribers : plus aucun accès public.
--   Le serveur (backend) garde tous les droits grâce à la clé service_role.
--
-- ⚠️ ORDRE À RESPECTER, sinon la boutique ne marche plus :
--   1. Dans Supabase > Project Settings > API Keys, copier la clé secrète
--      (service_role / secret).
--   2. Dans Vercel, projet du backend (api-rifmabeauty) > Settings >
--      Environment Variables, ajouter SUPABASE_SERVICE_ROLE_KEY = cette clé
--      (Production), puis redéployer le backend avec le nouveau code.
--   3. Vérifier que la boutique affiche bien les produits.
--   4. SEULEMENT ENSUITE : Supabase > SQL Editor > coller ce script > Run.
--
-- La clé service_role ne doit JAMAIS aller dans le frontend ni sur GitHub.
-- =====================================================================

begin;

-- 1. Activer les règles d'accès (RLS) sur chaque table
alter table public.products               enable row level security;
alter table public.customers              enable row level security;
alter table public.orders                 enable row level security;
alter table public.promo_codes            enable row level security;
alter table public.newsletter_subscribers enable row level security;

-- 2. Supprimer les anciennes règles (dont celles qui ouvrent la lecture à tous)
do $$
declare r record;
begin
  for r in
    select policyname, tablename from pg_policies
    where schemaname = 'public'
      and tablename in ('products', 'customers', 'orders', 'promo_codes', 'newsletter_subscribers')
  loop
    execute format('drop policy %I on public.%I', r.policyname, r.tablename);
  end loop;
end $$;

-- 3. Retirer tous les droits publics, puis redonner uniquement le nécessaire
revoke all on public.products, public.customers, public.orders,
              public.promo_codes, public.newsletter_subscribers
  from anon, authenticated;

-- Produits : lecture publique
grant select on public.products to anon, authenticated;
create policy "Lecture publique des produits"
  on public.products for select
  to anon, authenticated
  using (true);

-- Liste VIP : le public peut seulement ajouter un email
grant insert (email) on public.customers to anon;
create policy "Inscription liste VIP"
  on public.customers for insert
  to anon
  with check (email is not null and position('@' in email) > 1);

commit;

-- =====================================================================
-- VÉRIFICATION (à lancer après, résultat en lecture seule)
-- Toutes les tables doivent avoir rls_active = true. Si une autre table
-- apparaît avec false, la signaler avant d'y toucher.
-- =====================================================================
select c.relname as table_name, c.relrowsecurity as rls_active
from pg_class c
join pg_namespace n on n.oid = c.relnamespace
where n.nspname = 'public' and c.relkind = 'r'
order by 1;

select tablename, policyname, cmd, roles
from pg_policies
where schemaname = 'public'
order by 1, 2;

-- =====================================================================
-- RETOUR EN ARRIÈRE (en cas de souci : rouvre l'accès comme avant)
-- =====================================================================
-- grant all on public.products, public.customers, public.orders,
--              public.promo_codes, public.newsletter_subscribers
--   to anon, authenticated;
-- alter table public.customers              disable row level security;
-- alter table public.orders                 disable row level security;
-- alter table public.promo_codes            disable row level security;
-- alter table public.newsletter_subscribers disable row level security;
-- alter table public.products               disable row level security;
