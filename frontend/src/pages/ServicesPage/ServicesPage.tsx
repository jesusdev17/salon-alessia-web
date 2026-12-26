import { useMemo, useState } from 'react';
import { FAQ_ITEMS } from '../../data/faq';
import { SERVICE_CATEGORIES, SERVICES } from '../../data/services';
import type { ServiceCategory } from '../../types/salon';
import { SectionHeading } from '../../components/ui/SectionHeading';
import { ServiceFilters } from '../../components/sections/ServiceFilters';
import { ServiceCard } from '../../components/sections/ServiceCard';
import { FaqAccordion } from '../../components/sections/FaqAccordion';

export function ServicesPage() {
  const [selectedCategory, setSelectedCategory] = useState<ServiceCategory>('Todos');

  const filteredServices = useMemo(() => {
    if (selectedCategory === 'Todos') return SERVICES;
    return SERVICES.filter((service) => service.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <>
      <section className="border-b border-blush/35 bg-cream py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Catálogo"
            title="Servicios & Tarifas Referenciales"
            description="Explora nuestras categorías y consulta disponibilidad directamente por WhatsApp."
          />
          <div className="mt-10">
            <ServiceFilters
              categories={SERVICE_CATEGORIES}
              selectedCategory={selectedCategory}
              onSelectCategory={setSelectedCategory}
            />
          </div>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="mb-8 text-sm text-espresso/70">
            Mostrando <span className="font-medium text-espresso">{filteredServices.length}</span>{' '}
            {filteredServices.length === 1 ? 'servicio' : 'servicios'}
          </p>

          <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {filteredServices.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-cream py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Preguntas frecuentes"
            title="Resolvemos tus dudas"
            description="Información práctica antes de coordinar tu visita."
          />
          <div className="mt-10">
            <FaqAccordion items={FAQ_ITEMS} />
          </div>
        </div>
      </section>
    </>
  );
}