import { useState, useEffect } from 'react';
import { ChevronRight, Sparkles, Truck, Gift, BadgeCheck, Instagram, Heart, Star } from 'lucide-react';
import { apiService, Product } from '../services/apiService';
import { useCart } from '../components/CartContext';
import ProductCard from '../components/ProductCard';
import { Gloss, HollyDivider, SantaHat, Snow } from '../components/noel/Decor';
import { getPromotion } from '../utils/promotion';
import { NOEL } from '../noel';

interface HomeProps {
  onNavigate: (page: string, productId?: string) => void;
}

const perks = [
  { icon: Sparkles, title: 'Offres exclusives', sub: `Jusqu’à ${NOEL.maxDiscountLabel} pour Noël` },
  { icon: Truck, title: 'Livraison rapide', sub: 'Rapide et sécurisée' },
  { icon: Gift, title: 'Paquet cadeau', sub: 'Emballage festif offert' },
  { icon: BadgeCheck, title: '100 % Rifma', sub: 'Produits authentiques' },
];

const giftIdeas = [
  { tag: 'Pour briller', name: 'Glosses', desc: 'Candy, Luscious Red, Magic Red, Mocha, Miss Lady…' },
  { tag: 'Pour dessiner', name: 'Lip Liners', desc: 'Purple Me, Dark Brown, Red ish' },
  { tag: 'Pour chouchouter', name: 'Lip Balms', desc: 'Vanilla et Pink Sugar, en beurre de baume' },
];

const IMG = 'https://ucliznuennmgiyjsxgrk.supabase.co/storage/v1/object/public/images';

const newCollections = [
  { id: 'Khairyatou', name: 'Khairyatou', description: 'L\'élégance et la douceur pour des lèvres sublimes', image: `${IMG}/image7.JPG`, icon: Heart, tag: 'Nouvelle Collection' },
  { id: 'Koursoumel', name: 'Koursoumel', description: 'Des teintes intenses et vibrantes pour un regard captivant', image: `${IMG}/image5.JPG`, icon: Star, tag: 'Nouvelle Collection' },
  { id: 'Our Regulars', name: 'Our Regulars', description: 'Les incontournables pour une routine beauté parfaite', image: `${IMG}/image8.JPG`, icon: Sparkles, tag: 'Collection Iconique' },
];

const heroGlosses = [
  { color: '#b3001b', rot: -8 },
  { color: '#c98b68', rot: 0 },
  { color: '#e8606a', rot: 8 },
];

/** Avant le 24 : compte jusqu'à l'ouverture. Pendant : jusqu'à la fin. Après : rien. */
function useCountdown(start: Date, end: Date) {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 30_000);
    return () => clearInterval(t);
  }, []);
  const phase: 'before' | 'live' | 'over' =
    now < start.getTime() ? 'before' : now < end.getTime() ? 'live' : 'over';
  const target = phase === 'before' ? start : end;
  let ms = Math.max(0, target.getTime() - now);
  const days = Math.floor(ms / 864e5); ms -= days * 864e5;
  const hours = Math.floor(ms / 36e5); ms -= hours * 36e5;
  const minutes = Math.floor(ms / 6e4);
  return { days, hours, minutes, phase };
}

const pad = (n: number) => String(n).padStart(2, '0');

export default function Home({ onNavigate }: HomeProps) {
  const [christmasProducts, setChristmasProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useCart();
  const countdown = useCountdown(NOEL.startDate, NOEL.endDate);

  useEffect(() => {
    (async () => {
      try {
        const all = await apiService.getAllProducts();
        const promos = all
          .filter((p) => p.inStock && getPromotion(p))
          .sort((a, b) => (getPromotion(b)?.discount ?? 0) - (getPromotion(a)?.discount ?? 0));
        // Sans promo en base, on montre les produits mis en avant.
        const list = promos.length > 0 ? promos : all.filter((p) => p.featured);
        setChristmasProducts(list.slice(0, 8));
      } catch (err) {
        console.error('Error fetching Christmas products:', err);
        setChristmasProducts([]);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const scrollToCollection = () =>
    document.getElementById('collection-noel')?.scrollIntoView({ behavior: 'smooth', block: 'start' });

  return (
    <div className="text-noel-cream bg-noel-deep">
      {/* Hero */}
      <section className="relative overflow-hidden bg-[radial-gradient(ellipse_at_70%_40%,#9a1a2e_0%,#6e0f1c_45%,#4a0812_100%)]">
        <Snow className="opacity-55" />
        <div className="relative max-w-7xl mx-auto px-5 sm:px-8 pt-12 pb-20 md:pt-16 md:pb-24 flex flex-wrap items-center gap-10">
          <div className="flex-[1_1_440px] min-w-0">
            <SantaHat className="block w-24 md:w-[120px] -mb-4 -ml-1.5" />
            <p className="font-script text-6xl md:text-[76px] leading-none text-noel-goldlight">Santa with</p>
            <h1 className="mb-5 font-serif font-medium text-[56px] md:text-[84px] leading-none text-noel-cream">
              Rifma Beauty
            </h1>
            <HollyDivider className="max-w-[420px] mb-6" />
            <div className="inline-flex items-baseline gap-3 border-[1.5px] border-noel-gold rounded-full px-7 md:px-9 py-2.5 mb-5">
              <span className="font-serif italic text-2xl md:text-[30px]">Jusqu’à</span>
              <span className="font-serif font-bold text-5xl md:text-[64px] leading-none text-noel-goldlight">
                {NOEL.maxDiscountLabel}
              </span>
            </div>
            <p className="mb-8 text-[17px] font-light leading-relaxed text-noel-cream/85 max-w-[440px]">
              Vos glosses, lip liners et baumes préférés habillés pour les fêtes. Offres valables {NOEL.periodLabel},
              dans la limite des stocks.
            </p>
            <button
              onClick={scrollToCollection}
              className="group inline-flex items-center gap-2.5 bg-noel-blush text-noel-wine rounded-full px-8 py-4 font-serif text-[21px] font-semibold hover:bg-white transition-colors duration-300"
            >
              Découvrir la collection Noël
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
            </button>
          </div>

          {/* Glosses sur le paquet cadeau */}
          <div className="flex-[1_1_520px] min-w-0 flex flex-col items-center" aria-hidden="true">
            <div className="relative z-10 flex items-end gap-5 md:gap-7 -mb-10">
              {heroGlosses.map((g) => (
                <div
                  key={g.color}
                  className="w-16 h-[220px] md:w-[92px] md:h-[316px] drop-shadow-[0_18px_18px_rgba(0,0,0,0.35)]"
                  style={{ transform: `rotate(${g.rot}deg)` }}
                >
                  <Gloss color={g.color} className="w-full h-full" />
                </div>
              ))}
            </div>
            <div className="relative w-full max-w-[460px] h-44 md:h-[210px] bg-[#8f1426] rounded-md shadow-[0_30px_60px_rgba(0,0,0,0.45)]">
              <div className="absolute inset-x-0 top-0 h-10 bg-[#a3182d] rounded-t-md border-t-[10px] border-noel-ivory" />
              <div className="absolute inset-y-0 left-[calc(50%-14px)] w-7 bg-noel-red" />
              <div className="absolute left-1/2 top-[76px] md:top-[92px] -translate-x-1/2 w-[62px] h-[62px] rounded-full bg-[#e9d3a3] text-noel-wine flex items-center justify-center font-serif font-bold text-2xl shadow-md">
                RB
              </div>
              <p className="absolute bottom-3.5 inset-x-0 text-center font-serif tracking-[0.3em] text-[15px] text-noel-goldlight">
                RIFMA BEAUTY
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Avantages */}
      <section className="bg-noel-cream text-noel-deep">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-6 grid grid-cols-2 lg:grid-cols-4 gap-5">
          {perks.map(({ icon: Icon, title, sub }) => (
            <div key={title} className="flex items-center gap-3.5 lg:justify-center">
              <span className="w-11 h-11 flex-shrink-0 rounded-full border border-[#c9a35c] flex items-center justify-center text-noel-velvet">
                <Icon className="w-5 h-5" aria-hidden="true" />
              </span>
              <span className="font-serif text-[19px] leading-tight font-semibold">
                {title}
                <span className="block font-sans text-[13px] font-normal text-[#7a3a44]">{sub}</span>
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Collection de Noël */}
      <section id="collection-noel" className="relative bg-noel-wine py-20 md:py-24 overflow-hidden scroll-mt-[var(--header-h)]">
        <Snow className="opacity-30" />
        <div className="relative max-w-7xl mx-auto px-5 sm:px-8">
          <div className="text-center mb-12">
            <h2 className="font-serif font-medium text-[42px] md:text-[56px] leading-tight">
              <span className="font-script text-noel-goldlight text-[52px] md:text-[66px]">La</span> Collection de Noël
            </h2>
            <p className="mt-2 text-[17px] font-light text-noel-cream/85">Des teintes festives pour une saison éclatante</p>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[0, 1, 2, 3].map((i) => (
                <div key={i} className="h-[460px] rounded-[18px] bg-noel-ivory/10 animate-pulse" />
              ))}
            </div>
          ) : christmasProducts.length === 0 ? (
            <p className="text-center text-noel-cream/80">
              La collection arrive très bientôt.{' '}
              <button onClick={() => onNavigate('shop')} className="underline text-noel-goldlight">Voir la boutique</button>
            </p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {christmasProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onProductClick={(id) => onNavigate('product', id)}
                  onAddToCart={() => addToCart(product)}
                />
              ))}
            </div>
          )}

          <div className="text-center mt-11">
            <button
              onClick={() => onNavigate('shop')}
              className="inline-block border-[1.5px] border-noel-gold text-noel-goldlight rounded-full px-8 py-3.5 text-[15px] tracking-[0.1em] uppercase hover:bg-noel-gold hover:text-noel-deep transition-colors duration-300"
            >
              Voir toute la collection
            </button>
          </div>
        </div>
      </section>

      {/* Compte à rebours */}
      {countdown.phase !== 'over' && (
        <section className="bg-noel-deep border-y border-noel-gold/30">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 py-11 flex flex-wrap items-center justify-between gap-7">
            <div className="flex-[1_1_320px]">
              <p className="font-script text-[36px] md:text-[40px] leading-tight text-noel-goldlight">
                {countdown.phase === 'before' ? 'Le traîneau arrive bientôt' : 'Vite, le traîneau part bientôt'}
              </p>
              <p className="mt-1 text-base font-light text-noel-cream/85">
                {countdown.phase === 'before'
                  ? 'Les prix de Noël commencent le 24 décembre.'
                  : 'Les prix de Noël se terminent le 31 décembre à minuit.'}
              </p>
            </div>
            <div
              role="timer"
              aria-label={countdown.phase === 'before' ? 'Temps restant avant le début des offres' : 'Temps restant avant la fin des offres'} className="flex gap-3.5">
              {[
                { v: countdown.days, l: 'Jours' },
                { v: countdown.hours, l: 'Heures' },
                { v: countdown.minutes, l: 'Minutes' },
              ].map((c) => (
                <div key={c.l} className="w-[86px] py-3.5 text-center border border-noel-gold/55 rounded-xl bg-white/[0.04]">
                  <div className="font-serif text-[40px] font-semibold leading-none">{pad(c.v)}</div>
                  <div className="mt-1.5 text-xs tracking-[0.12em] uppercase text-noel-gold">{c.l}</div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Nos collections (photos) */}
      <section className="bg-noel-deep py-20 md:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="text-center mb-12">
            <p className="text-xs tracking-[0.2em] uppercase text-noel-gold">Découvrez nos</p>
            <h2 className="mt-2 font-serif font-medium text-[38px] md:text-[46px]">Nouvelles Collections</h2>
            <p className="mt-2 text-noel-cream/80 font-light">Des créations exclusives pour sublimer vos lèvres avec élégance</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {newCollections.map(({ id, name, description, image, icon: Icon, tag }) => (
              <button key={id} onClick={() => onNavigate('shop')} className="group text-left">
                <div className="relative overflow-hidden rounded-[18px] mb-4 border border-noel-gold/25">
                  <img
                    src={image}
                    alt={name}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-80 object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-noel-deep/80 via-transparent to-transparent" />
                  <span className="absolute top-4 left-4 px-3 py-1 bg-noel-velvet text-white rounded-full text-xs tracking-wider">
                    {tag}
                  </span>
                  <span className="absolute bottom-4 left-4 flex items-center gap-2 text-sm">
                    <Icon className="w-4 h-4 text-noel-goldlight" aria-hidden="true" /> {name}
                  </span>
                </div>
                <h3 className="font-serif text-[26px] font-medium group-hover:text-noel-goldlight transition-colors">{name}</h3>
                <p className="text-noel-cream/75 text-sm font-light leading-relaxed">{description}</p>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Idées cadeaux */}
      <section className="bg-noel-cream text-[#3a0a12] py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <h2 className="mb-9 text-center font-serif font-medium text-[38px] md:text-[46px] text-noel-wine">
            Idées cadeaux par catégorie
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {giftIdeas.map((c) => (
              <button
                key={c.name}
                onClick={() => onNavigate('shop')}
                className="group text-left bg-noel-wine rounded-[18px] px-8 py-9 text-noel-cream min-h-[150px] hover:bg-noel-velvet transition-colors duration-300"
              >
                <p className="text-xs tracking-[0.16em] uppercase text-noel-gold">{c.tag}</p>
                <p className="mt-2 mb-2.5 font-serif text-[34px] font-medium">{c.name}</p>
                <p className="text-[15px] font-light text-noel-cream/85 max-w-[230px]">{c.desc}</p>
                <span className="inline-flex mt-4 text-sm text-noel-goldlight border-b border-noel-gold pb-0.5">
                  Offrir <span className="ml-1 group-hover:translate-x-1 transition-transform">→</span>
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* L'Excellence en Héritage (photo) */}
      <section className="relative py-28 md:py-32 overflow-hidden">
        <img
          src={`${IMG}/image2.JPG`}
          alt=""
          loading="lazy"
          decoding="async"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-noel-deep/70" />
        <div className="relative max-w-4xl mx-auto px-5 text-center space-y-7">
          <h2 className="font-serif font-medium text-[38px] md:text-[52px] leading-tight">L'Excellence en Héritage</h2>
          <p className="text-lg md:text-xl font-light text-noel-cream/90 leading-relaxed max-w-2xl mx-auto">
            RIFMA BEAUTY incarne le raffinement absolu dans l'univers de la beauté. Chaque produit est une œuvre d'art
            créée pour révéler votre éclat naturel.
          </p>
          <button
            onClick={() => onNavigate('about')}
            className="inline-flex items-center gap-2 border-[1.5px] border-noel-gold text-noel-goldlight rounded-full px-8 py-3.5 text-[15px] tracking-[0.1em] uppercase hover:bg-noel-gold hover:text-noel-deep transition-colors duration-300"
          >
            Notre histoire <ChevronRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </section>

      {/* Instagram */}
      <section className="relative bg-[radial-gradient(ellipse_at_30%_50%,#9a1a2e_0%,#6e0f1c_60%)] py-20 overflow-hidden">
        <Snow className="opacity-35" />
        <div className="relative max-w-3xl mx-auto px-5 text-center">
          <p className="font-script text-5xl md:text-[54px] text-noel-goldlight">Ho ho ho…</p>
          <h2 className="mb-3 font-serif font-medium text-[34px] md:text-[44px] leading-tight">Suivez nos surprises de Noël</h2>
          <p className="mb-7 text-base font-light text-noel-cream/85">
            Nouvelles teintes, offres flash et coulisses : tout se passe sur notre Instagram.
          </p>
          <a
            href="https://www.instagram.com/rifma_beauty/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 min-h-[50px] rounded-full bg-noel-blush text-noel-wine px-8 text-[15px] font-medium hover:bg-white transition-colors duration-300"
          >
            <Instagram className="w-5 h-5" aria-hidden="true" />
            @rifma_beauty
          </a>
        </div>
      </section>
    </div>
  );
}
