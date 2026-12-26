import { Clock, MessageCircle } from 'lucide-react';
import type { ServiceItem } from '../../types/salon';
import { getServiceInquiryUrl } from '../../utils/whatsapp';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';

interface ServiceCardProps {
  service: ServiceItem;
}

export function ServiceCard({ service }: ServiceCardProps) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-3xl border border-blush/40 bg-white shadow-soft transition-transform duration-300 hover:-translate-y-1">
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-cream">
        <img
          src={service.image}
          alt={service.title}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute left-4 top-4">
          <Badge variant="cream" className="bg-white/90 backdrop-blur-sm">
            {service.category}
          </Badge>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-serif text-xl font-medium text-espresso">{service.title}</h3>
          <span className="shrink-0 font-serif text-lg font-medium text-mauve">
            S/ {service.price}
          </span>
        </div>

        <p className="mt-2.5 flex-1 text-sm leading-relaxed text-espresso/75">
          {service.description}
        </p>

        <div className="mt-5 flex items-center justify-between border-t border-blush/30 pt-4">
          <span className="inline-flex items-center gap-1.5 text-xs text-espresso/65">
            <Clock className="h-3.5 w-3.5 text-gold" />
            {service.durationMinutes} min
          </span>

          <Button
            href={getServiceInquiryUrl(service.title)}
            target="_blank"
            rel="noopener noreferrer"
            variant="outline"
            size="sm"
          >
            <MessageCircle className="h-3.5 w-3.5" />
            Consultar por WhatsApp
          </Button>
        </div>
      </div>
    </article>
  );
}