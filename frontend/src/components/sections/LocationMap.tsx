import { ExternalLink } from 'lucide-react';
import { SALON_CONTACT } from '../../data/navigation';
import { Button } from '../ui/Button';

export function LocationMap() {
  return (
    <div className="overflow-hidden rounded-3xl border border-blush/50 bg-white shadow-soft">
      <div className="flex flex-col justify-between gap-4 border-b border-blush/30 px-6 py-5 sm:flex-row sm:items-center">
        <div>
          <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-mauve">
            Ubicación
          </p>
          <h3 className="font-serif text-xl font-medium text-espresso">{SALON_CONTACT.address}</h3>
        </div>
        <Button
          href={SALON_CONTACT.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          variant="outline"
          size="sm"
        >
          Abrir en Google Maps
          <ExternalLink className="h-3.5 w-3.5" />
        </Button>
      </div>
      <div className="aspect-[16/9] w-full bg-cream">
        <iframe
          title="Mapa de ubicación de Salón Alessia"
          src={SALON_CONTACT.mapsEmbedUrl}
          className="h-full w-full border-0"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
    </div>
  );
}