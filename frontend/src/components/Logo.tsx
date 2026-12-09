// Logo Rifma Beauty en code : monogramme « RB » rose et signature manuscrite.
// `size` = hauteur du monogramme en pixels ; tout le reste est proportionnel.

interface LogoProps {
  size?: number;
  /** Fond noir arrondi, comme le logo d'origine. */
  boxed?: boolean;
  className?: string;
}

export default function Logo({ size = 56, boxed = false, className = '' }: LogoProps) {
  return (
    <span
      role="img"
      aria-label="Rifma Beauty Cosmetics"
      className={`relative inline-flex items-center justify-center select-none ${
        boxed ? 'bg-black rounded-lg' : ''
      } ${className}`}
      style={{
        height: size,
        padding: boxed ? `${size * 0.18}px ${size * 0.4}px` : undefined,
        boxSizing: 'content-box',
      }}
    >
      <span
        aria-hidden="true"
        className="font-didone font-black text-noel-pink leading-none"
        style={{ fontSize: size * 1.12, letterSpacing: '-0.02em', lineHeight: 1 }}
      >
        RB
      </span>
      <span
        aria-hidden="true"
        className="absolute left-1/2 top-1/2 font-script text-white whitespace-nowrap"
        style={{
          fontSize: size * 0.29,
          transform: 'translate(-50%, -46%)',
          textShadow: '0 1px 2px rgba(0,0,0,0.55)',
        }}
      >
        Rifma beauty cosmetics
      </span>
    </span>
  );
}
