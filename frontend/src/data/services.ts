import type { ServiceCategory, ServiceItem } from '../types/salon';

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  'Todos',
  'Cabello',
  'Manicure',
  'Maquillaje',
  'Pedicure',
  'Tratamientos capilares',
  'Cuidado facial',
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'corte-peinado-signature',
    title: 'Corte y Peinado Signature',
    category: 'Cabello',
    description:
      'Asesoría de estilo según tu rostro, lavado relajante, corte personalizado y cepillado con acabado natural.',
    price: 90,
    durationMinutes: 60,
    image: '/images/services/cabello-corte.jpg',
    featured: true,
  },
  {
    id: 'balayage-luminoso',
    title: 'Balayage Luminoso',
    category: 'Cabello',
    description:
      'Técnica de iluminación suave y progresiva que aporta dimensión y brillo sin dañar la fibra capilar.',
    price: 260,
    durationMinutes: 180,
    image: '/images/services/balayage.jpg',
  },
  {
    id: 'manicure-gel-alessia',
    title: 'Manicure en Gel Alessia',
    category: 'Manicure',
    description:
      'Limpieza detallada, hidratación con aceites botánicos y esmaltado en gel de larga duración.',
    price: 65,
    durationMinutes: 60,
    image: '/images/services/manicure-gel.jpg',
    featured: true,
  },
  {
    id: 'maquillaje-social',
    title: 'Maquillaje Social',
    category: 'Maquillaje',
    description:
      'Piel luminosa y acabado elegante diseñado para eventos, sesiones fotográficas o celebraciones especiales.',
    price: 140,
    durationMinutes: 75,
    image: '/images/services/maquillaje-social.jpg',
    featured: true,
  },
  {
    id: 'pedicure-spa-botanico',
    title: 'Pedicure Spa Botánico',
    category: 'Pedicure',
    description:
      'Exfoliación suave, mascarilla nutritiva, masaje relajante y esmaltado impecable.',
    price: 75,
    durationMinutes: 60,
    image: '/images/services/pedicure-spa.jpg',
  },
  {
    id: 'hidratacion-profunda',
    title: 'Hidratación Profunda',
    category: 'Tratamientos capilares',
    description:
      'Ritual reparador para devolver suavidad, elasticidad y brillo a cabellos secos o procesados.',
    price: 110,
    durationMinutes: 50,
    image: '/images/services/tratamiento-capilar.jpg',
  },
  {
    id: 'limpieza-facial-luminosa',
    title: 'Limpieza Facial Luminosa',
    category: 'Cuidado facial',
    description:
      'Renovación suave de la piel, extracción delicada, mascarilla calmante e hidratación profunda.',
    price: 130,
    durationMinutes: 75,
    image: '/images/services/facial.jpg',
  },
];