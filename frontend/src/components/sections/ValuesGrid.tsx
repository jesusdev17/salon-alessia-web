import { Award, Clock, Heart, Sparkles } from 'lucide-react';
import type { ValueItem } from '../../types/salon';

interface ValuesGridProps {
  values: ValueItem[];
}

export function ValuesGrid({ values }: ValuesGridProps) {
  const icons = {
    heart: Heart,
    sparkles: Sparkles,
    award: Award,
    clock: Clock,
  };

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {values.map((value) => {
        const Icon = icons[value.icon];
        return (
          <div
            key={value.id}
            className="rounded-2xl border border-blush/40 bg-cream/60 p-6 text-center"
          >
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-white text-mauve shadow-soft">
              <Icon className="h-5 w-5" />
            </div>
            <h3 className="mt-4 font-serif text-lg font-medium text-espresso">{value.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-espresso/75">{value.description}</p>
          </div>
        );
      })}
    </div>
  );
}