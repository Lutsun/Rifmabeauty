import { ShoppingBag } from 'lucide-react';
import { Product } from '../services/apiService';
import { formatFcfa, getPromotion } from '../utils/promotion';

interface ProductCardProps {
  product: Product;
  onProductClick: (productId: string) => void;
  onAddToCart?: (product: Product) => void;
}

export default function ProductCard({ product, onProductClick, onAddToCart }: ProductCardProps) {
  const promotion = getPromotion(product);
  const showDiscount = !!promotion?.discount && promotion.discount > 0;

  return (
    <article
      className="group cursor-pointer bg-noel-ivory text-[#3a0a12] rounded-[18px] p-4 pb-5 flex flex-col shadow-[0_20px_40px_rgba(0,0,0,0.25)] transition-transform duration-300 hover:-translate-y-1"
      onClick={() => onProductClick(product.id)}
    >
      <div className="relative overflow-hidden rounded-xl bg-noel-cream aspect-square mb-4">
        <div className="absolute top-3 left-3 z-10 flex flex-col items-start gap-2">
          {showDiscount && (
            <span className="px-3 py-1 text-[13px] font-medium bg-noel-velvet text-white rounded-full">
              -{promotion!.discount} %
            </span>
          )}
          {!product.inStock && (
            <span className="px-3 py-1 text-xs font-medium bg-white/90 text-noel-velvet rounded-full">
              Sold out
            </span>
          )}
        </div>

        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className={`w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ${
            !product.inStock ? 'opacity-50' : ''
          }`}
          onError={(e) => {
            e.currentTarget.src = '/assets/images/placeholder.jpg';
          }}
        />
      </div>

      <div className="flex-1 flex flex-col items-center text-center">
        <p className="text-xs tracking-[0.14em] uppercase text-noel-muted">{product.category}</p>
        <h3 className="mt-1 mb-1 font-serif font-semibold text-[22px] leading-tight group-hover:text-noel-velvet transition-colors">
          {product.name}
        </h3>
        {product.shade && <p className="text-sm text-noel-muted">{product.shade}</p>}

        <div className="mt-2 mb-4 flex flex-wrap items-baseline justify-center gap-x-2.5">
          {promotion ? (
            <>
              <strong className="text-lg font-medium text-noel-velvet">{formatFcfa(promotion.promotionalPrice)}</strong>
              {promotion.originalPrice > promotion.promotionalPrice && (
                <s className="text-sm text-[#8a6a70]">{formatFcfa(promotion.originalPrice)}</s>
              )}
            </>
          ) : (
            <strong className="text-lg font-medium text-noel-velvet">{formatFcfa(product.price)}</strong>
          )}
        </div>

        {promotion?.message && promotion.message !== `-${promotion.discount}%` && (
          <p className="-mt-2 mb-4 text-xs font-medium text-noel-velvet bg-noel-blush/60 px-2 py-1 rounded">
            {promotion.message}
          </p>
        )}
        {promotion?.type === 'flash' && (
          <p className="-mt-2 mb-4 text-xs font-medium text-noel-velvet bg-noel-blush/60 px-2 py-1 rounded">⚡ Offre Flash</p>
        )}
        {promotion?.type === 'quantity' && (
          <p className="-mt-2 mb-4 text-xs font-medium text-noel-velvet bg-noel-blush/60 px-2 py-1 rounded">📦 Offre Quantité</p>
        )}
      </div>

      {product.inStock ? (
        <button
          onClick={(e) => {
            e.stopPropagation();
            onAddToCart?.(product);
          }}
          className="w-full min-h-[46px] rounded-full bg-noel-velvet text-white text-[15px] tracking-wide flex items-center justify-center gap-2 hover:bg-noel-red transition-colors duration-300"
        >
          <ShoppingBag className="w-4 h-4" aria-hidden="true" />
          Ajouter au panier
        </button>
      ) : (
        <button
          disabled
          className="w-full min-h-[46px] rounded-full bg-noel-cream text-noel-muted cursor-not-allowed text-[15px]"
        >
          Sold out
        </button>
      )}
    </article>
  );
}
