import type { NavItem } from '../types/salon';

export const NAV_ITEMS: NavItem[] = [
  { label: 'Inicio', path: '/' },
  { label: 'Nosotros', path: '/nosotros' },
  { label: 'Servicios', path: '/servicios' },
  { label: 'Reservaciones', path: '/reservaciones' },
  { label: 'Contacto', path: '/contacto' },
];

export const SOCIAL_LINKS = {
  instagram: 'https://instagram.com/salonalessia',
  facebook: 'https://facebook.com/salonalessia',
};

export const SALON_CONTACT = {
  address: 'Av. Principal 123, Miraflores, Lima',
  hours: 'Lunes a Sábado: 9:30 a.m. – 8:00 p.m.',
  phoneDisplay: '+51 999 999 999',
  email: 'hola@salonalessia.com',
  mapsUrl: 'https://maps.google.com/?q=Miraflores,Lima,Peru',
  mapsEmbedUrl:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3900.840702664665!2d-77.031523!3d-12.121944!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9105c8199ea33425%3A0xb7f2a2a8c2e2e0!2sMiraflores%2C%20Lima!5e0!3m2!1ses!2spe!4v1700000000000!5m2!1ses!2spe',
};