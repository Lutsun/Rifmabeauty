import { useState, useEffect } from 'react';
import { ChevronLeft, ShoppingBag, Truck, Shield, ChevronRight, Sparkles, Droplet, Leaf, Clock, Check } from 'lucide-react';
import { apiService, Product } from '../services/apiService';
import { useCart } from '../components/CartContext';
import ProductCard from '../components/ProductCard';
import { formatFcfa, getPromotion } from '../utils/promotion';

interface ProductDetailProps {
  productId: string;
  onNavigate: (page: string, id?: string) => void;
}

// Configuration des ingrédients et bénéfices par catégorie
const productContent = {
  'Body Care': {
    ingredients: [
      { icon: Droplet, title: 'Huile de Sésame Bio', text: 'Riche en acides gras essentiels, elle nourrit et protège la peau' },
      { icon: Leaf, title: 'Vitamine E', text: 'Antioxydant puissant qui prévient le vieillissement cutané' },
      { icon: Sparkles, title: 'Mica doré', text: 'Pigments naturels pour un éclat lumineux et scintillant' },
      { icon: Droplet, title: 'Huile d\'Amande Douce', text: 'Adoucit et apaise les peaux sensibles' }
    ],
    benefits: [
      'Révèle un éclat doré et lumineux sur toute la peau',
      'Hydrate et adoucit en profondeur',
      'Texture legere et non grasse ',
      'Laisse la peau douce lisse et lumineuse',
      'Convient à toutes les carnations et types de peau'
    ]
  },
  'Glosses': {
    ingredients: [
      { icon: Droplet, title: 'Acide hyaluronique', text: 'Effet repulpe et volume instantané' },
      { icon: Leaf, title: 'Beurre de Karité', text: 'Réparation et protection de la peau' },
      { icon: Sparkles, title: 'Vitamine E', text: 'Antioxydant puissant' }
    ],
    benefits: [
      'Brillance intense pendant 6h',
      'Effet repulpe immédiat',
      'Texture non collante'
    ]
  },
  'Lip Balms': {
    ingredients: [
      { icon: Leaf, title: 'Beurre de karité', text: 'Réparation et protection des lèvres sèches' },
      { icon: Droplet, title: 'Vitamine E', text: 'Antioxydant naturel' }
    ],
    benefits: [
      '100% Vegan',
      'Moisturizes & Soothes',
      'Silky Texture',
      'Sweet Sugar Scent'
    ]
  },
  'Lip liners': {
    ingredients: [
      { icon: Sparkles, title: 'Cires naturelles', text: 'Tenue longue durée et confort' },
      { icon: Leaf, title: 'Vitamine E', text: 'Protection et soin' }
    ],
    benefits: [
      'Tenue waterproof 12h',
      'Ne dessèche pas les lèvres',
      'Pigmentation intense'
    ]
  },
  'default': {
    ingredients: [
      { icon: Droplet, title: 'Formule enrichie', text: 'Acide hyaluronique, beurre de karité, vitamine E' },
      { icon: Leaf, title: 'Ingrédients naturels', text: '98% d\'ingrédients d\'origine naturelle' },
      { icon: Sparkles, title: 'Sans cruauté', text: 'Non testé sur les animaux' }
    ],
    benefits: [
      'Hydratation intense',
      'Texture légère',
      'Tenue longue durée'
    ]
  }
};

export default function ProductDetail({ productId, onNavigate }: ProductDetailProps) {
  const [product, setProduct] = useState<Product | null>(null);
  const [relatedProducts, setRelatedProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [activeTab, setActiveTab] = useState<'description' | 'ingredients' | 'benefits'>('description');
  const { addToCart } = useCart();

  // Récupérer le contenu dynamique basé sur la catégorie
  const getContentForProduct = () => {
    if (!product) return productContent.default;
    return productContent[product.category as keyof typeof productContent] || productContent.default;
  };

  const dynamicContent = getContentForProduct();

  useEffect(() => {
    setCurrentImageIndex(0);
    fetchProduct();
  }, [productId]);

  const fetchProduct = async () => {
    setLoading(true);
    try {
      const prod = await apiService.getProductById(productId);
      setProduct(prod);
      setError(null);
      
      if (prod) {
        const allProducts = await apiService.getAllProducts();
        const filteredRelated = allProducts
          .filter(p => p.id !== productId && p.category === prod.category)
          .slice(0, 4);
        setRelatedProducts(filteredRelated);
      } else {
        setError('Produit non trouvé');
      }
    } catch (err) {
      console.error('Error fetching product:', err);
      setError('Impossible de charger le produit');
    } finally {
      setLoading(false);
    }
  };

  const getProductImages = () => {
    if (!product) return [];
    const images = [];
    if (product.image) images.push(product.image);
    if (product.detailImage) images.push(product.detailImage);
    return images;
  };

  const productImages = getProductImages();
  const promotion = product ? getPromotion(product) : null;

  const nextImage = () => {
    if (productImages.length > 1) {
      setCurrentImageIndex((prevIndex) => 
        prevIndex === productImages.length - 1 ? 0 : prevIndex + 1
      );
    }
  };

  const prevImage = () => {
    if (productImages.length > 1) {
      setCurrentImageIndex((prevIndex) => 
        prevIndex === 0 ? productImages.length - 1 : prevIndex - 1
      );
    }
  };

  const nextProduct = () => {
    const currentIndex = relatedProducts.findIndex(p => p.id === productId);
    if (currentIndex < relatedProducts.length - 1) {
      onNavigate('product', relatedProducts[currentIndex + 1].id);
    }
  };

  const prevProduct = () => {
    const currentIndex = relatedProducts.findIndex(p => p.id === productId);
    if (currentIndex > 0) {
      onNavigate('product', relatedProducts[currentIndex - 1].id);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-noel-deep">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-noel-gold mx-auto"></div>
          <p className="mt-4 text-noel-cream/70 font-light">Chargement du produit...</p>
        </div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-noel-deep">
        <div className="text-center space-y-4">
          <p className="text-noel-cream/80">{error || 'Produit non trouvé'}</p>
          <button onClick={() => onNavigate('shop')} className="text-noel-goldlight underline text-sm">
            Retour à la boutique
          </button>
        </div>
      </div>
    );
  }

  const tabs = [
    { id: 'description', label: 'Description' },
    { id: 'ingredients', label: 'Ingrédients' },
    { id: 'benefits', label: 'Bénéfices' },
  ] as const;

  return (
    <div className="min-h-screen bg-noel-deep text-noel-cream">
      {/* Barre retour */}
      <div className="bg-noel-wine border-b border-noel-gold/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 flex justify-between items-center">
          <button
            onClick={() => onNavigate('shop')}
            className="inline-flex items-center gap-2 text-noel-cream/75 hover:text-noel-goldlight transition-colors group min-h-[44px]"
          >
            <ChevronLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" aria-hidden="true" />
            <span className="text-sm">Retour à la boutique</span>
          </button>
          {relatedProducts.length > 0 && (
            <div className="flex gap-1">
              <button onClick={prevProduct} aria-label="Produit précédent" className="w-11 h-11 flex items-center justify-center text-noel-cream/60 hover:text-noel-goldlight transition-colors">
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button onClick={nextProduct} aria-label="Produit suivant" className="w-11 h-11 flex items-center justify-center text-noel-cream/60 hover:text-noel-goldlight transition-colors">
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Images */}
          <div className="space-y-4">
            <div className="relative aspect-square bg-noel-ivory rounded-3xl overflow-hidden border border-noel-gold/30 shadow-[0_30px_60px_rgba(0,0,0,0.35)]">
              <img
                src={productImages[currentImageIndex] || product.image || '/assets/images/placeholder.jpg'}
                alt={product.name}
                decoding="async"
                className="w-full h-full object-cover"
              />

              <div className="absolute top-4 left-4 flex flex-col items-start gap-2">
                {promotion?.discount && promotion.discount > 0 && (
                  <span className="px-3 py-1 text-[13px] font-medium bg-noel-velvet text-white rounded-full">
                    -{promotion.discount} %
                  </span>
                )}
                {!product.inStock && (
                  <span className="px-3 py-1 text-xs font-medium bg-white/90 text-noel-velvet rounded-full">Rupture</span>
                )}
              </div>

              {productImages.length > 1 && (
                <>
                  <button
                    onClick={prevImage}
                    aria-label="Image précédente"
                    className="absolute left-4 top-1/2 -translate-y-1/2 w-11 h-11 bg-noel-deep/60 hover:bg-noel-deep/85 text-noel-cream rounded-full flex items-center justify-center transition-colors border border-noel-gold/40"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    onClick={nextImage}
                    aria-label="Image suivante"
                    className="absolute right-4 top-1/2 -translate-y-1/2 w-11 h-11 bg-noel-deep/60 hover:bg-noel-deep/85 text-noel-cream rounded-full flex items-center justify-center transition-colors border border-noel-gold/40"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            {productImages.length > 1 && (
              <div className="flex gap-3 justify-center">
                {productImages.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentImageIndex(index)}
                    aria-label={`Vue ${index + 1}`}
                    className={`w-20 h-20 rounded-xl overflow-hidden border-2 transition-all duration-300 ${
                      index === currentImageIndex ? 'border-noel-gold' : 'border-transparent opacity-60 hover:opacity-100'
                    }`}
                  >
                    <img src={image} alt="" decoding="async" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Infos produit */}
          <div>
            <p className="text-xs tracking-[0.2em] uppercase text-noel-gold mb-3">{product.category}</p>
            <h1 className="font-serif font-medium text-[44px] md:text-[56px] leading-[1.05] mb-3">{product.name}</h1>
            {product.shade && (
              <p className="text-noel-cream/70 text-sm mb-5">
                Teinte : <span className="text-noel-cream">{product.shade}</span>
              </p>
            )}

            <div className="mb-8 pb-6 border-b border-noel-gold/25">
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <span className="font-serif text-[40px] font-semibold text-noel-goldlight">
                  {formatFcfa(promotion ? promotion.promotionalPrice : product.price)}
                </span>
                {promotion && promotion.originalPrice > promotion.promotionalPrice && (
                  <s className="text-lg text-noel-cream/50">{formatFcfa(promotion.originalPrice)}</s>
                )}
              </div>
              {promotion?.message && (
                <span className="inline-block mt-2 bg-noel-velvet text-white text-xs font-medium px-3 py-1 rounded-full">
                  {promotion.message}
                </span>
              )}
            </div>

            <button
              onClick={() => addToCart(product)}
              disabled={!product.inStock}
              className="w-full min-h-[56px] rounded-full bg-noel-blush text-noel-wine hover:bg-white transition-colors duration-300 flex items-center justify-center gap-3 mb-8 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-noel-blush"
            >
              <ShoppingBag className="w-5 h-5" aria-hidden="true" />
              <span className="font-serif text-xl font-semibold">
                {product.inStock ? 'Ajouter au panier' : 'Rupture de stock'}
              </span>
            </button>

            <div className="grid grid-cols-3 gap-4 mb-8 p-4 rounded-2xl border border-noel-gold/30 bg-white/[0.03]">
              {[
                { icon: Truck, label: 'Livraison rapide' },
                { icon: Shield, label: 'Paiement sécurisé' },
                { icon: Clock, label: '24h/24 7j/7' },
              ].map(({ icon: Icon, label }) => (
                <div key={label} className="text-center">
                  <Icon className="w-5 h-5 text-noel-gold mx-auto mb-2" aria-hidden="true" />
                  <p className="text-xs text-noel-cream/80">{label}</p>
                </div>
              ))}
            </div>

            <div role="tablist" aria-label="Informations produit" className="flex gap-6 border-b border-noel-gold/25">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  role="tab"
                  aria-selected={activeTab === tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`pb-3 -mb-px text-[15px] tracking-wide transition-colors duration-300 border-b-2 ${
                    activeTab === tab.id
                      ? 'text-noel-goldlight border-noel-gold'
                      : 'text-noel-cream/55 border-transparent hover:text-noel-cream'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div role="tabpanel" className="pt-6 pb-8">
              {activeTab === 'description' && (
                <p className="text-noel-cream/85 font-light leading-relaxed text-[17px]">{product.description}</p>
              )}
              {activeTab === 'ingredients' && (
                <div className="space-y-4">
                  {dynamicContent.ingredients.map((item, index) => {
                    const Icon = item.icon;
                    return (
                      <div key={index} className="flex items-start gap-3">
                        <Icon className="w-5 h-5 text-noel-gold mt-0.5" aria-hidden="true" />
                        <div>
                          <h4 className="font-serif text-lg font-semibold mb-0.5">{item.title}</h4>
                          <p className="text-noel-cream/75 text-sm font-light">{item.text}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
              {activeTab === 'benefits' && (
                <div className="space-y-3">
                  {dynamicContent.benefits.map((benefit, index) => (
                    <div key={index} className="flex items-center gap-3">
                      <Check className="w-5 h-5 text-noel-gold" aria-hidden="true" />
                      <span className="text-noel-cream/85 font-light">{benefit}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="bg-noel-wine rounded-2xl p-4 border border-noel-gold/25">
              <p className="text-sm text-noel-cream/85 font-light">
                <span className="font-medium text-noel-goldlight">Livraison :</span> Paiement à la livraison disponible
                partout au Sénégal. Livraison sous 24h-48h à Dakar.
              </p>
            </div>
          </div>
        </div>

        {relatedProducts.length > 0 && (
          <section className="mt-24">
            <div className="text-center mb-12">
              <h2 className="font-serif font-medium text-[34px] md:text-[42px]">
                <span className="font-script text-noel-goldlight text-[44px] md:text-[52px]">Vous</span> aimerez aussi
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((related) => (
                <ProductCard
                  key={related.id}
                  product={related}
                  onProductClick={(id) => onNavigate('product', id)}
                  onAddToCart={() => addToCart(related)}
                />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
