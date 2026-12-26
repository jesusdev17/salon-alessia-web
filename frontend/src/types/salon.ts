export type ServiceCategory =
  | 'Todos'
  | 'Cabello'
  | 'Manicure'
  | 'Maquillaje'
  | 'Pedicure'
  | 'Tratamientos capilares'
  | 'Cuidado facial';

export interface ServiceItem {
  id: string;
  title: string;
  category: Exclude<ServiceCategory, 'Todos'>;
  description: string;
  price: number;
  durationMinutes: number;
  image: string;
  featured?: boolean;
}

export interface NavItem {
  label: string;
  path: string;
}

export interface ValueItem {
  id: string;
  title: string;
  description: string;
  icon: 'heart' | 'sparkles' | 'award' | 'clock';
}

export interface TestimonialItem {
  id: string;
  author: string;
  quote: string;
  rating: number;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface ReservationFormData {
  name: string;
  phone: string;
  serviceId: string;
  serviceName: string;
  date: string;
  time: string;
  notes: string;
}

export interface ContactInquiryData {
  name: string;
  message: string;
}