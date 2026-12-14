import {
  CalendarCheck,
  Check,
  Clock,
  Mail,
  MessageSquare,
  Music2,
  User,
  Users,
  X,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { InstagramIcon } from '@/components/ui/brand-icons';
import { Button } from '@/components/ui/button';
import { SITE_CONFIG } from '@/data/config';
import { NIGHT_EVENTS } from '@/data/events';
import { cn } from '@/lib/utils';
import {
  buildReservationMailtoUrl,
  buildReservationMessage,
  type ReservationForm,
  type TableZone,
} from '@/utils/reservation';

export interface ReservationPrefill {
  key: number;
  dayOrEvent?: string;
  time?: string;
  guests?: string;
  notes?: string;
}

interface CartDrawerProps {
  isOpen: boolean;
  prefill?: ReservationPrefill | null;
  onClose: () => void;
}

const RESERVATION_TIME_SLOTS = [
  '16:00',
  '17:30',
  '18:30',
  '19:30',
  '20:00',
  '20:30',
  '21:00',
  '21:30',
  '22:00',
  '22:30',
  '23:00',
];

const GUEST_OPTIONS = ['2 personas', '4 personas', '6 personas', '8+ personas'];
const ZONE_OPTIONS: TableZone[] = ['Salón', 'Terraza', 'Barra'];

const RESERVATION_EVENT_OPTIONS = [
  ...NIGHT_EVENTS.map((ev) => `${ev.dayLabel} · ${ev.title}`),
  'Martes o Miércoles · Tarde & Barra (15:30–00:00)',
  'Otra fecha / Reserva general',
];

export function CartDrawer({ isOpen, prefill, onClose }: CartDrawerProps) {
  const [reservationForm, setReservationForm] = useState<ReservationForm>({
    customerName: '',
    guests: '4 personas',
    dayOrEvent: RESERVATION_EVENT_OPTIONS[0] ?? 'Otra fecha / Reserva general',
    time: '21:00',
    zone: 'Terraza',
    notes: '',
  });

  const [lastPrefillKey, setLastPrefillKey] = useState<number | null>(null);
  const [reservationError, setReservationError] = useState<string | null>(null);
  const [copiedFeedback, setCopiedFeedback] = useState(false);

  if (prefill && prefill.key !== lastPrefillKey) {
    setLastPrefillKey(prefill.key);
    setReservationForm((prev) => ({
      ...prev,
      dayOrEvent: prefill.dayOrEvent ?? prev.dayOrEvent,
      time: prefill.time ?? prev.time,
      guests: prefill.guests ?? prev.guests,
      notes: prefill.notes ?? prev.notes,
    }));
  }

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmitInstagramDm = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!reservationForm.customerName.trim()) {
      setReservationError('Ingresa tu nombre para anotar la reserva.');
      return;
    }

    setReservationError(null);
    const message = buildReservationMessage(reservationForm);
    try {
      await navigator.clipboard.writeText(message);
      setCopiedFeedback(true);
      window.setTimeout(() => setCopiedFeedback(false), 4500);
    } catch {
      // Clipboard may be unavailable in restricted contexts; still open DM
    }

    window.open(SITE_CONFIG.instagramDmUrl, '_blank', 'noopener,noreferrer');
  };

  const handleEmailFallback = () => {
    if (!reservationForm.customerName.trim()) {
      setReservationError('Ingresa tu nombre para anotar la reserva.');
      return;
    }
    setReservationError(null);
    window.location.href = buildReservationMailtoUrl(reservationForm);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#040505]/82 no-print"
      role="dialog"
      aria-modal="true"
      aria-label="Reservar mesa"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <aside className="flex h-full w-full max-w-md flex-col bg-[#0E1010] text-[#F2F2EE]">
        <div className="px-6 py-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#103734] text-[#C8B674]">
                <CalendarCheck className="h-5 w-5" strokeWidth={1.5} />
              </div>
              <div>
                <h2 className="font-display text-lg font-bold leading-tight text-[#F2F2EE]">
                  Reservar mesa
                </h2>
                <p className="mt-0.5 text-[11px] uppercase tracking-[0.16em] text-[#9D9F9A]">
                  Canal oficial · DM {SITE_CONFIG.instagramHandle}
                </p>
              </div>
            </div>

            <Button
              variant="iconDark"
              size="icon-sm"
              onClick={onClose}
              aria-label="Cerrar panel"
            >
              <X className="h-4 w-4" strokeWidth={1.6} />
            </Button>
          </div>
        </div>

        {/* Scrollable body */}
        <div className="flex-1 overflow-y-auto px-6 py-6 [color-scheme:dark]">
          <form
            id="instagram-reservation-form"
            onSubmit={handleSubmitInstagramDm}
            className="space-y-5"
          >
            {/* Signature Club Urmeneta deep emerald callout */}
            <div className="rounded-2xl bg-[#0F2C29] p-4">
              <p className="eyebrow text-[#C8B674]">AV. URMENETA 31 · LIMACHE</p>
              <p className="mt-1.5 text-xs leading-relaxed text-[#C2CECB]">
                Completa los datos de tu mesa. Copiamos el mensaje listo y abrimos el DM oficial de{' '}
                <span className="font-medium text-[#F2F2EE]">{SITE_CONFIG.instagramHandle}</span>{' '}
                para que solo lo pegues y envíes.
              </p>
            </div>

            <div>
              <label htmlFor="res-name" className="block text-xs font-medium text-[#9D9F9A]">
                Nombre
              </label>
              <div className="relative mt-1.5">
                <User
                  className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-[#C8B674]"
                  strokeWidth={1.5}
                />
                <input
                  id="res-name"
                  type="text"
                  required
                  value={reservationForm.customerName}
                  onChange={(e) =>
                    setReservationForm({ ...reservationForm, customerName: e.target.value })
                  }
                  placeholder="Nombre para la mesa"
                  className="h-11 w-full rounded-full bg-[#161817] pr-4 pl-11 text-sm text-[#F2F2EE] placeholder:text-[#9D9F9A]/60 transition-colors duration-200 focus:bg-[#1E2120]"
                />
              </div>
            </div>

            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#9D9F9A]">
                <Users className="h-3.5 w-3.5 text-[#C8B674]" strokeWidth={1.5} />
                <span>¿Cuántos vienen?</span>
              </span>
              <div className="mt-2 grid grid-cols-2 gap-2">
                {GUEST_OPTIONS.map((opt) => {
                  const selected = reservationForm.guests === opt;
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setReservationForm({ ...reservationForm, guests: opt })}
                      className={cn(
                        'h-10 cursor-pointer rounded-full px-3 text-xs font-medium transition-colors duration-200',
                        selected
                          ? 'bg-[#154A45] font-semibold text-[#F2F2EE]'
                          : 'bg-[#161817] text-[#9D9F9A] hover:bg-[#123330] hover:text-[#F2F2EE]'
                      )}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label
                htmlFor="res-event"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#9D9F9A]"
              >
                <Music2 className="h-3.5 w-3.5 text-[#C8B674]" strokeWidth={1.5} />
                <span>Fecha o evento</span>
              </label>
              <select
                id="res-event"
                value={reservationForm.dayOrEvent}
                onChange={(e) =>
                  setReservationForm({ ...reservationForm, dayOrEvent: e.target.value })
                }
                className="mt-1.5 h-11 w-full rounded-full bg-[#161817] px-4 text-sm text-[#F2F2EE]"
              >
                {RESERVATION_EVENT_OPTIONS.map((option) => (
                  <option key={option} value={option} className="bg-[#0E1010] text-[#F2F2EE]">
                    {option}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="res-time"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#9D9F9A]"
                >
                  <Clock className="h-3.5 w-3.5 text-[#C8B674]" strokeWidth={1.5} />
                  <span>Hora de llegada</span>
                </label>
                <select
                  id="res-time"
                  value={reservationForm.time}
                  onChange={(e) =>
                    setReservationForm({ ...reservationForm, time: e.target.value })
                  }
                  className="mt-1.5 h-11 w-full rounded-full bg-[#161817] px-4 text-sm tabular-nums text-[#F2F2EE]"
                >
                  {RESERVATION_TIME_SLOTS.map((slot) => (
                    <option key={slot} value={slot} className="bg-[#0E1010] text-[#F2F2EE]">
                      {slot} hrs
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <span className="block text-xs font-medium text-[#9D9F9A]">Sector preferido</span>
                <div className="mt-1.5 grid grid-cols-3 gap-1.5">
                  {ZONE_OPTIONS.map((zone) => {
                    const selected = reservationForm.zone === zone;
                    return (
                      <button
                        key={zone}
                        type="button"
                        onClick={() => setReservationForm({ ...reservationForm, zone })}
                        className={cn(
                          'h-11 cursor-pointer rounded-full text-xs font-medium transition-colors duration-200',
                          selected
                            ? 'bg-[#154A45] font-semibold text-[#F2F2EE]'
                            : 'bg-[#161817] text-[#9D9F9A] hover:bg-[#123330] hover:text-[#F2F2EE]'
                        )}
                      >
                        {zone}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div>
              <label
                htmlFor="res-notes"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#9D9F9A]"
              >
                <MessageSquare className="h-3.5 w-3.5 text-[#C8B674]" strokeWidth={1.5} />
                <span>Comentarios o celebración (opcional)</span>
              </label>
              <textarea
                id="res-notes"
                rows={3}
                value={reservationForm.notes}
                onChange={(e) =>
                  setReservationForm({ ...reservationForm, notes: e.target.value })
                }
                placeholder="Ej. cumpleaños, patio techado, cerca del escenario"
                className="mt-1.5 w-full resize-none rounded-2xl bg-[#161817] px-4 py-3 text-sm text-[#F2F2EE] placeholder:text-[#9D9F9A]/60 transition-colors duration-200 focus:bg-[#1E2120]"
              />
            </div>

            {copiedFeedback ? (
              <p className="flex items-center gap-2 rounded-2xl bg-[#103734] px-4 py-2.5 text-xs text-[#E3D5A0]">
                <Check className="h-4 w-4 shrink-0 text-[#C8B674]" strokeWidth={1.8} />
                <span>Mensaje copiado. Pégalo en el DM de {SITE_CONFIG.instagramHandle}.</span>
              </p>
            ) : null}

            {reservationError ? (
              <p className="rounded-2xl bg-[#2C1E1C] px-4 py-2.5 text-xs text-[#F2F2EE]">
                {reservationError}
              </p>
            ) : null}
          </form>
        </div>

        {/* Sticky footer CTA */}
        <div className="bg-[#0A0B0B] px-6 py-5">
          <Button
            type="submit"
            form="instagram-reservation-form"
            variant="emerald"
            size="lg"
            className="w-full bg-[#154A45] font-semibold text-[#F2F2EE] before:bg-[#1D6059] hover:text-[#F2F2EE]"
          >
            <InstagramIcon className="h-4 w-4" />
            <span>Copiar y reservar por DM</span>
          </Button>

          <button
            type="button"
            onClick={handleEmailFallback}
            className="mt-3 flex w-full cursor-pointer items-center justify-center gap-1.5 text-xs text-[#9D9F9A] transition-colors duration-200 hover:text-[#F2F2EE]"
          >
            <Mail className="h-3.5 w-3.5 text-[#C8B674]" strokeWidth={1.6} />
            <span>O enviar solicitud a {SITE_CONFIG.email}</span>
          </button>
        </div>
      </aside>
    </div>
  );
}
