interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  light?: boolean;
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'center',
  light = false,
  className = '',
}: SectionHeadingProps) {
  const alignClass = align === 'center' ? 'text-center mx-auto' : 'text-left';

  return (
    <div className={`max-w-2xl ${alignClass} ${className}`}>
      {eyebrow && (
        <p
          className={`mb-2 text-[11px] font-medium uppercase tracking-[0.2em] ${
            light ? 'text-cream/80' : 'text-mauve'
          }`}
        >
          {eyebrow}
        </p>
      )}
      <h2
        className={`font-serif text-3xl font-medium tracking-tight md:text-4xl ${
          light ? 'text-white' : 'text-espresso'
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-3 text-sm leading-relaxed md:text-base ${
            light ? 'text-cream/90' : 'text-espresso/75'
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}