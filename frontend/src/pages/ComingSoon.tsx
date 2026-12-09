import { useEffect, useState } from 'react';
import { createClient } from '@supabase/supabase-js';
import { Instagram } from 'lucide-react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSnapchat, faTiktok } from '@fortawesome/free-brands-svg-icons';
import Logo from '../components/Logo';
import { Snow, HollyDivider, SantaHat, Gloss } from '../components/noel/Decor';
import { NOEL } from '../noel';

// Page de fermeture temporaire : compte à rebours jusqu'à l'ouverture des offres de Noël.
// Elle s'affiche tant que la date NOEL.startDate n'est pas atteinte (voir isSiteClosed).

const supabase = createClient(
  'https://ucliznuennmgiyjsxgrk.supabase.co',
  'sb_publishable_Ktuw5fw2JkAr_DnJVWzo1w_aR920Fk8'
);

const socials = [
  { href: 'https://www.instagram.com/rifma_beauty/', label: 'Instagram', icon: <Instagram className="w-5 h-5" /> },
  { href: 'https://www.snapchat.com/add/rifma_beauty', label: 'Snapchat', icon: <FontAwesomeIcon icon={faSnapchat} className="w-5 h-5" /> },
  { href: 'https://www.tiktok.com/@rifma.beauty', label: 'TikTok', icon: <FontAwesomeIcon icon={faTiktok} className="w-5 h-5" /> },
];

function useCountdown(target: Date) {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);
  let ms = Math.max(0, target.getTime() - now);
  const days = Math.floor(ms / 864e5); ms -= days * 864e5;
  const hours = Math.floor(ms / 36e5); ms -= hours * 36e5;
  const minutes = Math.floor(ms / 6e4); ms -= minutes * 6e4;
  const seconds = Math.floor(ms / 1000);
  return { days, hours, minutes, seconds, done: target.getTime() <= now };
}

const pad = (n: number) => String(n).padStart(2, '0');

export default function ComingSoon() {
  const { days, hours, minutes, seconds, done } = useCountdown(NOEL.startDate);
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  // À l'heure pile, on recharge : le site s'ouvre tout seul.
  useEffect(() => {
    if (done) window.location.reload();
  }, [done]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes('@')) {
      setMessage('Adresse email invalide.');
      return;
    }
    setLoading(true);
    const { error } = await supabase.from('customers').insert([{ email }]);
    if (error) {
      setMessage(error.code === '23505' ? 'Vous êtes déjà sur la liste ✨' : 'Une erreur est survenue, réessayez.');
    } else {
      setMessage('Vous êtes sur la liste VIP ✨ On vous prévient dès l’ouverture.');
      setEmail('');
    }
    setLoading(false);
  };

  const units = [
    { value: days, label: days > 1 ? 'Jours' : 'Jour' },
    { value: hours, label: 'Heures' },
    { value: minutes, label: 'Minutes' },
    { value: seconds, label: 'Secondes' },
  ];

  return (
    <div className="relative min-h-screen overflow-hidden text-noel-cream bg-[radial-gradient(ellipse_at_50%_30%,#9a1a2e_0%,#6e0f1c_45%,#3a0610_100%)]">
      <Snow />

      {/* Glosses décoratifs sur les côtés (grands écrans) */}
      <div aria-hidden="true" className="hidden lg:flex absolute left-[6%] bottom-0 gap-3 items-end opacity-90">
        <Gloss color="#c4142c" className="w-14 -rotate-6" />
        <Gloss color="#f4a7c8" className="w-12 rotate-3 translate-y-6" />
      </div>
      <div aria-hidden="true" className="hidden lg:flex absolute right-[6%] bottom-0 gap-3 items-end opacity-90">
        <Gloss color="#d8b26e" className="w-12 -rotate-3 translate-y-6" />
        <Gloss color="#8f1426" className="w-14 rotate-6" />
      </div>

      <main className="relative z-10 max-w-3xl mx-auto px-5 pt-10 pb-12 flex flex-col items-center text-center min-h-screen">
        <div className="relative">
          <SantaHat className="absolute -top-7 -left-6 w-16 -rotate-[18deg] z-10" />
          <Logo size={64} boxed />
        </div>

        <p className="mt-10 text-[11px] tracking-[0.45em] uppercase text-noel-gold">Fermeture temporaire</p>

        <h1 className="mt-4 leading-none">
          <span className="block font-script text-5xl sm:text-6xl text-noel-goldlight">Santa with</span>
          <span className="block font-serif text-5xl sm:text-7xl font-semibold tracking-wide mt-1">Rifma Beauty</span>
        </h1>

        <p className="mt-6 max-w-xl text-base sm:text-lg text-noel-cream/80 font-light leading-relaxed">
          Le Père Noël emballe vos glosses préférés 🎁 Notre boutique rouvre le{' '}
          <span className="text-noel-goldlight font-normal">24 décembre</span> avec des offres jusqu’à{' '}
          <span className="text-noel-goldlight font-normal">{NOEL.maxDiscountLabel}</span>, {NOEL.periodLabel}.
        </p>

        {/* Compte à rebours */}
        <div className="mt-10 grid grid-cols-4 gap-2.5 sm:gap-4 w-full max-w-lg" role="timer" aria-label="Temps restant avant l’ouverture">
          {units.map((u) => (
            <div key={u.label} className="rounded-2xl bg-noel-night/55 border border-noel-gold/35 py-4 sm:py-5 shadow-[0_10px_30px_rgba(0,0,0,0.25)]">
              <div className="font-serif text-4xl sm:text-6xl font-semibold text-noel-goldlight tabular-nums leading-none">
                {pad(u.value)}
              </div>
              <div className="mt-2 text-[10px] sm:text-xs tracking-[0.25em] uppercase text-noel-cream/65">{u.label}</div>
            </div>
          ))}
        </div>

        <HollyDivider className="w-full max-w-sm mt-12" />

        {/* Liste VIP */}
        <section className="mt-10 w-full max-w-md rounded-3xl bg-noel-ivory text-noel-wine p-6 sm:p-8 shadow-2xl">
          <h2 className="font-serif text-2xl sm:text-3xl font-semibold">Rejoignez la liste VIP</h2>
          <p className="mt-2 text-sm text-noel-muted">
            Soyez la première informée de l’ouverture et de nos offres de Noël.
          </p>
          <form onSubmit={handleSubmit} className="mt-5 flex flex-col sm:flex-row gap-3">
            <label htmlFor="vip-email" className="sr-only">Votre adresse email</label>
            <input
              id="vip-email"
              type="email"
              required
              autoComplete="email"
              placeholder="Votre adresse email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-1 min-h-[48px] px-4 rounded-full bg-white border border-noel-blush text-sm text-noel-wine placeholder:text-noel-muted/70 outline-none focus:border-noel-red"
            />
            <button
              type="submit"
              disabled={loading}
              className="min-h-[48px] px-6 rounded-full bg-noel-red text-white text-sm font-medium tracking-wider hover:bg-noel-velvet transition-colors disabled:opacity-60"
            >
              {loading ? '…' : 'Je m’inscris'}
            </button>
          </form>
          {message && <p className="mt-4 text-sm text-noel-red" role="status">{message}</p>}
        </section>

        {/* Réseaux */}
        <div className="mt-10 flex items-center gap-3">
          {socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={s.label}
              className="w-11 h-11 rounded-full border border-noel-gold/45 flex items-center justify-center text-noel-goldlight hover:bg-white/10 transition-colors"
            >
              {s.icon}
            </a>
          ))}
        </div>
        <p className="mt-3 text-xs text-noel-cream/60">Suivez les coulisses de la collection sur nos réseaux.</p>

        <p className="mt-auto pt-10 text-[11px] tracking-[0.2em] uppercase text-noel-cream/45">
          © {new Date().getFullYear()} Rifma Beauty Cosmetics
        </p>
      </main>
    </div>
  );
}
