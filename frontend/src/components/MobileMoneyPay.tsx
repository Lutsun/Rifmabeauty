import { useState } from 'react';
import { Check, Copy, ExternalLink, Phone, MessageCircle } from 'lucide-react';

/**
 * Paiement Mobile Money « manuel » (sans compte marchand) :
 * le client copie le numéro et le montant, ouvre son application Wave
 * ou Orange Money (Max it / #144#) et envoie l'argent lui-même.
 */

export const PAY_NUMBER = '787171010';
export const PAY_NUMBER_DISPLAY = '78 717 10 10';
const WHATSAPP = '221787171010';

const ua = typeof navigator !== 'undefined' ? navigator.userAgent : '';
const isAndroid = /Android/i.test(ua);
const isIOS = /iPhone|iPad|iPod/i.test(ua);
const isMobile = isAndroid || isIOS;

// Pages officielles des applications : elles affichent « Ouvrir » si l'app est installée.
const WAVE_APP = isIOS
  ? 'https://apps.apple.com/sn/app/wave-mobile-money/id1523884528'
  : 'https://play.google.com/store/apps/details?id=com.wave.personal';
const MAXIT_APP = isIOS
  ? 'https://apps.apple.com/sn/app/orange-max-it-s%C3%A9n%C3%A9gal/id1039327980'
  : 'https://play.google.com/store/apps/details?id=com.orange.myorange.osn';

function useCopy() {
  const [copied, setCopied] = useState<string | null>(null);
  const copy = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const t = document.createElement('textarea');
      t.value = text;
      document.body.appendChild(t);
      t.select();
      document.execCommand('copy');
      t.remove();
    }
    setCopied(key);
    window.setTimeout(() => setCopied((c) => (c === key ? null : c)), 1800);
  };
  return { copied, copy };
}

interface Props {
  amount: number;
  orderNumber?: string;
}

export default function MobileMoneyPay({ amount, orderNumber }: Props) {
  const { copied, copy } = useCopy();
  const amountLabel = `${amount.toLocaleString('fr-FR')} FCFA`;

  const chip =
    'inline-flex items-center justify-center gap-1.5 min-h-[40px] px-3.5 rounded-full text-xs font-medium transition-colors duration-200';

  const CopyBtn = ({ id, text, label }: { id: string; text: string; label: string }) => (
    <button
      type="button"
      onClick={() => copy(id, text)}
      className={`${chip} border border-noel-gold/40 text-noel-goldlight hover:bg-white/5`}
    >
      {copied === id ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
      {copied === id ? 'Copié' : label}
    </button>
  );

  const whatsappText = encodeURIComponent(
    `Bonjour Rifma Beauty, voici mon reçu de paiement${orderNumber ? ` pour la commande ${orderNumber}` : ''} (${amountLabel}).`
  );

  return (
    <div className="space-y-4">
      <div className="flex items-baseline justify-between gap-3 flex-wrap">
        <p className="text-sm text-noel-cream/80">
          Montant à envoyer : <span className="font-serif text-xl font-semibold text-noel-goldlight">{amountLabel}</span>
        </p>
        <CopyBtn id="amount" text={String(amount)} label="Copier le montant" />
      </div>

      <div className="grid sm:grid-cols-2 gap-3">
        {/* Wave */}
        <div className="bg-noel-night/50 border border-noel-gold/25 rounded-2xl p-4 flex flex-col gap-3">
          <div className="flex items-center gap-3">
            <img src="/paiement/wave.png" alt="Wave" width={44} height={44} className="w-11 h-11 rounded-xl shadow-md" />
            <div className="text-sm leading-tight">
              <span className="block text-xs text-noel-cream/70">Wave</span>
              <span className="font-medium tracking-wide">{PAY_NUMBER_DISPLAY}</span>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            {isMobile && (
              <a
                href={WAVE_APP}
                target="_blank"
                rel="noopener noreferrer"
                className={`${chip} bg-[#1dc8ff] text-black hover:brightness-110`}
              >
                <ExternalLink className="w-3.5 h-3.5" />
                Payer avec Wave
              </a>
            )}
            <CopyBtn id="wave" text={PAY_NUMBER} label="Copier le numéro" />
          </div>
        </div>

        {/* Orange Money */}
        <div className="bg-noel-night/50 border border-noel-gold/25 rounded-2xl p-4 flex flex-col gap-3">
          <div className="flex items-center gap-3">
            <img src="/paiement/orange-money.png" alt="Orange Money" width={44} height={44} className="w-11 h-11 rounded-xl shadow-md" />
            <div className="text-sm leading-tight">
              <span className="block text-xs text-noel-cream/70">Orange Money</span>
              <span className="font-medium tracking-wide">{PAY_NUMBER_DISPLAY}</span>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            {isAndroid && (
              <a href="tel:%23144%23" className={`${chip} bg-[#ff7900] text-black hover:brightness-110`}>
                <Phone className="w-3.5 h-3.5" />
                Composer #144#
              </a>
            )}
            {isMobile && (
              <a
                href={MAXIT_APP}
                target="_blank"
                rel="noopener noreferrer"
                className={`${chip} ${isAndroid ? 'border border-[#ff7900]/70 text-[#ffb070] hover:bg-white/5' : 'bg-[#ff7900] text-black hover:brightness-110'}`}
              >
                <ExternalLink className="w-3.5 h-3.5" />
                Ouvrir Max it
              </a>
            )}
            <CopyBtn id="om" text={PAY_NUMBER} label="Copier le numéro" />
          </div>
          {!isAndroid && (
            <p className="text-xs text-noel-cream/60">Ou composez <span className="font-medium text-noel-cream/85">#144#</span> depuis votre téléphone.</p>
          )}
        </div>
      </div>

      <ol className="text-xs text-noel-cream/70 space-y-1 list-decimal list-inside">
        <li>Ouvrez Wave ou Orange Money et envoyez {amountLabel} au {PAY_NUMBER_DISPLAY}.</li>
        <li>Envoyez la capture de votre reçu par WhatsApp pour que nous validions votre commande.</li>
      </ol>

      {orderNumber && (
        <a
          href={`https://wa.me/${WHATSAPP}?text=${whatsappText}`}
          target="_blank"
          rel="noopener noreferrer"
          className={`${chip} w-full min-h-[46px] bg-[#25D366] text-black text-sm hover:brightness-110`}
        >
          <MessageCircle className="w-4 h-4" />
          Envoyer mon reçu sur WhatsApp
        </a>
      )}
    </div>
  );
}
