import {
  ArrowUpRight,
  CalendarCheck,
  CalendarClock,
  Clock,
  Mail,
  MapPin,
  Ticket,
} from 'lucide-react';
import { SectionEyebrow } from '@/components/ui/badge';
import { GoogleMapsIcon, InstagramIcon } from '@/components/ui/brand-icons';
import { Button, ButtonLink } from '@/components/ui/button';
import { SITE_CONFIG, type StoreStatus } from '@/data/config';
import { cn } from '@/lib/utils';

interface HoursLocationSectionProps {
  storeStatus: StoreStatus;
  onOpenReservation: () => void;
}

export function HoursLocationSection({
  storeStatus,
  onOpenReservation,
}: HoursLocationSectionProps) {
  return (
    <section
      id="horarios"
      className="scroll-mt-20 bg-[#0A0B0B] py-20 text-[#F2F2EE] lg:py-28 no-print"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Clean nocturnal header paired with live status pill */}
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-xl">
            <SectionEyebrow>HORARIOS Y UBICACIÓN</SectionEyebrow>
            <h2 className="mt-3 font-display text-3xl font-bold text-[#F2F2EE] sm:text-4xl">
              Encuéntranos en Av. Urmeneta 31.
            </h2>
          </div>

          <div
            className={cn(
              'inline-flex w-fit items-center gap-2 rounded-full px-4 py-2 text-xs font-medium',
              storeStatus.isOpen
                ? 'bg-[#103734] text-[#E3D5A0]'
                : 'bg-[#151716] text-[#9D9F9A]'
            )}
          >
            <Clock
              className={cn(
                'h-3.5 w-3.5',
                storeStatus.isOpen ? 'text-[#C8B674]' : 'text-[#9D9F9A]'
              )}
              strokeWidth={1.6}
            />
            <span>{storeStatus.headline}</span>
          </div>
        </div>

        {/* Balanced 12-column nocturnal editorial layout */}
        <div className="mt-10 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left column: Matte Obsidian Schedule Card + Verified Channels Card */}
          <div className="flex flex-col gap-5 lg:col-span-5">
            <div className="rounded-3xl bg-[#131514] p-6">
              <div className="flex items-center gap-3 pb-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#103734] text-[#C8B674]">
                  <CalendarClock className="h-4 w-4" strokeWidth={1.6} />
                </div>
                <div>
                  <h3 className="font-display text-base font-semibold text-[#F2F2EE]">
                    Horarios de atención
                  </h3>
                  <p className="text-xs text-[#9D9F9A]">
                    Salón, patio techado y barra nocturna
                  </p>
                </div>
              </div>

              <div className="mt-3 space-y-1">
                {SITE_CONFIG.schedule.map((row) => {
                  const isToday = row.dayIndex === storeStatus.todayIndex;
                  return (
                    <div
                      key={row.dayIndex}
                      className={cn(
                        'flex items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-sm transition-colors duration-200',
                        isToday
                          ? 'bg-[#102F2C] font-semibold text-[#F2F2EE]'
                          : 'text-[#9D9F9A]'
                      )}
                    >
                      <span className="flex items-center gap-2">
                        <span className={isToday ? 'text-[#F2F2EE]' : 'text-[#DFDFDA]'}>
                          {row.dayName}
                        </span>
                        {isToday ? (
                          <span className="rounded-full bg-[#C8B674] px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#0A0B0B]">
                            Hoy
                          </span>
                        ) : null}
                      </span>
                      <span
                        className={cn(
                          'text-right tabular-nums text-xs',
                          isToday ? 'text-[#E3D5A0]' : 'text-[#9D9F9A]'
                        )}
                      >
                        {row.display}
                      </span>
                    </div>
                  );
                })}
              </div>

              <p className="mt-4 pt-2 text-[11px] leading-relaxed text-[#9D9F9A]">
                {SITE_CONFIG.serviceNotes.highlights}
              </p>
            </div>

            <div className="rounded-3xl bg-[#131514] p-6">
              <div className="space-y-2.5">
                <a
                  href={SITE_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center justify-between gap-3 rounded-2xl bg-[#1A1C1B] p-3.5 transition-colors duration-200 hover:bg-[#222524]"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#103734] text-[#C8B674]">
                      <InstagramIcon className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[11px] text-[#9D9F9A]">
                        Instagram oficial · Reservas al DM
                      </p>
                      <p className="truncate text-sm font-semibold text-[#F2F2EE]">
                        {SITE_CONFIG.instagramHandle}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight
                    className="h-4 w-4 shrink-0 text-[#9D9F9A] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#C8B674]"
                    strokeWidth={1.6}
                  />
                </a>

                <a
                  href={SITE_CONFIG.vestiUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center justify-between gap-3 rounded-2xl bg-[#1A1C1B] p-3.5 transition-colors duration-200 hover:bg-[#222524]"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#111312] text-[#C8B674]">
                      <Ticket className="h-4 w-4" strokeWidth={1.6} />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[11px] text-[#9D9F9A]">
                        Ticketera oficial de eventos
                      </p>
                      <p className="truncate text-sm font-semibold text-[#F2F2EE]">
                        Entradas en Vesti.cl
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight
                    className="h-4 w-4 shrink-0 text-[#9D9F9A] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#C8B674]"
                    strokeWidth={1.6}
                  />
                </a>

                <a
                  href={SITE_CONFIG.emailHref}
                  className="group flex items-center justify-between gap-3 rounded-2xl bg-[#1A1C1B] p-3.5 transition-colors duration-200 hover:bg-[#222524]"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#111312] text-[#F2F2EE]">
                      <Mail className="h-4 w-4" strokeWidth={1.6} />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[11px] text-[#9D9F9A]">
                        Correo de contacto y eventos
                      </p>
                      <p className="truncate text-sm font-semibold text-[#F2F2EE]">
                        {SITE_CONFIG.email}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight
                    className="h-4 w-4 shrink-0 text-[#9D9F9A] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#C8B674]"
                    strokeWidth={1.6}
                  />
                </a>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                <Button variant="primary" size="default" onClick={onOpenReservation} className="w-full">
                  <CalendarCheck className="h-4 w-4" strokeWidth={1.7} />
                  <span>Reservar mesa</span>
                </Button>
                <ButtonLink
                  href={SITE_CONFIG.googleMapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  variant="darkSurface"
                  size="default"
                  className="w-full"
                >
                  <GoogleMapsIcon className="h-4 w-4" />
                  <span>Cómo llegar</span>
                </ButtonLink>
              </div>
            </div>
          </div>

          {/* Right column: Nocturnal obsidian Google Map + floating address card */}
          <div className="relative isolate overflow-hidden rounded-3xl bg-[#131514] lg:col-span-7">
            <iframe
              title="Ubicación de Club Urmeneta en Av. José Tomás Urmeneta 31, Limache"
              src={SITE_CONFIG.googleMapsEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="dark-map-frame block h-[420px] w-full border-0 sm:h-[480px] lg:h-full lg:min-h-[580px]"
            />

            <div className="absolute right-4 bottom-4 left-4 z-10 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-[#0A0B0B]/95 px-5 py-4 text-[#F2F2EE] shadow-[0_14px_36px_rgba(0,0,0,0.5)] sm:right-auto sm:max-w-md">
              <div className="flex items-start gap-3">
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#103734] text-[#C8B674]">
                  <MapPin className="h-4 w-4" strokeWidth={1.6} />
                </span>
                <div>
                  <p className="font-display text-sm font-semibold text-[#F2F2EE]">
                    Av. José Tomás Urmeneta 31
                  </p>
                  <p className="mt-0.5 text-xs text-[#9D9F9A]">
                    Limache · A pasos de la Estación Limache
                  </p>
                </div>
              </div>

              <a
                href={SITE_CONFIG.googleMapsUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#181A19] px-3.5 py-2 text-xs font-medium text-[#F2F2EE] transition-colors duration-200 hover:bg-[#C8B674] hover:text-[#0A0B0B]"
              >
                <GoogleMapsIcon className="h-3.5 w-3.5" />
                <span>Abrir mapa</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
