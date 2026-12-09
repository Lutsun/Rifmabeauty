import { Instagram } from 'lucide-react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSnapchat, faTiktok } from '@fortawesome/free-brands-svg-icons';
import Logo from './Logo';

interface FooterProps {
  onNavigate: (page: string) => void;
}

const links = [
  { id: 'home', label: 'Accueil' },
  { id: 'shop', label: 'Boutique' },
  { id: 'about', label: 'Our Story' },
  { id: 'contact', label: 'Contact' },
];

const socials = [
  { href: 'https://www.instagram.com/rifma_beauty/', label: 'Instagram', icon: <Instagram className="w-5 h-5" /> },
  { href: 'https://www.snapchat.com/add/rifma_beauty', label: 'Snapchat', icon: <FontAwesomeIcon icon={faSnapchat} className="w-5 h-5" /> },
  { href: 'https://www.tiktok.com/@rifma.beauty', label: 'TikTok', icon: <FontAwesomeIcon icon={faTiktok} className="w-5 h-5" /> },
];

export default function Footer({ onNavigate }: FooterProps) {
  const handleNavigation = (page: string) => {
    onNavigate(page);
  };

  return (
    <footer className="bg-noel-night text-noel-cream/75 text-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          <div className="md:col-span-2">
            <Logo size={64} boxed className="mb-4" />
            <p className="max-w-sm leading-relaxed">
              L’art de la beauté sublime, pour des lèvres qui brillent toute la saison.
            </p>
          </div>

          <nav aria-label="Liens du pied de page">
            <p className="text-xs tracking-[0.16em] uppercase mb-4 text-noel-gold">Navigation</p>
            <ul className="space-y-2">
              {links.map((l) => (
                <li key={l.id}>
                  <button onClick={() => handleNavigation(l.id)} className="hover:text-noel-goldlight transition-colors duration-300">
                    {l.label}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="text-xs tracking-[0.16em] uppercase mb-4 text-noel-gold">Suivez-nous</p>
            <div className="flex gap-1 -ml-3">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="w-11 h-11 flex items-center justify-center hover:text-noel-goldlight transition-colors duration-300"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-noel-gold/20 mt-10 pt-6 text-center">
          <p className="text-noel-cream/50 text-xs tracking-wide">
            © {new Date().getFullYear()} RIFMA BEAUTY COSMETICS — Joyeuses fêtes
          </p>
        </div>
      </div>
    </footer>
  );
}
