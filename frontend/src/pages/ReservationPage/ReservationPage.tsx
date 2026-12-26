import { useMemo, useState, type FormEvent } from 'react';
import { MessageCircle } from 'lucide-react';
import { SERVICES } from '../../data/services';
import type { ReservationFormData } from '../../types/salon';
import { getReservationWhatsAppUrl } from '../../utils/whatsapp';
import { SectionHeading } from '../../components/ui/SectionHeading';
import { ReservationSummary } from '../../components/sections/ReservationSummary';
import { Button } from '../../components/ui/Button';

export function ReservationPage() {
  const [formData, setFormData] = useState<ReservationFormData>({
    name: '',
    phone: '',
    serviceId: SERVICES[0]?.id ?? '',
    serviceName: SERVICES[0]?.title ?? '',
    date: '',
    time: '',
    notes: '',
  });
  const [error, setError] = useState<string | null>(null);

  const selectedService = useMemo(
    () => SERVICES.find((service) => service.id === formData.serviceId),
    [formData.serviceId]
  );

  const handleServiceChange = (serviceId: string) => {
    const found = SERVICES.find((s) => s.id === serviceId);
    setFormData((prev) => ({
      ...prev,
      serviceId,
      serviceName: found ? found.title : '',
    }));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.date || !formData.time) {
      setError('Por favor completa tu nombre, fecha y hora deseada.');
      return;
    }
    setError(null);
    const url = getReservationWhatsAppUrl(formData);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <section className="bg-cream py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Cita previa"
          title="Solicita tu reservación"
          description="Completa los datos de tu cita y te redirigiremos a WhatsApp con el mensaje preparado."
        />

        <div className="mt-12 grid gap-10 lg:grid-cols-3">
          <form
            onSubmit={handleSubmit}
            className="space-y-5 rounded-3xl border border-blush/50 bg-white p-7 shadow-soft lg:col-span-2 sm:p-9"
            noValidate
          >
            {error && (
              <div className="rounded-2xl border border-mauve/40 bg-blush/25 px-4 py-3 text-sm text-espresso">
                {error}
              </div>
            )}

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="res-name" className="block text-sm font-medium text-espresso">
                  Nombre completo *
                </label>
                <input
                  id="res-name"
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
                  placeholder="Ej. Valeria Gómez"
                  className="mt-1.5 w-full rounded-xl border border-blush/70 bg-cream/30 px-4 py-3 text-sm text-espresso focus:border-mauve focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="res-phone" className="block text-sm font-medium text-espresso">
                  Teléfono (opcional)
                </label>
                <input
                  id="res-phone"
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData((prev) => ({ ...prev, phone: e.target.value }))}
                  placeholder="Ej. 999 888 777"
                  className="mt-1.5 w-full rounded-xl border border-blush/70 bg-cream/30 px-4 py-3 text-sm text-espresso focus:border-mauve focus:bg-white focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label htmlFor="res-service" className="block text-sm font-medium text-espresso">
                Servicio
              </label>
              <select
                id="res-service"
                value={formData.serviceId}
                onChange={(e) => handleServiceChange(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-blush/70 bg-cream/30 px-4 py-3 text-sm text-espresso focus:border-mauve focus:bg-white focus:outline-none"
              >
                {SERVICES.map((service) => (
                  <option key={service.id} value={service.id}>
                    {service.title} — Ref. S/ {service.price}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="res-date" className="block text-sm font-medium text-espresso">
                  Fecha deseada *
                </label>
                <input
                  id="res-date"
                  type="date"
                  required
                  value={formData.date}
                  onChange={(e) => setFormData((prev) => ({ ...prev, date: e.target.value }))}
                  className="mt-1.5 w-full rounded-xl border border-blush/70 bg-cream/30 px-4 py-3 text-sm text-espresso focus:border-mauve focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="res-time" className="block text-sm font-medium text-espresso">
                  Hora deseada *
                </label>
                <input
                  id="res-time"
                  type="time"
                  required
                  value={formData.time}
                  onChange={(e) => setFormData((prev) => ({ ...prev, time: e.target.value }))}
                  className="mt-1.5 w-full rounded-xl border border-blush/70 bg-cream/30 px-4 py-3 text-sm text-espresso focus:border-mauve focus:bg-white focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label htmlFor="res-notes" className="block text-sm font-medium text-espresso">
                Observaciones
              </label>
              <textarea
                id="res-notes"
                rows={4}
                value={formData.notes}
                onChange={(e) => setFormData((prev) => ({ ...prev, notes: e.target.value }))}
                placeholder="Largo del cabello, preferencia de especialista o consultas adicionales..."
                className="mt-1.5 w-full rounded-xl border border-blush/70 bg-cream/30 px-4 py-3 text-sm text-espresso focus:border-mauve focus:bg-white focus:outline-none"
              />
            </div>

            <Button type="submit" variant="primary" size="lg" className="w-full sm:w-auto">
              <MessageCircle className="h-4 w-4" />
              Continuar por WhatsApp
            </Button>
          </form>

          <ReservationSummary data={formData} selectedService={selectedService} />
        </div>
      </div>
    </section>
  );
}