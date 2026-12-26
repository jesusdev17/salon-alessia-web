import type { ContactInquiryData, ReservationFormData } from '../types/salon';

// Reemplaza por el número real en formato internacional sin "+" ni espacios (ej. "525512345678")
export const SALON_WHATSAPP_NUMBER = '51999999999';

function buildWhatsAppUrl(message: string): string {
  const encodedMessage = encodeURIComponent(message);
  if (!SALON_WHATSAPP_NUMBER) {
    // Modo demostración: permite elegir destinatario en WhatsApp
    return `https://wa.me/?text=${encodedMessage}`;
  }
  return `https://wa.me/${SALON_WHATSAPP_NUMBER}?text=${encodedMessage}`;
}

export function getServiceInquiryUrl(serviceName: string): string {
  const message = `Hola Salón Alessia! Quiero saber más sobre: ${serviceName}.`;
  return buildWhatsAppUrl(message);
}

export function getReservationWhatsAppUrl(data: ReservationFormData): string {
  const lines = [
    'Hola Salón Alessia, me gustaría solicitar una cita:',
    '',
    `• Nombre: ${data.name || 'No especificado'}`,
    `• Teléfono: ${data.phone || 'No especificado'}`,
    `• Servicio: ${data.serviceName || 'Por definir'}`,
    `• Fecha deseada: ${data.date || 'Por definir'}`,
    `• Hora deseada: ${data.time || 'Por definir'}`,
  ];

  if (data.notes.trim()) {
    lines.push(`• Observaciones: ${data.notes.trim()}`);
  }

  return buildWhatsAppUrl(lines.join('\n'));
}

export function getContactWhatsAppUrl(data: ContactInquiryData): string {
  const message = `Hola Salón Alessia, soy ${data.name || 'una visitante'}. ${data.message}`;
  return buildWhatsAppUrl(message);
}

export function getGeneralWhatsAppUrl(): string {
  return buildWhatsAppUrl('Hola Salón Alessia, me gustaría recibir información sobre sus servicios y disponibilidad.');
}