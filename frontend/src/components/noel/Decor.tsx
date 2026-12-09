// Petites illustrations du thème Noël (concept A).

export function Snow({ className = '' }: { className?: string }) {
  return <div aria-hidden="true" className={`noel-snow pointer-events-none absolute inset-0 ${className}`} />;
}

export function Holly({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 56 30" aria-hidden="true" className={className}>
      <path d="M28 15C18 2 4 2 4 10s12 9 24 5zM28 15c10-13 24-13 24-5s-12 9-24 5z" fill="#c4142c" stroke="#e8455a" strokeWidth="1" />
      <path d="M26 16l-8 13M30 16l8 13" stroke="#c4142c" strokeWidth="4" />
      <circle cx="28" cy="15" r="4" fill="#9e0f22" />
    </svg>
  );
}

/** Séparateur : filet doré, nœud rouge, filet doré. */
export function HollyDivider({ className = '' }: { className?: string }) {
  return (
    <div className={`flex items-center gap-3.5 ${className}`} aria-hidden="true">
      <span className="h-px flex-1 bg-noel-gold/60" />
      <Holly className="w-14 h-[30px]" />
      <span className="h-px flex-1 bg-noel-gold/60" />
    </div>
  );
}

export function SantaHat({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 92" aria-hidden="true" className={className}>
      <path d="M14 70C26 30 58 8 92 18c10 3 18 12 20 26-8-6-16-8-22-4 2 10 0 20-4 30z" fill="#c4142c" />
      <path d="M60 20c14-4 28 0 34 8" stroke="#e23a4f" strokeWidth="3" fill="none" opacity=".6" />
      <rect x="6" y="64" width="88" height="20" rx="10" fill="#fbf6ef" />
      <circle cx="110" cy="46" r="10" fill="#fbf6ef" />
    </svg>
  );
}

/** Tube de gloss Rifma, teinte au choix. */
export function Gloss({ color, className = '' }: { color: string; className?: string }) {
  return (
    <svg viewBox="0 0 64 220" aria-hidden="true" className={`block ${className}`}>
      <rect x="6" y="2" width="52" height="78" rx="5" fill="#f6efe3" stroke="#e4d8c4" />
      <rect x="12" y="8" width="6" height="66" rx="3" fill="#fff" opacity=".7" />
      <rect x="9" y="80" width="46" height="6" fill="#e6dccb" />
      <rect x="8" y="86" width="48" height="130" rx="8" fill="#fff" fillOpacity=".25" stroke="#fff" strokeOpacity=".7" strokeWidth="1.5" />
      <rect x="14" y="92" width="36" height="118" rx="4" fill={color} />
      <text
        x="32" y="151" transform="rotate(90 32 151)" textAnchor="middle" dominantBaseline="middle"
        fontFamily="'Cormorant Garamond', serif" fontWeight="700" fontSize="38" fill="#f48cc4"
      >RB</text>
      <rect x="17" y="96" width="4" height="108" rx="2" fill="#fff" opacity=".35" />
    </svg>
  );
}
