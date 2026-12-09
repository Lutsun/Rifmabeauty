import { ShoppingBag } from 'lucide-react';
import { useCart } from '../components/CartContext';

export default function CartIcon() {
  const { getCartCount, setIsCartOpen } = useCart();
  const itemCount = getCartCount();

  return (
    <button
      onClick={() => setIsCartOpen(true)}
      aria-label={`Panier, ${itemCount} article${itemCount > 1 ? 's' : ''}`}
      className="relative w-11 h-11 flex items-center justify-center text-noel-cream hover:text-white transition-colors"
    >
      <ShoppingBag className="w-5 h-5" />
      {itemCount > 0 && (
        <span className="absolute top-1 right-0.5 bg-noel-gold text-noel-deep text-[11px] font-medium w-5 h-5 rounded-full flex items-center justify-center">
          {itemCount > 9 ? '9+' : itemCount}
        </span>
      )}
    </button>
  );
}
