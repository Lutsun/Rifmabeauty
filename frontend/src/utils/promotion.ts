import { Product } from '../services/apiService';

export interface PromotionInfo {
  originalPrice: number;
  promotionalPrice: number;
  discount?: number;
  message?: string;
  type?: string | null;
}

const isPromotionValid = (product: Product) => {
  if (!product.promotion_end_date) return true;
  return new Date() <= new Date(product.promotion_end_date);
};

/** Promotion active d'un produit, calculée à partir des colonnes Supabase. */
export function getPromotion(product: Product): PromotionInfo | null {
  if (!isPromotionValid(product)) return null;

  const hasPromotion =
    product.discount_percent ||
    product.original_price ||
    product.promotion_type ||
    product.promotion_message;
  if (!hasPromotion) return null;

  if (product.promotion_message) {
    return {
      originalPrice: product.original_price || product.price,
      promotionalPrice: product.price,
      discount: product.discount_percent,
      message: product.promotion_message,
      type: product.promotion_type,
    };
  }

  // Comme le panier (CartContext), `price` est déjà le prix réduit facturé.
  if (product.discount_percent && product.discount_percent > 0) {
    return {
      originalPrice: product.original_price || product.price,
      promotionalPrice: product.price,
      discount: product.discount_percent,
      message: `-${product.discount_percent}%`,
      type: 'percentage',
    };
  }

  if (product.original_price && product.original_price > product.price) {
    const discountValue = Math.round((1 - product.price / product.original_price) * 100);
    return {
      originalPrice: product.original_price,
      promotionalPrice: product.price,
      discount: discountValue,
      message: product.promotion_message || `-${discountValue}%`,
      type: product.promotion_type || 'percentage',
    };
  }

  return null;
}

export const formatFcfa = (n: number) => `${Math.round(n).toLocaleString('fr-FR')} FCFA`;
