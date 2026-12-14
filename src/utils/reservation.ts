import { SITE_CONFIG } from '../data/config';

export type TableZone = 'Salón' | 'Terraza' | 'Barra';

export interface ReservationForm {
  customerName: string;
  guests: string;
  dayOrEvent: string;
  time: string;
  zone: TableZone;
  notes: string;
}

/**
 * Construye el mensaje estructurado para enviar por DM a @cluburmeneta
 * (canal oficial verificado en su biografía: "Reservas y pedidos al DM").
 */
export function buildReservationMessage(form: ReservationForm): string {
  const lines: string[] = [];
  lines.push(`Hola Club Urmeneta, quiero reservar una mesa:`);
  lines.push('');
  lines.push(`• Nombre: ${form.customerName.trim()}`);
  lines.push(`• Personas: ${form.guests}`);
  lines.push(`• Fecha / Evento: ${form.dayOrEvent}`);
  lines.push(`• Hora de llegada: ${form.time} hrs`);
  lines.push(`• Sector preferido: ${form.zone}`);
  if (form.notes.trim()) {
    lines.push(`• Comentarios: ${form.notes.trim()}`);
  }
  return lines.join('\n');
}

export function buildReservationMailtoUrl(form: ReservationForm): string {
  const subject = `Reserva de mesa — ${form.customerName.trim() || 'Club Urmeneta'} (${form.guests})`;
  const body = buildReservationMessage(form);
  return `mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
