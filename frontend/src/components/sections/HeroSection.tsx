import { ArrowRight, Calendar } from 'lucide-react';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';

export function HeroSection() {
  return (
    <section className="relative overflow-hidden border-b border-blush/35 bg-cream">
      <div className="grid grid-cols-1 items-center lg:grid-cols-12">
        {/* Columna izquierda: alineada al contenedor del Header */}
        <div className="px-4 py-14 sm:px-8 lg:col-span-6 lg:py-24 lg:pl-[max(2rem,calc((100vw-80rem)/2+2rem))] lg:pr-12">
          <div className="max-w-xl">
            <Badge variant="outline" className="mb-5">
              Salón de belleza &amp; bienestar
            </Badge>
            <h1 className="font-serif text-4xl font-medium leading-[1.12] tracking-tight text-espresso sm:text-5xl lg:text-6xl">
              Belleza que se <span className="italic text-mauve">siente tuya.</span>
            </h1>
            <p className="mt-5 text-base leading-relaxed text-espresso/80">
              Un refugio diseñado para cuidar tu cabello, tus manos y tu piel en un ambiente sereno,
              con atención personalizada y cita previa.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Button to="/reservaciones" variant="primary" size="lg">
                <Calendar className="h-4 w-4" />
                Reservar cita
              </Button>
              <Button to="/servicios" variant="outline" size="lg">
                Explorar servicios
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>

        {/* Columna derecha: fotografía a sangre hasta el borde derecho */}
        <div className="relative h-[380px] w-full sm:h-[480px] lg:col-span-6 lg:h-[600px]">
          <img
            src="/images/hero/salon-hero.jpg"
            alt="Interior de Salón Alessia"
            className="h-full w-full object-cover"
          />
          <div className="absolute bottom-6 left-6 rounded-2xl border border-blush/50 bg-white/95 px-5 py-3.5 shadow-soft backdrop-blur-sm">
            <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-mauve">
              El espacio Alessia
            </p>
            <p className="mt-0.5 font-serif text-base italic text-espresso">
              Calma, luz natural y detalle
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}