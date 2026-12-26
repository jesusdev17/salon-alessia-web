import { MessageCircle } from 'lucide-react';
import { TEAM_MEMBERS, VALUES_AND_BENEFITS } from '../../data/valuesAndTeam';
import { getGeneralWhatsAppUrl } from '../../utils/whatsapp';
import { SectionHeading } from '../../components/ui/SectionHeading';
import { ValuesGrid } from '../../components/sections/ValuesGrid';
import { TeamSection } from '../../components/sections/TeamSection';
import { Button } from '../../components/ui/Button';

export function NosotrosPage() {
  return (
    <>
      {/* Intro */}
      <section className="border-b border-blush/35 bg-cream py-16">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <SectionHeading
              align="left"
              eyebrow="Nuestra esencia"
              title="Conoce Salón Alessia"
              description="Nacimos con el propósito de ofrecer un salón donde la técnica estética se une a un trato humano, pausado y de confianza."
            />
          </div>
          <div className="overflow-hidden rounded-3xl border border-blush/40 shadow-soft">
            <img
              src="/images/about/salon-intro.jpg"
              alt="Espacio de Salón Alessia"
              className="aspect-[16/10] w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Historia y Filosofía */}
      <section className="bg-white py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 md:grid-cols-2 lg:px-8">
          <div className="rounded-3xl border border-blush/40 bg-cream/40 p-8">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-mauve">Historia</p>
            <h2 className="mt-2 font-serif text-2xl font-medium text-espresso">
              Un sueño construido con detalle
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-espresso/80">
              Salón Alessia comenzó como un proyecto íntimo enfocado en brindar asesoría honesta y
              acabados impecables. Con el tiempo, nuestra comunidad creció gracias a la recomendación
              de clientas que valoran la puntualidad, la higiene y la calidez.
            </p>
          </div>

          <div className="rounded-3xl border border-blush/40 bg-cream/40 p-8">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-mauve">Filosofía</p>
            <h2 className="mt-2 font-serif text-2xl font-medium text-espresso">
              Realzar sin transformar en exceso
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-espresso/80">
              Creemos en el cuidado consciente: elegir tonos y cortes que armonicen con tus rasgos,
              protegiendo siempre la salud de tu cabello y tu piel a largo plazo.
            </p>
          </div>
        </div>

        {/* Misión y Visión */}
        <div className="mx-auto mt-10 grid max-w-7xl gap-10 px-4 sm:px-6 md:grid-cols-2 lg:px-8">
          <div className="rounded-3xl border border-blush/50 bg-white p-8 shadow-soft">
            <h3 className="font-serif text-2xl font-medium text-espresso">Misión</h3>
            <p className="mt-3 text-sm leading-relaxed text-espresso/80">
              Entregar servicios de belleza y bienestar con excelencia técnica, trato cercano y un
              entorno sereno que convierta cada cita en un momento memorable.
            </p>
          </div>
          <div className="rounded-3xl border border-blush/50 bg-white p-8 shadow-soft">
            <h3 className="font-serif text-2xl font-medium text-espresso">Visión</h3>
            <p className="mt-3 text-sm leading-relaxed text-espresso/80">
              Consolidarnos como un referente local en estética femenina contemporánea, reconocido
              por la calidad de sus resultados y la fidelidad de su comunidad.
            </p>
          </div>
        </div>

        {/* Valores */}
        <div className="mx-auto mt-20 max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Valores"
            title="Lo que nos define"
            description="Principios presentes en cada cepillado, tratamiento y bienvenida."
          />
          <div className="mt-10">
            <ValuesGrid values={VALUES_AND_BENEFITS} />
          </div>
        </div>
      </section>

      <TeamSection members={TEAM_MEMBERS} />

      {/* CTA Banner */}
      <section className="bg-mauve py-16 text-white">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-6 px-4 text-center sm:px-6 md:flex-row md:text-left lg:px-8">
          <div>
            <h2 className="font-serif text-3xl font-medium sm:text-4xl">¿Lista para visitarnos?</h2>
            <p className="mt-2 text-sm text-cream/90">
              Reserva tu espacio en minutos o consúltanos directamente por WhatsApp.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button to="/reservaciones" variant="white" size="lg">
              Reservar cita
            </Button>
            <Button
              href={getGeneralWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              variant="outline"
              size="lg"
              className="border-white text-white hover:bg-white hover:text-espresso"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}