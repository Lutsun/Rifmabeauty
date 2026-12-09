import { Menu, X, Gift } from 'lucide-react';
import { useState } from 'react';
import CartIcon from '../components/CartIcon';
import Logo from './Logo';
import { NOEL } from '../noel';

interface HeaderProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

type NavItem = { id: string; label: string; anchor?: string };

const navItems: NavItem[] = [
  { id: 'home', label: 'Accueil' },
  { id: 'shop', label: 'Boutique' },
  { id: 'home', label: 'Collection Noël', anchor: 'collection-noel' },
  { id: 'about', label: 'Our Story' },
  { id: 'contact', label: 'Contact' },
];

export default function Header({ currentPage, onNavigate }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const go = (item: NavItem) => {
    setIsMenuOpen(false);
    if (item.anchor) {
      const scrollToAnchor = () =>
        document.getElementById(item.anchor!)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      if (currentPage === item.id) {
        scrollToAnchor();
      } else {
        onNavigate(item.id);
        setTimeout(scrollToAnchor, 250);
      }
      return;
    }
    onNavigate(item.id);
  };

  const isActive = (item: NavItem) => !item.anchor && currentPage === item.id;

  return (
    <>
      <header className="fixed top-0 w-full z-50 bg-noel-deep border-b border-noel-gold/30 shadow-xl">
        {/* Bandeau promo de Noël */}
        <div className="h-9 bg-noel-top border-b border-noel-gold/30 flex items-center justify-center gap-3 px-4 text-[13px] sm:text-sm tracking-wide text-noel-cream">
          <Gift className="w-4 h-4 text-noel-gold flex-shrink-0" aria-hidden="true" />
          <p className="truncate">
            <span className="hidden sm:inline">Les offres de Noël sont arrivées — </span>
            jusqu’à <strong className="text-noel-goldlight font-medium">{NOEL.maxDiscountLabel}</strong>
            <span className="hidden md:inline text-noel-cream/50 mx-3">|</span>
            <span className="hidden md:inline">Offres valables {NOEL.periodLabel}</span>
          </p>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              aria-label="Rifma Beauty, accueil"
              className="transition-transform duration-300 hover:scale-105"
            >
              <Logo size={54} className="mx-2" />
            </button>

            <nav aria-label="Navigation principale" className="hidden md:flex items-center gap-8 lg:gap-10">
              {navItems.map((item) => (
                <button
                  key={item.label}
                  onClick={() => go(item)}
                  aria-current={isActive(item) ? 'page' : undefined}
                  className={`
                    relative text-[15px] tracking-wide pb-1 transition-colors duration-300
                    ${isActive(item) ? 'text-white' : 'text-noel-goldlight hover:text-white'}
                    after:absolute after:bottom-0 after:left-0 after:w-full after:h-px after:bg-noel-gold
                    after:transition-transform after:duration-300
                    ${isActive(item) ? 'after:scale-x-100' : 'after:scale-x-0 hover:after:scale-x-100'}
                  `}
                >
                  {item.label}
                </button>
              ))}
            </nav>

            <div className="flex items-center gap-4">
              <CartIcon />
              <button
                className="md:hidden w-11 h-11 -mr-2 flex items-center justify-center text-noel-cream hover:text-white transition-colors"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                aria-label={isMenuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
                aria-expanded={isMenuOpen}
              >
                {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Menu mobile */}
      <div className={`fixed inset-0 z-40 md:hidden transition-all duration-500 ease-out ${isMenuOpen ? 'visible' : 'invisible'}`}>
        <div
          className={`absolute inset-0 bg-black/60 transition-opacity duration-500 ${isMenuOpen ? 'opacity-100' : 'opacity-0'}`}
          onClick={() => setIsMenuOpen(false)}
        />
        <div
          className={`
            absolute top-0 right-0 h-full w-72 bg-noel-deep shadow-2xl border-l border-noel-gold/30
            transform transition-transform duration-500 ease-out
            ${isMenuOpen ? 'translate-x-0' : 'translate-x-full'}
          `}
        >
          <nav aria-label="Navigation mobile" className="p-8 pt-36 space-y-6">
            {navItems.map((item) => (
              <button
                key={item.label}
                onClick={() => go(item)}
                className={`
                  block w-full text-left font-serif text-2xl pb-2 border-b transition-colors duration-200
                  ${isActive(item) ? 'text-white border-noel-gold/60' : 'text-noel-goldlight hover:text-white border-noel-gold/20'}
                `}
              >
                {item.label}
              </button>
            ))}
          </nav>
        </div>
      </div>
    </>
  );
}
