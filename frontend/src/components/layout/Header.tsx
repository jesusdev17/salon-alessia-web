import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Calendar, Menu, X } from 'lucide-react';
import { NAV_ITEMS } from '../../data/navigation';
import { Button } from '../ui/Button';

export function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const closeMenu = () => setIsMobileMenuOpen(false);

  return (
    <header className="sticky top-0 z-40 border-b border-blush/40 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        {/* Logo tipográfico */}
        <Link
          to="/"
          onClick={closeMenu}
          className="flex flex-col leading-none text-espresso transition-opacity hover:opacity-80"
        >
          <span className="text-[10px] font-medium uppercase tracking-[0.34em] text-mauve">
            Salón
          </span>
          <span className="font-serif text-2xl font-medium italic tracking-tight text-espresso">
            Alessia
          </span>
        </Link>

        {/* Navegación Desktop */}
        <nav className="hidden items-center gap-7 md:flex" aria-label="Navegación principal">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `text-sm font-medium transition-colors duration-200 ${
                  isActive
                    ? 'text-mauve underline decoration-gold underline-offset-8'
                    : 'text-espresso/80 hover:text-mauve'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Botón CTA Desktop */}
        <div className="hidden md:block">
          <Button to="/reservaciones" size="sm" variant="primary">
            <Calendar className="h-4 w-4" />
            Reservar cita
          </Button>
        </div>

        {/* Botón Menú Móvil */}
        <button
          type="button"
          onClick={() => setIsMobileMenuOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-full p-2 text-espresso transition-colors hover:bg-cream md:hidden"
          aria-label={isMobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={isMobileMenuOpen}
        >
          {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Menú desplegable Móvil */}
      {isMobileMenuOpen && (
        <div className="border-t border-blush/30 bg-white px-4 pb-6 pt-4 shadow-soft md:hidden">
          <nav className="flex flex-col space-y-3" aria-label="Navegación móvil">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={closeMenu}
                className={({ isActive }) =>
                  `rounded-xl px-4 py-2.5 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-cream text-mauve'
                      : 'text-espresso/85 hover:bg-cream/60 hover:text-mauve'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <div className="pt-2">
              <Button
                to="/reservaciones"
                variant="primary"
                className="w-full"
                onClick={closeMenu}
              >
                <Calendar className="h-4 w-4" />
                Reservar cita
              </Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}