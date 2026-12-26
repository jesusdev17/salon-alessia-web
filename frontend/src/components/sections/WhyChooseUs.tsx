import { Award, Clock, Heart, Sparkles } from 'lucide-react';
import type { ValueItem } from '../../types/salon';
import { SectionHeading } from '../ui/SectionHeading';

interface WhyChooseUsProps {
  items: ValueItem[];
}

function ValueIcon({ icon }: { icon: ValueItem['icon'] }) {
  switch (icon) {
    case 'heart':
      return <Heart className="h-5 w-5 text-mauve" />;
    case 'sparkles':
      return <Sparkles className="h-5 w-5 text-mauve" />;
    case 'award':
      return <Award className="h-5 w-5 text-mauve" />;
    case 'clock':
      return <Clock className="h-5 w-5 text-mauve" />;
  }
}

export function WhyChooseUs({ items }: WhyChooseUsProps) {
  return (
    <section className="bg-cream py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="La experiencia Alessia"
          title="Por qué elegirnos"
          description="Cuidamos cada etapa de tu visita para que disfrutes un resultado armónico y duradero."
        />

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item) => (
            <div
              key={item.id}
              className="rounded-3xl border border-blush/40 bg-white p-7 shadow-soft"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-cream">
                <ValueIcon icon={item.icon} />
              </div>
              <h3 className="mt-5 font-serif text-xl font-medium text-espresso">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-espresso/75">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}