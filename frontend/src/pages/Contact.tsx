import { Mail,Phone, Instagram, Loader2, CheckCircle, XCircle, Send, User, MessageSquare } from 'lucide-react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSnapchat, faTiktok } from '@fortawesome/free-brands-svg-icons';
import { useState } from 'react';
import { HollyDivider, Snow } from '../components/noel/Decor';

// URL de base de l'API
const API_BASE_URL = import.meta.env.VITE_API_URL || 'https://api.rifmabeauty.com';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<{ type: 'success' | 'error', message: string } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      const response = await fetch(`${API_BASE_URL}/api/contact`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      console.log('📡 Réponse HTTP:', response.status, response.statusText);
      
      const data = await response.json();
      console.log('📡 Données reçues:', data);

      if (data.success) {
        setSubmitStatus({ 
          type: 'success', 
          message: 'Message envoyé avec succès! Nous vous répondrons rapidement.' 
        });
        setFormData({ name: '', email: '', phone: '', message: '' });
      } else {
        setSubmitStatus({ 
          type: 'error', 
          message: data.message || 'Erreur lors de l\'envoi du message' 
        });
      }
    } catch (error) {
      console.error('🔥 Erreur fetch:', error);
      setSubmitStatus({ 
        type: 'error', 
        message: 'Erreur de connexion. Veuillez réessayer plus tard.'
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const field =
    'w-full px-4 py-3 bg-white/[0.06] border border-noel-gold/35 rounded-xl text-noel-cream placeholder:text-noel-cream/40 ' +
    'focus:border-noel-gold focus:outline-none focus:ring-2 focus:ring-noel-gold/25 transition-colors disabled:opacity-60';
  const label = 'flex items-center gap-2 text-sm text-noel-cream/85 mb-2';

  const socials = [
    { href: 'https://www.instagram.com/rifma_beauty/', label: 'Instagram', icon: <Instagram className="w-5 h-5" /> },
    { href: 'https://www.snapchat.com/add/rifma_beauty', label: 'Snapchat', icon: <FontAwesomeIcon icon={faSnapchat} className="w-5 h-5" /> },
    { href: 'https://www.tiktok.com/@rifma.beauty', label: 'TikTok', icon: <FontAwesomeIcon icon={faTiktok} className="w-5 h-5" /> },
  ];

  return (
    <div className="min-h-screen bg-noel-deep text-noel-cream">
      {/* Hero (photo + voile rouge) */}
      <section className="relative overflow-hidden">
        <img
          src="https://ucliznuennmgiyjsxgrk.supabase.co/storage/v1/object/public/images/RBhome3.JPG"
          alt=""
          className="absolute inset-0 w-full h-full object-cover"
          style={{ objectPosition: 'center 46%' }}
        />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_30%,rgba(154,26,46,0.72)_0%,rgba(110,15,28,0.84)_55%,rgba(74,8,18,0.95)_100%)]" />
        <Snow className="opacity-50" />
        <div className="relative max-w-4xl mx-auto px-5 text-center pt-24 pb-28">
          <p className="mb-2.5 text-[13px] tracking-[0.22em] uppercase text-noel-cream/75">Prêt à vous servir</p>
          <p className="font-script text-[60px] md:text-[76px] leading-none text-noel-goldlight">Contactez-nous</p>
          <p className="mt-4 mb-6 mx-auto max-w-2xl text-lg md:text-xl font-light text-noel-cream/90 leading-relaxed">
            Une question ? Un projet ? Notre équipe est à votre écoute pour vous offrir une expérience unique
          </p>
          <HollyDivider className="max-w-[300px] mx-auto" />
        </div>
      </section>

      <section className="py-20 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="font-serif font-medium text-[38px] md:text-[46px]">
              Entrons en <span className="font-script text-noel-goldlight text-[48px] md:text-[56px]">contact</span>
            </h2>
            <p className="mt-2 text-noel-cream/80 font-light max-w-2xl mx-auto">
              Que vous ayez une question sur nos produits ou simplement envie de partager votre expérience, nous sommes là pour vous
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
            {/* Formulaire */}
            <div className="order-2 lg:order-1">
              <div className="bg-noel-wine p-7 md:p-10 rounded-3xl border border-noel-gold/25 shadow-[0_30px_60px_rgba(0,0,0,0.3)]">
                <h3 className="font-serif text-[28px] font-medium mb-6 flex items-center gap-3">
                  <Send className="w-5 h-5 text-noel-gold" aria-hidden="true" />
                  Envoyez-nous un message
                </h3>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="name" className={label}>
                        <User className="w-4 h-4 text-noel-gold" aria-hidden="true" />
                        Nom complet *
                      </label>
                      <input
                        id="name"
                        type="text"
                        autoComplete="name"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className={field}
                        placeholder="Sophie Diop"
                        required
                        disabled={isSubmitting}
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className={label}>
                        <Mail className="w-4 h-4 text-noel-gold" aria-hidden="true" />
                        Email *
                      </label>
                      <input
                        id="email"
                        type="email"
                        autoComplete="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className={field}
                        placeholder="sophie@email.com"
                        required
                        disabled={isSubmitting}
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="phone" className={label}>
                      <Phone className="w-4 h-4 text-noel-gold" aria-hidden="true" />
                      Téléphone
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      autoComplete="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className={field}
                      placeholder="+221 78 717 10 10"
                      disabled={isSubmitting}
                    />
                  </div>

                  <div>
                    <label htmlFor="message" className={label}>
                      <MessageSquare className="w-4 h-4 text-noel-gold" aria-hidden="true" />
                      Message *
                    </label>
                    <textarea
                      id="message"
                      rows={5}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className={`${field} resize-none`}
                      placeholder="Votre message..."
                      required
                      disabled={isSubmitting}
                    />
                  </div>

                  {submitStatus && (
                    <div
                      role="status"
                      className={`p-4 rounded-xl flex items-start gap-3 border ${
                        submitStatus.type === 'success'
                          ? 'bg-noel-gold/15 text-noel-goldlight border-noel-gold/50'
                          : 'bg-noel-red/20 text-white border-noel-red/60'
                      }`}
                    >
                      {submitStatus.type === 'success' ? (
                        <CheckCircle className="w-5 h-5 flex-shrink-0 mt-0.5" aria-hidden="true" />
                      ) : (
                        <XCircle className="w-5 h-5 flex-shrink-0 mt-0.5" aria-hidden="true" />
                      )}
                      <span className="text-sm">{submitStatus.message}</span>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full min-h-[54px] rounded-full bg-noel-blush text-noel-wine hover:bg-white transition-colors duration-300 disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2.5 font-serif text-xl font-semibold"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin" aria-hidden="true" />
                        Envoi en cours...
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" aria-hidden="true" />
                        Envoyer le message
                      </>
                    )}
                  </button>
                </form>
              </div>
            </div>

            {/* Photo + réseaux */}
            <div className="order-1 lg:order-2 space-y-8">
              <div className="relative rounded-3xl overflow-hidden border border-noel-gold/30 shadow-2xl h-64 md:h-80">
                <img
                  src="https://ucliznuennmgiyjsxgrk.supabase.co/storage/v1/object/public/images/RBhome2.JPG"
                  alt="RIFMA Beauty Shooting"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-noel-deep/80 via-transparent to-transparent" />
                <p className="absolute bottom-4 left-5 right-5 font-script text-3xl text-noel-goldlight">Notre univers, votre beauté</p>
              </div>

              <div className="relative overflow-hidden bg-noel-night border border-noel-gold/25 p-8 rounded-3xl text-center">
                <Snow className="opacity-25" />
                <div className="relative">
                  <h3 className="font-serif text-[28px] font-medium mb-3">Suivez notre univers</h3>
                  <p className="text-noel-cream/75 text-sm font-light mb-6">
                    Plongez dans l'univers RIFMA BEAUTY et découvrez nos coulisses
                  </p>
                  <div className="flex justify-center gap-4">
                    {socials.map((s) => (
                      <a
                        key={s.label}
                        href={s.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={s.label}
                        className="w-12 h-12 rounded-full border border-noel-gold/50 text-noel-goldlight hover:bg-noel-gold hover:text-noel-deep flex items-center justify-center transition-colors duration-300"
                      >
                        {s.icon}
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
