import type { TeamMember } from '../../data/valuesAndTeam';
import { SectionHeading } from '../ui/SectionHeading';

interface TeamSectionProps {
  members: TeamMember[];
}

export function TeamSection({ members }: TeamSectionProps) {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Nuestro equipo"
          title="Profesionales dedicadas a tu estilo"
          description="Un equipo cercano que combina técnica, sensibilidad estética y calidez."
        />

        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {members.map((member) => (
            <article
              key={member.id}
              className="overflow-hidden rounded-3xl border border-blush/40 bg-cream/40 shadow-soft"
            >
              <div className="aspect-[4/4] overflow-hidden bg-cream">
                <img
                  src={member.image}
                  alt={member.name}
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
              </div>
              <div className="p-6">
                <h3 className="font-serif text-xl font-medium text-espresso">{member.name}</h3>
                <p className="mt-0.5 text-xs font-medium uppercase tracking-[0.14em] text-mauve">
                  {member.role}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-espresso/75">{member.bio}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}