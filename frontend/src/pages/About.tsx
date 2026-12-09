import { useState, useEffect } from 'react';
import { ChevronRight, ChevronLeft, Sparkles, Heart, Star } from 'lucide-react';
import { HollyDivider, Snow } from '../components/noel/Decor';
import { NOEL } from '../noel';

interface AboutProps {
  onNavigate: (page: string) => void;
}

export default function About({ onNavigate }: AboutProps) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const carouselImages = [
    {
      url: 'https://ucliznuennmgiyjsxgrk.supabase.co/storage/v1/object/public/images/RBhome1.JPG',
      alt: 'RIFMA Beauty Collection',
      title: 'Collection Signature',
      subtitle: 'L\'élégance à l\'état pur'
    },
    {
      url: 'https://ucliznuennmgiyjsxgrk.supabase.co/storage/v1/object/public/images/RBhome3.JPG',
      alt: 'RIFMA Beauty Lipstick',
      title: 'Couleurs Infinies',
      subtitle: 'Des nuances qui racontent votre histoire'
    },
    {
      url: 'https://ucliznuennmgiyjsxgrk.supabase.co/storage/v1/object/public/images/image3.JPG',
      alt: 'RIFMA Beauty Nature',
      title: 'Beauté Naturelle',
      subtitle: 'La nature révélée'
    },
    {
      url: 'https://ucliznuennmgiyjsxgrk.supabase.co/storage/v1/object/public/images/RBhome2.JPG',
      alt: 'RIFMA Beauty Glamour',
      title: 'Luxe Absolu',
      subtitle: 'Le raffinement à portée de main'
    },
    {
      url: 'https://ucliznuennmgiyjsxgrk.supabase.co/storage/v1/object/public/images/image10.JPG',
      alt: 'RIFMA Beauty Body Care',
      title: 'Soin Corporel',
      subtitle: 'Des rituels de beauté pour une peau sublimée'
    },
    {
      url: 'https://ucliznuennmgiyjsxgrk.supabase.co/storage/v1/object/public/images/image6.JPG',
      alt: 'RIFMA Beauty Liners',
      title: 'L\'art du trait parfait',
      subtitle: 'Des liners qui subliment vos levres avec précision et élégance'
    }
  ];

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isAutoPlaying) {
      interval = setInterval(() => {
        setCurrentSlide((prev) => (prev + 1) % carouselImages.length);
      }, 6000);
    }
    return () => clearInterval(interval);
  }, [isAutoPlaying, carouselImages.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % carouselImages.length);
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 10000);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + carouselImages.length) % carouselImages.length);
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 10000);
  };

  const values = [
    { icon: Sparkles, title: 'Éclat naturel', text: 'Sublimez votre beauté naturelle avec des produits qui révèlent votre meilleur visage.' },
    { icon: Heart, title: 'Douceur', text: 'Des lèvres luxueuses et délicates, des textures qui caressent et protègent.' },
    { icon: Star, title: 'Rituel', text: 'Des moments girly qui font sourire, une routine beauté qui devient un rituel.' },
  ];

  return (
    <div className="min-h-screen bg-noel-deep text-noel-cream">
      {/* Hero */}
      <section className="relative overflow-hidden">
        <img
          src="https://ucliznuennmgiyjsxgrk.supabase.co/storage/v1/object/public/images/image2.JPG"
          alt=""
          className="absolute inset-0 w-full h-full object-cover"
          style={{ objectPosition: 'center 30%' }}
        />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_30%,rgba(154,26,46,0.75)_0%,rgba(110,15,28,0.85)_55%,rgba(74,8,18,0.95)_100%)]" />
        <Snow className="opacity-50" />
        <div className="relative max-w-4xl mx-auto px-5 text-center pt-24 pb-28">
          <p className="mb-2.5 text-[13px] tracking-[0.22em] uppercase text-noel-cream/75">Notre histoire</p>
          <p className="font-script text-[64px] md:text-[80px] leading-none text-noel-goldlight">Our Story</p>
          <h1 className="mt-2.5 mb-5 mx-auto max-w-3xl font-serif font-medium text-[40px] md:text-[56px] leading-tight">
            L’excellence cosmétique au cœur de notre ADN
          </h1>
          <HollyDivider className="max-w-[300px] mx-auto" />
        </div>
      </section>

      {/* Passion */}
      <section className="max-w-6xl mx-auto px-5 sm:px-8 py-20 md:py-24 flex flex-wrap items-center gap-14">
        <div className="flex-[1_1_420px] min-w-0">
          <p className="mb-1.5 text-[13px] tracking-[0.2em] uppercase text-noel-goldlight">Notre Passion</p>
          <h2 className="mb-6 font-serif font-medium text-[38px] md:text-[46px] leading-tight">
            Chaque sourire mérite d’<span className="font-script text-[48px] md:text-[56px] text-noel-goldlight">briller</span>
          </h2>
          <div className="space-y-4 text-[17px] font-light leading-[1.75] text-noel-cream/85">
            <p>
              Chez Rifma Beauty, nous croyons que chaque sourire mérite une touche d’éclat. Nos glosses, liners, baumes
              et huiles sont pensés pour sublimer vos lèvres et révéler votre éclat naturel, tout en ajoutant un petit
              moment de luxe à votre quotidien.
            </p>
            <p>
              Des teintes délicates aux couleurs audacieuses, chaque produit est créé pour accompagner toutes vos envies
              et toutes vos histoires. Avec Rifma Beauty, laissez vos lèvres parler pour vous, tout en douceur et en éclat.
            </p>
            <p>
              Notre engagement envers la qualité et l’élégance se reflète dans chaque détail, du packaging raffiné aux
              textures somptueuses de nos produits.
            </p>
          </div>
        </div>
        <div className="relative flex-[1_1_420px] min-w-0">
          <div className="absolute -inset-3 rounded-[28px] border border-noel-gold/40" aria-hidden="true" />
          <img
            src="https://ucliznuennmgiyjsxgrk.supabase.co/storage/v1/object/public/images/image4.JPG"
            alt="RIFMA BEAUTY"
            loading="lazy"
            decoding="async"
            className="relative w-full aspect-square object-cover rounded-3xl shadow-2xl"
          />
        </div>
      </section>

      {/* Carrousel photo */}
      <section className="w-full overflow-hidden border-y border-noel-gold/30">
        <div className="relative h-[450px] md:h-[550px] lg:h-[650px] w-full">
          {carouselImages.map((image, index) => (
            <div
              key={index}
              className={`absolute inset-0 transition-opacity duration-700 ease-out ${
                index === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0'
              }`}
            >
              <img
                src={image.url}
                alt={image.alt}
                loading={index === 0 ? 'eager' : 'lazy'}
                decoding="async"
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-noel-deep/80 via-noel-deep/30 to-noel-deep/40" />
              <div className="relative z-20 h-full flex items-center justify-center text-center px-4">
                <div className="max-w-3xl mx-auto">
                  <p className="text-noel-goldlight text-sm tracking-[0.3em] uppercase mb-3">RIFMA BEAUTY</p>
                  <h2 className="font-serif font-medium text-4xl md:text-6xl mb-3 drop-shadow-2xl">{image.title}</h2>
                  <p className="text-base md:text-lg text-noel-cream/85 font-light">{image.subtitle}</p>
                </div>
              </div>
            </div>
          ))}

          <button
            onClick={prevSlide}
            aria-label="Image précédente"
            className="absolute left-4 md:left-6 top-1/2 -translate-y-1/2 z-30 w-11 h-11 bg-noel-deep/50 hover:bg-noel-deep/80 rounded-full flex items-center justify-center transition-colors border border-noel-gold/40"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={nextSlide}
            aria-label="Image suivante"
            className="absolute right-4 md:right-6 top-1/2 -translate-y-1/2 z-30 w-11 h-11 bg-noel-deep/50 hover:bg-noel-deep/80 rounded-full flex items-center justify-center transition-colors border border-noel-gold/40"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          <div className="absolute bottom-5 left-1/2 -translate-x-1/2 z-30 flex">
            {carouselImages.map((image, index) => (
              <button
                key={index}
                aria-label={`Afficher : ${image.title}`}
                aria-current={index === currentSlide}
                onClick={() => {
                  setCurrentSlide(index);
                  setIsAutoPlaying(false);
                  setTimeout(() => setIsAutoPlaying(true), 10000);
                }}
                className="h-6 px-1 flex items-center"
              >
                <span
                  className={`block h-1 rounded-full transition-all duration-300 ${
                    index === currentSlide ? 'w-8 bg-noel-gold' : 'w-5 bg-white/40 hover:bg-white/60'
                  }`}
                />
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Valeurs */}
      <section className="bg-noel-cream text-[#5a2a32] py-20">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="text-center mb-11">
            <h2 className="font-serif font-medium text-[38px] md:text-[46px] text-noel-wine">Nos Valeurs</h2>
            <p className="mt-1.5 text-[17px] font-light">Des principes qui guident chacune de nos créations</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {values.map(({ icon: Icon, title, text }) => (
              <div key={title} className="bg-[#fffaf3] rounded-[18px] px-7 py-9 text-center border border-[#e3cfa8]">
                <span className="inline-flex w-14 h-14 rounded-full border border-[#e3cfa8] items-center justify-center text-noel-wine mb-3.5">
                  <Icon className="w-6 h-6" aria-hidden="true" />
                </span>
                <h3 className="mb-2.5 font-serif font-semibold text-[26px] text-noel-wine">{title}</h3>
                <p className="text-base font-light leading-relaxed">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Engagement */}
      <section className="relative overflow-hidden">
        <img
          src="https://ucliznuennmgiyjsxgrk.supabase.co/storage/v1/object/public/images/image6.JPG"
          alt=""
          loading="lazy"
          decoding="async"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-noel-deep/75" />
      <div className="relative max-w-3xl mx-auto px-5 text-center py-24 md:py-32">
        <h2 className="mb-4 font-serif font-medium text-[38px] md:text-[46px]">Notre Engagement</h2>
        <p className="mb-8 text-[17px] font-light leading-[1.75] text-noel-cream/85">
          Nous nous engageons à créer des produits respectueux de votre peau et de l’environnement. Nos formules sont
          testées dermatologiquement et nos emballages sont conçus dans une démarche éco-responsable.
        </p>
        <ul className="flex flex-wrap justify-center gap-3.5">
          {['Éco-responsable', 'Cruelty Free', 'Haute Qualité'].map((b) => (
            <li key={b} className="inline-flex items-center gap-2 min-h-[44px] px-5 rounded-full border border-noel-gold/55 text-[15px]">
              <span className="text-noel-gold" aria-hidden="true">✦</span> {b}
            </li>
          ))}
        </ul>
      </div>
      </section>

      {/* Joyeuses fêtes */}
      <section className="relative overflow-hidden bg-noel-wine py-20">
        <Snow className="opacity-35" />
        <div className="relative max-w-3xl mx-auto px-5 text-center">
          <p className="font-script text-[52px] md:text-[60px] leading-tight text-noel-goldlight">Joyeuses fêtes</p>
          <h2 className="mt-1.5 mb-3.5 font-serif font-medium text-[34px] md:text-[42px] leading-tight">
            Cette saison, offrez un peu d’éclat
          </h2>
          <p className="mb-7 text-[17px] font-light leading-relaxed text-noel-cream/85">
            Toute l’équipe Rifma Beauty vous souhaite de belles fêtes. Retrouvez nos teintes préférées à prix doux
            {NOEL.periodLabel}.
          </p>
          <button
            onClick={() => onNavigate('shop')}
            className="inline-flex items-center min-h-[52px] px-9 rounded-full bg-noel-blush text-noel-wine font-serif text-xl font-semibold hover:bg-white transition-colors duration-300"
          >
            Découvrir la collection Noël
          </button>
        </div>
      </section>
    </div>
  );
}
