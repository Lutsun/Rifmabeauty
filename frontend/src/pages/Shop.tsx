import { useState, useEffect, useRef } from 'react';
import ProductCard from '../components/ProductCard';
import { apiService, Product } from '../services/apiService';
import { useCart } from '../components/CartContext';
import { ArrowRight } from 'lucide-react';
import { Snow } from '../components/noel/Decor';

interface ShopProps {
  onNavigate: (page: string, productId?: string) => void;
}

export default function Shop({ onNavigate }: ShopProps) {
  const [selectedCollection, setSelectedCollection] = useState<string>('all');
  const [products, setProducts] = useState<Product[]>([]);
  const [allProducts, setAllProducts] = useState<Product[]>([]);
  const [lipLiners, setLipLiners] = useState<Product[]>([]);
  const [lipBalms, setLipBalms] = useState<Product[]>([]);
  const [bodyCareProducts, setBodyCareProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [, setError] = useState<string | null>(null);
  const { addToCart, setIsCartOpen } = useCart();
  const productsSectionRef = useRef<HTMLDivElement>(null);
  const lipLinersSectionRef = useRef<HTMLDivElement>(null);
  const bodyCareSectionRef = useRef<HTMLDivElement>(null);

  const collections = [
    { 
      id: 'Khairyatou', 
      name: 'Khairyatou', 
      subtitle: 'Collection Signature',
      description: 'L\'élégance et la douceur pour des lèvres sublimes. Des formules enrichies en ingrédients naturels pour une hydratation intense.',
      image: 'https://ucliznuennmgiyjsxgrk.supabase.co/storage/v1/object/public/images/image7.JPG',
      tag: 'Nouveauté'
    },
    { 
      id: 'Koursoumel', 
      name: 'Koursoumel', 
      subtitle: 'Collection Premium',
      description: 'Des teintes intenses et vibrantes pour un regard captivant. Une pigmentation exceptionnelle pour un résultat longue tenue.',
      image: 'https://ucliznuennmgiyjsxgrk.supabase.co/storage/v1/object/public/images/image5.JPG',
      tag: 'Nouveauté'
    },
    { 
      id: 'Our Regulars', 
      name: 'Our Regulars', 
      subtitle: 'Collection Essentielle',
      description: 'Les incontournables pour une routine beauté parfaite. Des produits du quotidien qui deviendront vos indispensables.',
      image: 'https://ucliznuennmgiyjsxgrk.supabase.co/storage/v1/object/public/images/image8.JPG',
      tag: 'Iconique'
    }
  ];

  // Informations pour la section Body Care hero (à personnaliser)
  const bodyCareHero = {
    title: 'Body Care',
    subtitle: 'Nouvelle Collection',
    description: 'Une huile scintillante qui sublime votre peau et révèle son éclat naturel',
    image: 'https://ucliznuennmgiyjsxgrk.supabase.co/storage/v1/object/public/images/image10.JPG',
    tag: 'Nouveauté Exclusive'
  };

  useEffect(() => {
    fetchAllProducts();
  }, []);

  useEffect(() => {
    filterProductsByCollection();
  }, [selectedCollection, allProducts]);

  const fetchAllProducts = async () => {
    setLoading(true);
    try {
      const prods = await apiService.getAllProducts();
      setAllProducts(prods);
      
      const liners = prods.filter(p => p.category === 'Lip liners');
      setLipLiners(liners);

      const lipBalmsFiltered = prods.filter(p => p.category === 'Lip Balms');
      setLipBalms(lipBalmsFiltered);
      
      const bodyCare = prods.filter(p => p.category === 'Body Care');
      setBodyCareProducts(bodyCare);
      
      setError(null);
    } catch (err) {
      console.error('Error fetching products:', err);
      setError('Impossible de charger les produits');
    } finally {
      setLoading(false);
    }
  };

  const filterProductsByCollection = () => {
    if (selectedCollection === 'all') {
      const nonLinersAndBodyCare = allProducts.filter(
        p => p.category !== 'Lip liners' && p.category !== 'Body Care' && p.category !== 'Lip Balms'
      );
      setProducts(nonLinersAndBodyCare);
    } else {
      const filtered = allProducts.filter(
        (product) => product.collection === selectedCollection && 
        product.category !== 'Lip liners' && 
        product.category !== 'Body Care' &&
        product.category !== 'Lip Balms'
      );
      setProducts(filtered);
    }
  };

  const handleCollectionClick = (collectionId: string) => {
    setSelectedCollection(collectionId);
    setTimeout(() => {
      productsSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 100);
  };

  const scrollToBodyCare = () => {
    // Réinitialiser la sélection de collection pour afficher toutes les sections
    setSelectedCollection('all');
    // Attendre que le state soit mis à jour et que le DOM soit rendu
    setTimeout(() => {
      bodyCareSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 200);
  };

  const renderGrid = (list: Product[]) => (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {list.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          onProductClick={(id) => onNavigate('product', id)}
          onAddToCart={() => addToCart(product)}
        />
      ))}
    </div>
  );

  const SectionTitle = ({ kicker, title, text }: { kicker: string; title: string; text: string }) => (
    <div className="text-center mb-12">
      <p className="text-xs tracking-[0.2em] uppercase text-noel-gold">{kicker}</p>
      <h2 className="mt-2 font-serif font-medium text-[38px] md:text-[46px] text-noel-cream">{title}</h2>
      <p className="mt-2 text-noel-cream/80 font-light max-w-2xl mx-auto">{text}</p>
    </div>
  );

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-noel-deep">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-noel-gold mx-auto"></div>
          <p className="mt-4 text-noel-cream/70 font-light">Chargement des produits...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-noel-deep text-noel-cream">
      {/* Hero */}
      <section className="relative overflow-hidden">
        <img
          src="https://ucliznuennmgiyjsxgrk.supabase.co/storage/v1/object/public/images/image9.JPG"
          alt=""
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_30%,rgba(154,26,46,0.78)_0%,rgba(110,15,28,0.86)_55%,rgba(74,8,18,0.95)_100%)]" />
        <Snow className="opacity-50" />
        <div className="relative max-w-4xl mx-auto px-5 text-center pt-20 pb-24">
          <p className="mb-2 text-[13px] tracking-[0.16em] uppercase text-noel-cream/70">Accueil / Boutique</p>
          <p className="font-script text-[56px] md:text-[64px] leading-none text-noel-goldlight">La Boutique</p>
          <h1 className="mb-3 font-serif font-medium text-[52px] md:text-[64px] leading-tight">de Noël</h1>
          <p className="mx-auto max-w-[560px] text-[17px] font-light leading-relaxed text-noel-cream/85">
            Glosses, lip liners et baumes : toute la gamme Rifma à prix de fête, pour vous faire plaisir ou glisser sous le sapin.
          </p>
        </div>
      </section>

      {/* Collections */}
      <section className="py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              ...collections.map((c) => ({ ...c, onClick: () => handleCollectionClick(c.id), cta: 'Découvrir' })),
              ...(bodyCareProducts.length > 0
                ? [{
                    id: 'body-care',
                    name: bodyCareHero.title,
                    subtitle: bodyCareHero.subtitle,
                    description: bodyCareHero.description,
                    image: bodyCareHero.image,
                    tag: bodyCareHero.tag,
                    onClick: scrollToBodyCare,
                    cta: 'Découvrir la nouveauté',
                  }]
                : []),
            ].map((collection) => (
              <button
                key={collection.id}
                onClick={collection.onClick}
                aria-pressed={selectedCollection === collection.id}
                className={`group text-left rounded-[18px] overflow-hidden bg-noel-wine border transition-colors duration-300 ${
                  selectedCollection === collection.id ? 'border-noel-gold' : 'border-noel-gold/20 hover:border-noel-gold/60'
                }`}
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={collection.image}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-noel-wine via-noel-wine/20 to-transparent" />
                  <span className="absolute top-4 left-4 px-3 py-1 bg-noel-velvet text-white rounded-full text-xs tracking-wider">
                    {collection.tag}
                  </span>
                </div>
                <div className="p-6 pt-2 text-center">
                  <h3 className="font-serif text-[26px] font-medium">{collection.name}</h3>
                  <p className="text-xs tracking-[0.2em] uppercase text-noel-gold mb-3">{collection.subtitle}</p>
                  <p className="text-noel-cream/75 text-sm font-light leading-relaxed mb-4">{collection.description}</p>
                  <span className="inline-flex items-center gap-2 text-sm text-noel-goldlight">
                    {collection.cta}
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Glosses (toutes collections ou collection choisie) */}
      <section ref={productsSectionRef} className="py-16 border-t border-noel-gold/20 scroll-mt-[var(--header-h)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-between items-end gap-4 mb-8 pb-4 border-b border-noel-gold/25">
            <div>
              {selectedCollection !== 'all' && (
                <button
                  onClick={() => setSelectedCollection('all')}
                  className="text-sm text-noel-cream/60 hover:text-noel-goldlight transition-colors"
                >
                  ← Tous les produits
                </button>
              )}
              <h2 className="font-serif font-medium text-[32px] md:text-[38px]">
                {selectedCollection === 'all' ? 'Nos Soins & Glosses' : selectedCollection}
              </h2>
            </div>
            <p className="text-noel-cream/70 text-sm">
              {products.length} produit{products.length > 1 ? 's' : ''}
            </p>
          </div>
          {products.length === 0 ? (
            <p className="text-center py-16 text-noel-cream/70">Aucun produit trouvé dans cette collection</p>
          ) : (
            renderGrid(products)
          )}
        </div>
      </section>

      {lipBalms.length > 0 && (
        <section className="py-16 bg-noel-wine">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionTitle
              kicker="Douceur & Hydratation"
              title="Lip Balms"
              text="Des baumes nourrissants pour des lèvres douces et parfaitement hydratées"
            />
            {renderGrid(lipBalms)}
          </div>
        </section>
      )}

      {bodyCareProducts.length > 0 && (
        <section ref={bodyCareSectionRef} className="py-20 scroll-mt-[var(--header-h)]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionTitle
              kicker="Éclat & Hydratation"
              title="Notre Huile Scintillante"
              text="Une formule unique qui enveloppe votre corps d'un voile lumineux et d'une hydratation intense"
            />
            {renderGrid(bodyCareProducts)}
          </div>
        </section>
      )}

      {lipLiners.length > 0 && (
        <section ref={lipLinersSectionRef} className="py-16 bg-noel-wine scroll-mt-[var(--header-h)]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionTitle
              kicker="Précision & Élégance"
              title="Lips Liners"
              text="Des contours précis pour des lèvres parfaitement définies"
            />
            {renderGrid(lipLiners)}
          </div>
        </section>
      )}

      {/* Bandeau panier */}
      <section className="bg-noel-cream text-noel-wine">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-9 flex flex-wrap justify-between items-center gap-5">
          <div>
            <p className="font-script text-[40px] leading-tight">Un petit plus sous le sapin</p>
            <p className="text-base font-light text-[#5a2a32]">Composez votre panier et faites-vous plaisir pour les fêtes.</p>
          </div>
          <button
            onClick={() => setIsCartOpen(true)}
            className="inline-flex items-center min-h-[50px] px-8 rounded-full bg-noel-velvet text-white font-medium hover:bg-noel-red transition-colors duration-300"
          >
            Voir mon panier
          </button>
        </div>
      </section>
    </div>
  );
}
