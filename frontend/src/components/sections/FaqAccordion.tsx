import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import type { FaqItem } from '../../types/salon';

interface FaqAccordionProps {
  items: FaqItem[];
}

export function FaqAccordion({ items }: FaqAccordionProps) {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);

  const toggle = (id: string) => {
    setOpenId((current) => (current === id ? null : id));
  };

  return (
    <div className="space-y-3.5">
      {items.map((item) => {
        const isOpen = openId === item.id;
        return (
          <div
            key={item.id}
            className="overflow-hidden rounded-2xl border border-blush/45 bg-white shadow-soft"
          >
            <button
              type="button"
              onClick={() => toggle(item.id)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition-colors hover:bg-cream/40"
            >
              <span className="font-serif text-lg font-medium text-espresso">
                {item.question}
              </span>
              <ChevronDown
                className={`h-5 w-5 shrink-0 text-mauve transition-transform duration-200 ${
                  isOpen ? 'rotate-180' : ''
                }`}
              />
            </button>
            {isOpen && (
              <div className="border-t border-blush/30 px-6 pb-5 pt-4 text-sm leading-relaxed text-espresso/80">
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}