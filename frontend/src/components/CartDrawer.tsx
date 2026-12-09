import { useEffect } from 'react';
import { X, ShoppingBag, Trash2, Plus, Minus } from 'lucide-react';
import { useCart } from '../components/CartContext';
import { formatFcfa } from '../utils/promotion';
import { Holly } from './noel/Decor';

interface CartDrawerProps {
  onNavigate?: (page: string) => void;
}

export default function CartDrawer({ onNavigate }: CartDrawerProps) {
  const {
    items,
    removeFromCart,
    updateQuantity,
    getCartTotal,
    getCartCount,
    getItemPrice,
    shippingFee,
    isCartOpen,
    setIsCartOpen,
  } = useCart();

  const subtotal = getCartTotal();
  const total = subtotal + shippingFee;
  const itemCount = getCartCount();

  const handleClose = () => setIsCartOpen(false);

  const handleCheckout = () => {
    setIsCartOpen(false);
    if (onNavigate) {
      onNavigate('checkout');
    } else {
      window.location.href = '#checkout';
    }
  };

  // Échap ferme le panier
  useEffect(() => {
    if (!isCartOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setIsCartOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isCartOpen, setIsCartOpen]);

  return (
    <div
      className="fixed inset-0 z-[60]"
      // Caché (et hors tabulation) une fois l'animation de fermeture finie.
      style={{
        visibility: isCartOpen ? 'visible' : 'hidden',
        transition: isCartOpen ? 'visibility 0s' : 'visibility 0s linear 300ms',
      }}
    >
      <div
        className={`absolute inset-0 bg-black/60 transition-opacity duration-300 ${isCartOpen ? 'opacity-100' : 'opacity-0'}`}
        onClick={handleClose}
      />

      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Votre panier"
        className={`absolute inset-y-0 right-0 w-full max-w-md bg-noel-deep text-noel-cream shadow-2xl border-l border-noel-gold/30
          flex flex-col transform transition-transform duration-300 ease-out will-change-transform
          ${isCartOpen ? 'translate-x-0' : 'translate-x-full'}`}
      >
        {/* En-tête */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-noel-gold/25 bg-noel-wine">
          <div className="flex items-center gap-3">
            <ShoppingBag className="w-6 h-6 text-noel-gold" aria-hidden="true" />
            <h2 className="font-serif text-[26px] font-medium">Votre Panier</h2>
            {itemCount > 0 && (
              <span className="bg-noel-gold text-noel-deep text-xs font-medium px-2 py-0.5 rounded-full">{itemCount}</span>
            )}
          </div>
          <button
            onClick={handleClose}
            aria-label="Fermer le panier"
            className="w-11 h-11 -mr-2 flex items-center justify-center text-noel-cream/70 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Articles */}
        <div className="flex-1 overflow-y-auto px-6 py-6">
          {itemCount === 0 ? (
            <div className="text-center py-14">
              <Holly className="w-16 h-9 mx-auto mb-5" />
              <p className="font-script text-4xl text-noel-goldlight mb-2">Votre panier est vide</p>
              <p className="text-noel-cream/70 font-light mb-6">Les offres de Noël n’attendent que vous.</p>
              <button
                onClick={handleClose}
                className="inline-flex items-center min-h-[46px] px-7 rounded-full border-[1.5px] border-noel-gold text-noel-goldlight hover:bg-noel-gold hover:text-noel-deep transition-colors"
              >
                Continuer vos achats
              </button>
            </div>
          ) : (
            <ul className="space-y-4">
              {items.map((item) => {
                const itemTotal = getItemPrice(item);
                const original = item.appliedPromotion?.originalPrice;
                const hasStrike = !!original && original > item.price;
                return (
                  <li key={item.id} className="flex gap-4 bg-noel-ivory text-[#3a0a12] rounded-2xl p-3">
                    <div className="w-24 h-24 bg-noel-cream flex-shrink-0 overflow-hidden rounded-xl">
                      <img
                        src={item.image}
                        alt={item.name}
                        decoding="async"
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          e.currentTarget.src = '/assets/images/placeholder.jpg';
                        }}
                      />
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between gap-2">
                        <h3 className="font-serif text-lg font-semibold leading-tight">{item.name}</h3>
                        <button
                          onClick={() => removeFromCart(item.id)}
                          aria-label={`Retirer ${item.name} du panier`}
                          className="w-9 h-9 -mt-1.5 -mr-1.5 flex-shrink-0 flex items-center justify-center text-noel-muted hover:text-noel-red transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                      {item.shade && <p className="text-xs text-noel-muted">{item.shade}</p>}

                      <div className="flex items-center justify-between mt-3 gap-2">
                        <div className="flex items-center gap-1.5">
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            aria-label="Retirer un"
                            className="w-8 h-8 flex items-center justify-center rounded-full border border-noel-velvet/30 text-noel-velvet hover:bg-noel-velvet hover:text-white transition-colors"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="text-sm w-7 text-center">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            aria-label="Ajouter un"
                            disabled={item.quantity >= item.stock}
                            className="w-8 h-8 flex items-center justify-center rounded-full border border-noel-velvet/30 text-noel-velvet hover:bg-noel-velvet hover:text-white transition-colors disabled:opacity-40 disabled:hover:bg-transparent disabled:hover:text-noel-velvet"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                        <div className="text-right">
                          <p className="text-sm font-medium text-noel-velvet">{formatFcfa(itemTotal)}</p>
                          {hasStrike && (
                            <s className="text-xs text-[#8a6a70]">{formatFcfa(original! * item.quantity)}</s>
                          )}
                        </div>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {/* Récapitulatif */}
        {itemCount > 0 && (
          <div className="border-t border-noel-gold/25 px-6 py-5 space-y-4 bg-noel-night">
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-noel-cream/70">Sous-total</span>
                <span>{formatFcfa(subtotal)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-noel-cream/70">Livraison</span>
                <span>Nous consulter</span>
              </div>
              <div className="flex justify-between items-baseline pt-3 border-t border-noel-gold/20">
                <span className="font-serif text-xl">Total</span>
                <span className="font-serif text-2xl font-semibold text-noel-goldlight">{formatFcfa(total)}</span>
              </div>
            </div>

            <button
              onClick={handleCheckout}
              className="w-full min-h-[52px] rounded-full bg-noel-blush text-noel-wine font-serif text-xl font-semibold hover:bg-white transition-colors duration-300"
            >
              Passer la commande
            </button>
            <button
              onClick={handleClose}
              className="w-full min-h-[48px] rounded-full border border-noel-gold/50 text-noel-goldlight hover:border-noel-gold hover:bg-white/5 transition-colors duration-300"
            >
              Continuer mes achats
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
