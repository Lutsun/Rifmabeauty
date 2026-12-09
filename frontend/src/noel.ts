// Réglages de la période de Noël, à modifier ici (ou à retirer après les fêtes).
// Les réductions elles-mêmes viennent de Supabase : `price` = prix réduit facturé,
// `original_price` = ancien prix barré, `discount_percent` = pourcentage affiché.
export const NOEL = {
  /** Début des offres. Avant cette date, le compte à rebours annonce l'ouverture. */
  startDate: new Date('2026-12-24T00:00:00Z'), // minuit à Dakar (UTC+0)
  /** Fin des offres (31 décembre à minuit). */
  endDate: new Date('2027-01-01T00:00:00Z'),
  /** Période affichée dans les textes. */
  periodLabel: 'du 24 au 31 décembre',
  /** Réduction maximale annoncée : à garder en phase avec Supabase. */
  maxDiscountLabel: '-50 %',
};

const PREVIEW_KEY = 'rifma_apercu';

/** Le site est fermé avant l'ouverture, sauf pour qui a ouvert le lien d'aperçu (?apercu). */
export function isSiteClosed(): boolean {
  if (typeof window === 'undefined') return false;
  const params = new URLSearchParams(window.location.search);
  if (params.has('apercu')) localStorage.setItem(PREVIEW_KEY, '1');
  if (params.has('fermer')) localStorage.removeItem(PREVIEW_KEY);
  if (localStorage.getItem(PREVIEW_KEY)) return false;
  return Date.now() < NOEL.startDate.getTime();
}
