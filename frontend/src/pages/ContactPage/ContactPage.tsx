import { useState, type FormEvent } from 'react';
import { Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { SALON_CONTACT, SOCIAL_LINKS } from '../../data/navigation';
import { getContactWhatsAppUrl } from '../../utils/whatsapp';
import { SectionHeading } from '../../components/ui/SectionHeading';
import { LocationMap } from '../../components/sections/LocationMap';
import { Button } from '../../components/ui/Button';

export function ContactPage() {
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!message.trim()) {
      setError('Escribe tu consulta antes de preparar el mensaje.');
      return;
    }
    setError(null);
    const url = getContactWhatsAppUrl({ name, message });
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <section className="bg-cream py-16">
      <div className="mx-auto max-w-7xl space-y-12 px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Contacto"
          title="Estamos para atenderte"
          description="Visítanos, revisa nuestros horarios o envíanos una consulta directa por WhatsApp."
        />

        <div className="grid gap-8 lg:grid-cols-2">
          {/* Visítanos */}
          <div className="rounded-3xl border border-blush/50 bg-white p-8 shadow-soft">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-mauve">Visítanos</p>
            <h2 className="mt-1 font-serif text-2xl font-medium text-espresso">Salón Alessia</h2>

            <ul className="mt-6 space-y-4 text-sm text-espresso/80">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                <span>{SALON_CONTACT.address}</span>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                <span>{SALON_CONTACT.hours}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-gold" />
                <span>{SALON_CONTACT.phoneDisplay}</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 shrink-0 text-gold" />
                <span>{SALON_CONTACT.email}</span>
              </li>
            </ul>

            <div className="mt-8 flex flex-wrap gap-3">
              <Button
                href={SOCIAL_LINKS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                variant="outline"
                size="sm"
              >
                Instagram
              </Button>
              <Button
                href={SOCIAL_LINKS.facebook}
                target="_blank"
                rel="noopener noreferrer"
                variant="outline"
                size="sm"
              >
                Facebook
              </Button>
            </div>
          </div>

          {/* Formulario */}
          <form
            onSubmit={handleSubmit}
            className="space-y-5 rounded-3xl border border-blush/50 bg-white p-8 shadow-soft"
            noValidate
          >
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-mauve">
              Mensaje directo
            </p>
            <h2 className="font-serif text-2xl font-medium text-espresso">Envíanos una consulta</h2>

            {error && (
              <div className="rounded-2xl border border-mauve/40 bg-blush/25 px-4 py-3 text-sm text-espresso">
                {error}
              </div>
            )}

            <div>
              <label htmlFor="contact-name" className="block text-sm font-medium text-espresso">
                Tu nombre
              </label>
              <input
                id="contact-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Ej. Andrea López"
                className="mt-1.5 w-full rounded-xl border border-blush/70 bg-cream/30 px-4 py-3 text-sm text-espresso focus:border-mauve focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="contact-message" className="block text-sm font-medium text-espresso">
                Mensaje *
              </label>
              <textarea
                id="contact-message"
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Cuéntanos en qué podemos ayudarte..."
                className="mt-1.5 w-full rounded-xl border border-blush/70 bg-cream/30 px-4 py-3 text-sm text-espresso focus:border-mauve focus:bg-white focus:outline-none"
              />
            </div>

            <Button type="submit" variant="primary" size="lg">
              <MessageCircle className="h-4 w-4" />
              Preparar mensaje
            </Button>
          </form>
        </div>

        <LocationMap />
      </div>
    </section>
  );
}