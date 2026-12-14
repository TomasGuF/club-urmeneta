export interface ShiftWindow {
  open: string; // "HH:MM"
  close: string; // "HH:MM" (supports "24:00" = 00:00, "25:00" = 01:00 AM, "26:00" = 02:00 AM)
  label?: string;
}

export interface DaySchedule {
  dayIndex: number; // 0 = Domingo ... 6 = Sábado
  dayName: string;
  shortName: string;
  closed?: boolean;
  shifts?: ShiftWindow[];
  display: string;
  note?: string;
}

export interface StoreStatus {
  isOpen: boolean;
  headline: string;
  detail: string;
  todayIndex: number;
}

/**
 * Datos 100% verificados desde Google Maps ("Club Urmeneta", Av. José Tomás Urmeneta 31, Limache),
 * la biografía oficial de Instagram (@cluburmeneta), la ticketera oficial en Vesti.cl
 * y la gráfica impresa del local.
 */
export const SITE_CONFIG = {
  brandName: 'Club Urmeneta',
  tagline: 'Loungebar & Restaurant · By La Barra',
  eyebrowLocation: 'AV. URMENETA 31 · LIMACHE · BY LA BARRA',
  address: 'Av. José Tomás Urmeneta 31, Limache, Región de Valparaíso',
  shortAddress: 'Av. Urmeneta 31, Limache',
  city: 'Limache',
  region: 'Región de Valparaíso, Chile',
  coordinates: {
    lat: -32.9846313,
    lng: -71.2764889,
  },
  email: 'cluburmenetalimache@gmail.com',
  emailHref: 'mailto:cluburmenetalimache@gmail.com',
  instagramHandle: '@cluburmeneta',
  instagramUrl: 'https://www.instagram.com/cluburmeneta/',
  instagramDmUrl: 'https://ig.me/m/cluburmeneta',
  vestiUrl: 'https://vesti.cl/company/la-barra-limache',
  googleRating: '4.4',
  googleReviewsCount: '38',
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Club+Urmeneta,+Av.+Jose+Tomas+Urmeneta+31,+Limache,+Valparaiso,+Chile',
  googleMapsEmbedUrl:
    'https://maps.google.com/maps?q=-32.9846313,-71.2764889&hl=es&z=16&output=embed',
  hero: {
    title: 'Coctelería de autor, burgers, sushi y noches en vivo en Limache.',
    subtitle:
      'En Av. José Tomás Urmeneta 31, a pasos de la estación: loungebar, patio techado, música en vivo y cocina para compartir.',
    tags: ['Coctelería', 'Burgers & Sushi', 'Terraza', 'Música en vivo'],
  },
  serviceNotes: {
    highlights:
      'Consumo en salón y patio techado · Reservas al DM · Estacionamiento en la calle · Tarjetas y NFC',
  },
  menuClosing: {
    note: 'Precios en CLP referenciados desde la carta vigente de Club Urmeneta en Limache. Disponibilidad de rolls, tablas y happy hour sujeta a jornada en local.',
  },
  // Horarios verificados directamente en la bio oficial de @cluburmeneta:
  // Mar y Mié 15:30–00:00 · Jue 17:30–01:00 · Vie y Sáb 17:30–02:00 · Lun y Dom Cerrado
  schedule: [
    {
      dayIndex: 1,
      dayName: 'Lunes',
      shortName: 'Lun',
      closed: true,
      display: 'Cerrado',
    },
    {
      dayIndex: 2,
      dayName: 'Martes',
      shortName: 'Mar',
      shifts: [{ open: '15:30', close: '24:00', label: 'Tarde & Barra' }],
      display: '15:30 – 00:00',
      note: 'Tarde y barra',
    },
    {
      dayIndex: 3,
      dayName: 'Miércoles',
      shortName: 'Mié',
      shifts: [{ open: '15:30', close: '24:00', label: 'Tarde & Barra' }],
      display: '15:30 – 00:00',
      note: 'Tarde y barra',
    },
    {
      dayIndex: 4,
      dayName: 'Jueves',
      shortName: 'Jue',
      shifts: [{ open: '17:30', close: '25:00', label: 'Noche de eventos' }],
      display: '17:30 – 01:00',
      note: 'Cueca & Stand-Up',
    },
    {
      dayIndex: 5,
      dayName: 'Viernes',
      shortName: 'Vie',
      shifts: [{ open: '17:30', close: '26:00', label: 'Música en vivo' }],
      display: '17:30 – 02:00',
      note: 'Música en vivo',
    },
    {
      dayIndex: 6,
      dayName: 'Sábado',
      shortName: 'Sáb',
      shifts: [{ open: '17:30', close: '26:00', label: 'Fiesta & DJ' }],
      display: '17:30 – 02:00',
      note: 'Fiesta & DJ',
    },
    {
      dayIndex: 0,
      dayName: 'Domingo',
      shortName: 'Dom',
      closed: true,
      display: 'Cerrado',
    },
  ] as DaySchedule[],
} as const;

function parseTimeToMinutes(hhmm: string): number {
  const [h, m] = hhmm.split(':').map(Number);
  return h * 60 + m;
}

function formatCloseLabel(hhmm: string): string {
  const [h, m] = hhmm.split(':').map(Number);
  const normalizedH = h >= 24 ? h - 24 : h;
  return `${String(normalizedH).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
}

function getChileDateParts(date: Date): { dayIndex: number; minutes: number } {
  try {
    const formatter = new Intl.DateTimeFormat('en-US', {
      timeZone: 'America/Santiago',
      weekday: 'short',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    });
    const parts = formatter.formatToParts(date);
    const weekdayStr = parts.find((p) => p.type === 'weekday')?.value ?? 'Mon';
    const hour = Number(parts.find((p) => p.type === 'hour')?.value ?? date.getHours());
    const minute = Number(parts.find((p) => p.type === 'minute')?.value ?? date.getMinutes());
    const map: Record<string, number> = {
      Sun: 0,
      Mon: 1,
      Tue: 2,
      Wed: 3,
      Thu: 4,
      Fri: 5,
      Sat: 6,
    };
    return {
      dayIndex: map[weekdayStr] ?? date.getDay(),
      minutes: (hour === 24 ? 0 : hour) * 60 + minute,
    };
  } catch {
    return {
      dayIndex: date.getDay(),
      minutes: date.getHours() * 60 + date.getMinutes(),
    };
  }
}

export function getStoreStatus(now: Date = new Date()): StoreStatus {
  const { dayIndex, minutes } = getChileDateParts(now);
  const byDay = new Map(SITE_CONFIG.schedule.map((d) => [d.dayIndex, d]));

  // Check yesterday's overnight shift (e.g. 00:45 AM from Thursday/Friday/Saturday)
  const prevDayIndex = (dayIndex + 6) % 7;
  const prevDay = byDay.get(prevDayIndex);
  if (prevDay && !prevDay.closed && prevDay.shifts) {
    for (const shift of prevDay.shifts) {
      const closeMin = parseTimeToMinutes(shift.close);
      if (closeMin > 1440 && minutes < closeMin - 1440) {
        return {
          isOpen: true,
          headline: `Abierto ahora · Cerramos a las ${formatCloseLabel(shift.close)}`,
          detail: `Jornada nocturna · ${prevDay.dayName}`,
          todayIndex: prevDayIndex,
        };
      }
    }
  }

  const today = byDay.get(dayIndex);
  if (today && !today.closed && today.shifts) {
    for (const shift of today.shifts) {
      const openMin = parseTimeToMinutes(shift.open);
      const closeMin = parseTimeToMinutes(shift.close);
      if (minutes >= openMin && minutes < closeMin) {
        return {
          isOpen: true,
          headline: `Abierto ahora · Cerramos a las ${formatCloseLabel(shift.close)}`,
          detail: `Hoy ${today.display}`,
          todayIndex: dayIndex,
        };
      }
    }

    const nextShiftToday = today.shifts.find((s) => minutes < parseTimeToMinutes(s.open));
    if (nextShiftToday) {
      return {
        isOpen: false,
        headline: `Cerrado · Abrimos hoy a las ${nextShiftToday.open}`,
        detail: `Hoy ${today.display}`,
        todayIndex: dayIndex,
      };
    }
  }

  for (let offset = 1; offset <= 7; offset++) {
    const nextIdx = (dayIndex + offset) % 7;
    const nextDay = byDay.get(nextIdx);
    const firstShift = nextDay?.shifts?.[0];
    if (nextDay && !nextDay.closed && firstShift) {
      const when = offset === 1 ? 'mañana' : `el ${nextDay.dayName.toLowerCase()}`;
      return {
        isOpen: false,
        headline: `Cerrado · Abrimos ${when} a las ${firstShift.open}`,
        detail: `${nextDay.dayName} ${nextDay.display}`,
        todayIndex: dayIndex,
      };
    }
  }

  return {
    isOpen: false,
    headline: 'Cerrado',
    detail: 'Consulta nuestros horarios',
    todayIndex: dayIndex,
  };
}

export function formatCLP(amount: number): string {
  return '$' + Math.round(amount).toLocaleString('es-CL');
}
