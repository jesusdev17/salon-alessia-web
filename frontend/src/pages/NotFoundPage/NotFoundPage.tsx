import { ArrowLeft } from 'lucide-react';
import { Button } from '../../components/ui/Button';

export function NotFoundPage() {
  return (
    <section className="flex min-h-[60vh] items-center justify-center bg-cream px-4 py-20 text-center">
      <div className="max-w-md rounded-3xl border border-blush/50 bg-white p-10 shadow-soft">
        <p className="text-xs font-medium uppercase tracking-[0.22em] text-mauve">Error 404</p>
        <h1 className="mt-2 font-serif text-4xl font-medium text-espresso">Página no encontrada</h1>
        <p className="mt-3 text-sm leading-relaxed text-espresso/75">
          El enlace que intentaste abrir no existe o fue movido. Vuelve al inicio para explorar
          nuestros servicios.
        </p>
        <div className="mt-7">
          <Button to="/" variant="primary" size="md">
            <ArrowLeft className="h-4 w-4" />
            Volver al inicio
          </Button>
        </div>
      </div>
    </section>
  );
}