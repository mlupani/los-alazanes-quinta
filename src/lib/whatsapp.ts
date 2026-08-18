import { site } from '@/lib/site'

export interface InquiryMessage {
  checkIn: string
  checkOut: string
  guests: string
  reason: string
}

export function formatDateAr (isoDate: string) {
  const [year, month, day] = isoDate.split('-')
  if (!year || !month || !day) return isoDate
  return `${day}/${month}/${year}`
}

export function buildInquiryMessage ({ checkIn, checkOut, guests, reason }: InquiryMessage) {
  return `Hola, quiero consultar disponibilidad para ${site.name}. Estoy buscando reservar del ${formatDateAr(checkIn)} al ${formatDateAr(checkOut)} para ${guests} personas. Motivo: ${reason}.`
}

export function buildGenericMessage () {
  return `Hola, quiero consultar disponibilidad para ${site.name}.`
}

export function getWhatsAppUrl (message: string) {
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`
}

export function openWhatsApp (message: string) {
  window.open(getWhatsAppUrl(message), '_blank', 'noopener,noreferrer')
}
