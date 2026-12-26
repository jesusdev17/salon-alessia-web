import { ArrowRight, MessageCircle, Star } from 'lucide-react';
import { TESTIMONIALS, VALUES_AND_BENEFITS } from '../../data/valuesAndTeam';
import { getGeneralWhatsAppUrl } from '../../utils/whatsapp';
import { HeroSection } from '../../components/sections/HeroSection';
import { FeaturedServices } from '../../components/sections/FeaturedServices';
import { WhyChooseUs } from '../../components/sections/WhyChooseUs';
import { SectionHeading } from '../../components/ui/SectionHeading';
import { Button } from '../../components/ui/Button';

const GALLERY_ITEMS = [
  { title: 'Color & Luz', image: '/images/gallery/gallery-1.jpg' },
  { title: 'Manicure Editorial', image: '/images/gallery/gallery-2.jpg' },
  { title: 'Detalles del Salón', image: '/images/gallery/gallery-3.jpg' },
  { title: 'Acabados Naturales', image: '/images/gallery/gallery-4.jpg' },
];

export function HomePage() {
  return (
    <>
      <HeroSection />
      <FeaturedServices />

      {/* Sobre el salón */}
      <section className="bg-cream py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div className="overflow-hidden rounded-3xl border border-blush/40 shadow-soft">
            <img
              src="/images/about/salon-interior.jpg"
              alt="El arte de cuidarte en Salón Alessia"
              className="aspect-[4/3] h-full w-full object-cover"
              loading="lazy"
            />
          </div>
          <div>
            <SectionHeading
              align="left"
              eyebrow="Sobre el salón"
              title="El arte de cuidarte"
              description="En Salón Alessia creemos que la belleza se disfruta sin prisas. Combinamos técnicas precisas, productos respetuosos y un entorno cálido para que cada visita sea un respiro."
            />
            <div className="mt-7">
              <Button to="/nosotros" variant="outline" size="lg">
                Conócenos
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Galería */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Galería"
            title="Belleza en los detalles"
            description="Un vistazo a nuestros acabados y a la atmósfera de nuestro espacio."
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {GALLERY_ITEMS.map((item) => (
              <div
                key={item.title}
                className="group relative aspect-square overflow-hidden rounded-3xl bg-cream shadow-soft"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-espresso/80 via-espresso/30 to-transparent p-5">
                  <p className="font-serif text-lg text-white">{item.title}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <WhyChooseUs items={VALUES_AND_BENEFITS} />

      {/* Testimonios */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Testimonios"
            title="Quienes nos visitan"
            description="Experiencias reales de clientas que confían en nuestro cuidado."
          />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {TESTIMONIALS.map((item) => (
              <article
                key={item.id}
                className="flex flex-col justify-between rounded-3xl border border-blush/40 bg-cream/50 p-7 shadow-soft"
              >
                <div>
                  <div className="flex gap-1 text-gold" aria-label={`${item.rating} de 5 estrellas`}>
                    {Array.from({ length: item.rating }).map((_, idx) => (
                      <Star key={idx} className="h-4 w-4 fill-gold" />
                    ))}
                  </div>
                  <p className="mt-4 font-serif text-lg italic leading-relaxed text-espresso">
                    “{item.quote}”
                  </p>
                </div>
                <p className="mt-6 text-xs font-medium uppercase tracking-[0.16em] text-mauve">
                  {item.author}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="bg-mauve py-16 text-white">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-6 px-4 text-center sm:px-6 md:flex-row md:text-left lg:px-8">
          <div>
            <h2 className="font-serif text-3xl font-medium sm:text-4xl">Haz espacio para ti.</h2>
            <p className="mt-2 text-sm text-cream/90 sm:text-base">
              Escríbenos por WhatsApp y coordinamos el momento ideal para tu cita.
            </p>
          </div>
          <Button
            href={getGeneralWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            variant="white"
            size="lg"
            className="shrink-0"
          >
            <MessageCircle className="h-4 w-4 text-mauve" />
            Escribir por WhatsApp
          </Button>
        </div>
      </section>
    </>
  );
}