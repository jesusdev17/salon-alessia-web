import type { TestimonialItem, ValueItem } from '../types/salon';

export const VALUES_AND_BENEFITS: ValueItem[] = [
  {
    id: 'atencion-personalizada',
    title: 'Atención personalizada',
    description: 'Cada visita comienza escuchando tus gustos, estilo y necesidades.',
    icon: 'heart',
  },
  {
    id: 'manos-expertas',
    title: 'Manos expertas',
    description: 'Profesionales en constante actualización para resultados delicados y duraderos.',
    icon: 'sparkles',
  },
  {
    id: 'productos-calidad',
    title: 'Productos de calidad',
    description: 'Trabajamos con marcas seleccionadas que respetan tu piel y tu cabello.',
    icon: 'award',
  },
  {
    id: 'tiempo-para-ti',
    title: 'Tiempo para ti',
    description: 'Atención con cita previa para brindarte calma, puntualidad y comodidad.',
    icon: 'clock',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'mariana',
    author: 'Mariana',
    quote: 'El ambiente es precioso y el trato súper cálido. Salí sintiéndome renovada.',
    rating: 5,
  },
  {
    id: 'lucia',
    author: 'Lucía',
    quote: 'Mi manicure duró semanas impecable. Se nota el cuidado en cada detalle.',
    rating: 5,
  },
  {
    id: 'camila',
    author: 'Camila',
    quote: 'Me maquillaron para una boda y quedé encantada: natural, elegante y duradero.',
    rating: 5,
  },
];

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  image: string;
}

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'alessia-mendoza',
    name: 'Alessia Mendoza',
    role: 'Directora & Estilista Senior',
    bio: 'Especialista en colorimetría y cortes de diseño con más de 8 años realzando la belleza natural.',
    image: '/images/about/team-alessia.jpg',
  },
  {
    id: 'valentina-rios',
    name: 'Valentina Ríos',
    role: 'Especialista en Uñas & Spa',
    bio: 'Apasionada por el detalle, el cuidado de la piel y los acabados minimalistas en gel.',
    image: '/images/about/team-valentina.jpg',
  },
  {
    id: 'sofia-paredes',
    name: 'Sofía Paredes',
    role: 'Maquilladora Profesional',
    bio: 'Experta en maquillaje social y de novias enfocado en piel luminosa y acabados elegantes.',
    image: '/images/about/team-sofia.jpg',
  },
];