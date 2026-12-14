export interface NightEvent {
  id: string;
  dateBadge: string;
  dayLabel: string;
  time: string;
  title: string;
  caption: string;
  /** Ruta drop-in en public/videos/ — al subir el .mp4 se reproduce automáticamente al scrollear */
  videoSrc: string;
  posterImage: string;
  instagramUrl: string;
  embedUrl: string;
  defaultReservationTime: string;
}

/**
 * Programación nocturna 100% evergreen de Club Urmeneta (sin fechas que caduquen).
 * Cada tarjeta soporta video HTML5 con reproducción silenciosa al scrollear (reel-01..03.mp4)
 * y enlaza a Reels reales del perfil oficial @cluburmeneta.
 */
export const NIGHT_EVENTS: NightEvent[] = [
  {
    id: 'jueves-cueca-standup',
    dateBadge: 'JUEVES',
    dayLabel: 'Jueves en Club Urmeneta',
    time: '17:30 – 01:00',
    title: 'Cueca Urbana, Stand-Up & Happy Hour',
    caption: 'Talleres de cueca urbana, noches de comedia en vivo y happy hour en barra y patio.',
    videoSrc: '/videos/reel-01.mp4',
    posterImage: '/images/evento-jueves.jpg',
    instagramUrl: 'https://www.instagram.com/reel/DPsURTijfUn/',
    embedUrl: 'https://www.instagram.com/reel/DPsURTijfUn/embed/',
    defaultReservationTime: '19:30',
  },
  {
    id: 'viernes-musica-vivo',
    dateBadge: 'VIERNES',
    dayLabel: 'Viernes en Club Urmeneta',
    time: '17:30 – 02:00',
    title: 'Música en Vivo, Tributos & Bohemia',
    caption: 'Bandas invitadas, tributos clásicos, bohemia porteña y cocina activa toda la noche.',
    videoSrc: '/videos/reel-02.mp4',
    posterImage: '/images/evento-viernes.jpg',
    instagramUrl: 'https://www.instagram.com/reel/DeISbGHs_7p/',
    embedUrl: 'https://www.instagram.com/reel/DeISbGHs_7p/embed/',
    defaultReservationTime: '21:00',
  },
  {
    id: 'sabado-fiesta-retro',
    dateBadge: 'SÁBADOS',
    dayLabel: 'Sábados en Club Urmeneta',
    time: '17:30 – 02:00',
    title: 'Fiestas 90s–2000s, DJ & Barra Extendida',
    caption: 'Escenario encendido, clásicos bailables, ruleta de tragos y fiesta hasta las 02:00.',
    videoSrc: '/videos/reel-03.mp4',
    posterImage: '/images/evento-sabado.jpg',
    instagramUrl: 'https://www.instagram.com/cluburmeneta/reel/Dglxnq9DVwP/',
    embedUrl: 'https://www.instagram.com/reel/Dglxnq9DVwP/embed/',
    defaultReservationTime: '21:30',
  },
];
