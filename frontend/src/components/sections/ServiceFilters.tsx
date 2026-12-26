import type { ServiceCategory } from '../../types/salon';

interface ServiceFiltersProps {
  categories: ServiceCategory[];
  selectedCategory: ServiceCategory;
  onSelectCategory: (category: ServiceCategory) => void;
}

export function ServiceFilters({
  categories,
  selectedCategory,
  onSelectCategory,
}: ServiceFiltersProps) {
  return (
    <div
      className="flex flex-wrap items-center justify-center gap-2.5"
      role="tablist"
      aria-label="Categorías de servicios"
    >
      {categories.map((category) => {
        const isActive = category === selectedCategory;
        return (
          <button
            key={category}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onSelectCategory(category)}
            className={`rounded-full px-5 py-2.5 text-sm font-medium transition-all duration-200 ${
              isActive
                ? 'bg-mauve text-white shadow-soft'
                : 'border border-blush/60 bg-white text-espresso/80 hover:border-mauve hover:text-mauve'
            }`}
          >
            {category}
          </button>
        );
      })}
    </div>
  );
}