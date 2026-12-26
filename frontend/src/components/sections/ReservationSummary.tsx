import { Calendar, Clock, Sparkles, User } from 'lucide-react';
import type { ReservationFormData, ServiceItem } from '../../types/salon';

interface ReservationSummaryProps {
  data: ReservationFormData;
  selectedService?: ServiceItem;
}

export function ReservationSummary({ data, selectedService }: ReservationSummaryProps) {
  return (
    <aside className="rounded-3xl border border-blush/50 bg-white p-7 shadow-soft">
      <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-mauve">
        Resumen en vivo
      </p>
      <h2 className="mt-1 font-serif text-2xl font-medium text-espresso">Tu solicitud</h2>

      <dl className="mt-6 space-y-4 text-sm">
        <div className="flex items-start gap-3">
          <User className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
          <div>
            <dt className="text-xs text-espresso/60">Nombre</dt>
            <dd className="font-medium text-espresso">{data.name || 'Por completar'}</dd>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
          <div>
            <dt className="text-xs text-espresso/60">Servicio</dt>
            <dd className="font-medium text-espresso">
              {selectedService ? selectedService.title : data.serviceName || 'Por seleccionar'}
            </dd>
            {selectedService && (
              <dd className="mt-0.5 text-xs text-mauve">
                Referencial: S/ {selectedService.price} · {selectedService.durationMinutes} min
              </dd>
            )}
          </div>
        </div>

        <div className="flex items-start gap-3">
          <Calendar className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
          <div>
            <dt className="text-xs text-espresso/60">Fecha deseada</dt>
            <dd className="font-medium text-espresso">{data.date || 'Por elegir'}</dd>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <Clock className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
          <div>
            <dt className="text-xs text-espresso/60">Hora deseada</dt>
            <dd className="font-medium text-espresso">{data.time || 'Por elegir'}</dd>
          </div>
        </div>
      </dl>

      <div className="mt-7 rounded-2xl bg-cream p-4">
        <p className="font-serif text-sm font-medium text-espresso">¿Cómo funciona?</p>
        <p className="mt-1.5 text-xs leading-relaxed text-espresso/75">
          Al enviar el formulario no se realiza ningún cobro ni bloqueo automático. Se abrirá
          WhatsApp con el mensaje listo para que nuestro equipo confirme tu disponibilidad.
        </p>
      </div>
    </aside>
  );
}