import { Link } from 'react-router-dom';
import { Clock, MapPin, Phone } from 'lucide-react';
import { NAV_ITEMS, SALON_CONTACT, SOCIAL_LINKS } from '../../data/navigation';

function InstagramIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-4 w-4"
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-4 w-4"
      aria-hidden="true"
    >
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-espresso text-cream">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Columna 1: Marca */}
          <div>
            <Link to="/" className="inline-flex flex-col leading-none">
              <span className="text-[10px] font-medium uppercase tracking-[0.34em] text-blush">
                Salón
              </span>
              <span className="font-serif text-3xl font-medium italic text-white">
                Alessia
              </span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-cream/75">
              Un espacio pensado para realzar tu belleza natural con calma, dedicación y atención personalizada.
            </p>
          </div>

          {/* Columna 2: Explora */}
          <div>
            <h3 className="font-serif text-lg font-medium text-white">Explora</h3>
            <ul className="mt-4 space-y-2.5">
              {NAV_ITEMS.map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className="text-sm text-cream/75 transition-colors hover:text-gold"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Columna 3: Visítanos */}
          <div>
            <h3 className="font-serif text-lg font-medium text-white">Visítanos</h3>
            <ul className="mt-4 space-y-3 text-sm text-cream/75">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                <span>{SALON_CONTACT.address}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                <span>{SALON_CONTACT.hours}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-gold" />
                <span>{SALON_CONTACT.phoneDisplay}</span>
              </li>
            </ul>
          </div>

          {/* Columna 4: Síguenos */}
          <div>
            <h3 className="font-serif text-lg font-medium text-white">Síguenos</h3>
            <p className="mt-4 text-sm text-cream/75">
              Descubre inspiración, resultados y novedades de nuestro salón.
            </p>
            <div className="mt-4 flex items-center gap-3">
              <a
                href={SOCIAL_LINKS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram de Salón Alessia"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-cream/25 text-cream transition-all hover:border-gold hover:bg-gold hover:text-espresso"
              >
                <InstagramIcon />
              </a>
              <a
                href={SOCIAL_LINKS.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook de Salón Alessia"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-cream/25 text-cream transition-all hover:border-gold hover:bg-gold hover:text-espresso"
              >
                <FacebookIcon />
              </a>
            </div>
          </div>
        </div>

        {/* Barra inferior */}
        <div className="mt-12 border-t border-cream/15 pt-6 text-center text-xs text-cream/60">
          <p>© {currentYear} Salón Alessia. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
}