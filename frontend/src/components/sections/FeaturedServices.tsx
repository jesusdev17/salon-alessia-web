import { ArrowRight } from 'lucide-react';
import { SERVICES } from '../../data/services';
import { SectionHeading } from '../ui/SectionHeading';
import { ServiceCard } from './ServiceCard';
import { Button } from '../ui/Button';

export function FeaturedServices() {
  const featured = SERVICES.filter((service) => service.featured).slice(0, 3);

  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Servicios destacados"
          title="Rituales pensados para ti"
          description="Selección de nuestros tratamientos más solicitados, con precios referenciales y atención dedicada."
        />

        <div className="mt-12 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {featured.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>

        <div className="mt-12 text-center">
          <Button to="/servicios" variant="outline" size="lg">
            Ver todos los servicios
            <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </section>
  );
}