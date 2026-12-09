// Réglages de la période de Noël, à modifier ici (ou à retirer après les fêtes).
// Les réductions elles-mêmes viennent de Supabase : `price` = prix réduit facturé,
// `original_price` = ancien prix barré, `discount_percent` = pourcentage affiché.
export const NOEL = {
  /** Début des offres. Avant cette date, le compte à rebours annonce l'ouverture. */
  startDate: new Date('2026-12-24T00:00:00'),
  /** Fin des offres (31 décembre à minuit). */
  endDate: new Date('2027-01-01T00:00:00'),
  /** Période affichée dans les textes. */
  periodLabel: 'du 24 au 31 décembre',
  /** Réduction maximale annoncée : à garder en phase avec Supabase. */
  maxDiscountLabel: '-50 %',
};
