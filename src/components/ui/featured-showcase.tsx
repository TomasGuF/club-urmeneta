import { ArrowRight, CalendarCheck, Star } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { SectionEyebrow } from '@/components/ui/badge';
import { GoogleMapsIcon } from '@/components/ui/brand-icons';
import { Button } from '@/components/ui/button';
import { SITE_CONFIG, formatCLP } from '@/data/config';
import type { FeaturedFamily, MenuCategory } from '@/data/menu';
import { cn } from '@/lib/utils';

export interface FeaturedShowcaseProps {
  items: FeaturedFamily[];
  onSelectCategory: (category: MenuCategory) => void;
  onSelectSection: (sectionId: 'eventos' | 'horarios') => void;
  onOpenReservation: () => void;
  autoplayDelay?: number;
  className?: string;
}

const FIVE_STARS = [0, 1, 2, 3, 4] as const;

/**
 * Minimalist Cinematic Horizontal Accordion (Desktop) + Compact Uncluttered Showcase (Mobile):
 * - Zero redundant playback buttons, zero counter noise, zero floating tags over photography.
 * - Optional pricing (omitted cleanly on Ambiente).
 * - Synchronized verified Google Maps review visible alongside the active specialty on desktop & mobile.
 */
export function FeaturedShowcase({
  items,
  onSelectCategory,
  onSelectSection,
  onOpenReservation,
  autoplayDelay = 6200,
  className,
}: FeaturedShowcaseProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [current, setCurrent] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isInView, setIsInView] = useState(false);

  const count = items.length;

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setIsInView(Boolean(entry?.isIntersecting)),
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const isAutoplayActive = isInView && !isHovered && count > 1;

  useEffect(() => {
    if (!isAutoplayActive) return;
    const id = window.setTimeout(() => {
      setCurrent((prev) => (prev + 1) % count);
    }, autoplayDelay);
    return () => window.clearTimeout(id);
  }, [isAutoplayActive, current, count, autoplayDelay]);

  const goTo = useCallback(
    (index: number) => {
      setCurrent(((index % count) + count) % count);
    },
    [count]
  );

  const goPrev = useCallback(() => {
    setCurrent((prev) => (prev - 1 + count) % count);
  }, [count]);

  const goNext = useCallback(() => {
    setCurrent((prev) => (prev + 1) % count);
  }, [count]);

  const handlePrimaryAction = (item: FeaturedFamily) => {
    if (item.targetCategory) {
      onSelectCategory(item.targetCategory);
    } else if (item.targetSection) {
      onSelectSection(item.targetSection);
    }
  };

  const activeItem = items[current] ?? items[0];

  return (
    <div
      ref={containerRef}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={cn('mx-auto flex max-w-6xl flex-col gap-6 px-5 sm:px-8 lg:gap-7', className)}
    >
      {/* Clean minimalist editorial header */}
      <div className="max-w-xl">
        <SectionEyebrow>DESTACADOS DEL CLUB</SectionEyebrow>
        <h2 className="mt-3 font-display text-3xl font-bold text-[#F2F2EE] sm:text-4xl">
          Cuatro formas de vivir la noche.
        </h2>
      </div>

      {/* DESKTOP (lg+): Clean 4-Panel Cinematic Horizontal Accordion — zero floating tags on image */}
      <div
        className="hidden h-[470px] w-full gap-3 lg:flex xl:h-[500px]"
        role="tablist"
        aria-label="Especialidades destacadas de Club Urmeneta"
      >
        {items.map((item, index) => {
          const isActive = index === current;
          const idxLabel = String(index + 1).padStart(2, '0');

          return (
            <div
              key={item.id}
              role="tab"
              tabIndex={0}
              aria-selected={isActive}
              aria-label={`${item.shortLabel}: ${item.title}`}
              onClick={() => goTo(index)}
              onMouseEnter={() => goTo(index)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  goTo(index);
                } else if (e.key === 'ArrowRight') {
                  e.preventDefault();
                  goNext();
                } else if (e.key === 'ArrowLeft') {
                  e.preventDefault();
                  goPrev();
                }
              }}
              className={cn(
                'group relative flex min-w-0 cursor-pointer flex-col justify-end overflow-hidden rounded-3xl bg-[#101413] outline-none transition-[flex-grow,box-shadow] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:ring-2 focus-visible:ring-[#C8B674]',
                isActive
                  ? 'flex-[4.4] shadow-[0_24px_60px_rgba(0,0,0,0.55)]'
                  : 'flex-[0.9] hover:flex-[1.08]'
              )}
            >
              {/* Pure unobstructed real photography */}
              <img
                src={item.plateImage}
                alt={item.title}
                className={cn(
                  'pointer-events-none absolute inset-0 h-full w-full object-cover contrast-[1.03] saturate-[1.04] transition-[transform,opacity,filter] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]',
                  isActive
                    ? 'scale-100 opacity-95 blur-0'
                    : 'scale-[1.08] opacity-45 grayscale-[16%] group-hover:scale-[1.04] group-hover:opacity-68'
                )}
              />

              {/* Bottom-weighted gradient scrim — top stays clean and bright */}
              <div
                aria-hidden="true"
                className={cn(
                  'pointer-events-none absolute inset-0 transition-opacity duration-500',
                  isActive
                    ? 'bg-linear-to-t from-[#060808]/95 via-[#070B0A]/48 to-transparent'
                    : 'bg-linear-to-t from-[#060808]/92 via-[#070C0B]/52 to-[#070C0B]/62'
                )}
              />

              {/* COLLAPSED BLADE CONTENT (minimalist number + vertical title) */}
              {!isActive ? (
                <div className="relative z-10 flex h-full flex-col items-center justify-between px-3 py-6">
                  <span className="text-[11px] font-semibold tracking-[0.22em] tabular-nums text-[#C8B674]/85">
                    {idxLabel}
                  </span>

                  <div className="flex flex-col items-center gap-3">
                    <span className="h-8 w-px bg-[#C8B674]/35 transition-all duration-300 group-hover:h-11 group-hover:bg-[#C8B674]" />
                    <span className="whitespace-nowrap text-[11px] font-semibold uppercase tracking-[0.26em] text-[#F2F2EE]/85 transition-colors duration-200 group-hover:text-[#F2F2EE] [writing-mode:vertical-rl] rotate-180">
                      {item.shortLabel}
                    </span>
                  </div>
                </div>
              ) : (
                /* EXPANDED ACTIVE PANEL CONTENT — clean editorial bottom block only */
                <>
                  <div
                    key={`panel-copy-${item.id}`}
                    className="relative z-10 flex flex-col justify-end p-7 xl:p-8"
                  >
                    <p className="featured-copy-enter text-[11px] font-medium uppercase tracking-[0.22em] text-[#C8B674]">
                      <span className="tabular-nums">{idxLabel}</span>
                      <span className="mx-2 opacity-50">·</span>
                      <span>{item.tag}</span>
                      {typeof item.fromPrice === 'number' ? (
                        <>
                          <span className="mx-2 opacity-50">·</span>
                          <span className="tabular-nums text-[#F2F2EE]/80">
                            Desde {formatCLP(item.fromPrice)}
                          </span>
                        </>
                      ) : null}
                    </p>

                    <h3 className="featured-copy-enter featured-copy-delay-1 font-display mt-2.5 max-w-lg text-2xl leading-[1.15] font-bold text-balance text-[#F2F2EE] xl:text-[32px]">
                      {item.title}
                    </h3>

                    <p className="featured-copy-enter featured-copy-delay-2 mt-2.5 max-w-lg text-sm leading-relaxed text-[#D8DDD9]/88 xl:text-[15px]">
                      {item.description}
                    </p>

                    <div className="featured-copy-enter featured-copy-delay-3 mt-6 flex flex-wrap items-center gap-3">
                      <Button
                        variant="primary"
                        size="default"
                        onClick={(e) => {
                          e.stopPropagation();
                          handlePrimaryAction(item);
                        }}
                      >
                        <span>{item.linkLabel}</span>
                        <ArrowRight
                          className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5"
                          strokeWidth={1.7}
                        />
                      </Button>

                      <Button
                        variant="heroGhost"
                        size="default"
                        onClick={(e) => {
                          e.stopPropagation();
                          onOpenReservation();
                        }}
                      >
                        <CalendarCheck className="h-4 w-4" strokeWidth={1.6} />
                        <span>Reservar mesa</span>
                      </Button>
                    </div>
                  </div>

                  {/* Subtle bottom autoplay progress filament */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-[2px] bg-[#FFFFFF]/10"
                  >
                    <span
                      key={`prog-d-${current}-${isAutoplayActive ? 'run' : 'hold'}`}
                      className={cn(
                        'block h-full w-full bg-[#C8B674]',
                        isAutoplayActive ? 'featured-progress-bar' : 'scale-x-100'
                      )}
                      style={
                        isAutoplayActive
                          ? { animationDuration: `${autoplayDelay}ms` }
                          : undefined
                      }
                    />
                  </div>
                </>
              )}
            </div>
          );
        })}
      </div>

      {/* MOBILE / TABLET (< lg): Compact 2x2 selector + clean unobstructed photo card so the Google review stays visible right below */}
      <div className="flex flex-col gap-4 lg:hidden">
        <div
          className="grid grid-cols-2 gap-2"
          role="tablist"
          aria-label="Especialidades destacadas de Club Urmeneta"
        >
          {items.map((item, index) => {
            const isActive = index === current;
            const idxLabel = String(index + 1).padStart(2, '0');
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => goTo(index)}
                className={cn(
                  'inline-flex cursor-pointer items-center justify-center gap-2 rounded-full px-3.5 py-2 text-xs font-medium transition-colors duration-200',
                  isActive
                    ? 'bg-[#103734] font-semibold text-[#E3D5A0]'
                    : 'bg-[#151817] text-[#9D9F9A] hover:text-[#F2F2EE]'
                )}
              >
                <span className="text-[10px] tabular-nums opacity-75">{idxLabel}</span>
                <span className="truncate">{item.shortLabel}</span>
              </button>
            );
          })}
        </div>

        {/* Clean single active card: pure photo on top (zero badges), editorial copy below */}
        <article className="relative overflow-hidden rounded-3xl bg-[#121514]">
          <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0E1110]">
            {items.map((item, index) => {
              const isActive = index === current;
              return (
                <img
                  key={item.id}
                  src={item.plateImage}
                  alt={item.title}
                  aria-hidden={!isActive}
                  className={cn(
                    'absolute inset-0 h-full w-full object-cover transition-[opacity,transform] duration-600 ease-[cubic-bezier(0.22,1,0.36,1)]',
                    isActive
                      ? 'z-10 scale-100 opacity-100'
                      : 'pointer-events-none z-0 scale-[1.04] opacity-0'
                  )}
                />
              );
            })}
          </div>

          <div key={`mob-copy-${activeItem.id}`} className="p-5">
            <p className="featured-copy-enter text-[11px] font-medium uppercase tracking-[0.2em] text-[#C8B674]">
              <span>{activeItem.tag}</span>
              {typeof activeItem.fromPrice === 'number' ? (
                <>
                  <span className="mx-2 opacity-50">·</span>
                  <span className="tabular-nums text-[#9D9F9A]">
                    Desde {formatCLP(activeItem.fromPrice)}
                  </span>
                </>
              ) : null}
            </p>

            <h3 className="featured-copy-enter featured-copy-delay-1 font-display mt-2 text-xl leading-snug font-bold text-[#F2F2EE]">
              {activeItem.title}
            </h3>

            <p className="featured-copy-enter featured-copy-delay-2 mt-2 text-xs leading-relaxed text-[#9D9F9A] sm:text-sm">
              {activeItem.description}
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-2.5">
              <Button
                variant="primary"
                size="sm"
                onClick={() => handlePrimaryAction(activeItem)}
              >
                <span>{activeItem.linkLabel}</span>
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.7} />
              </Button>
              <Button variant="darkSurface" size="sm" onClick={onOpenReservation}>
                <CalendarCheck className="h-3.5 w-3.5" strokeWidth={1.6} />
                <span>Reservar mesa</span>
              </Button>
            </div>
          </div>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-[#FFFFFF]/10"
          >
            <span
              key={`prog-m-${current}-${isAutoplayActive ? 'run' : 'hold'}`}
              className={cn(
                'block h-full w-full bg-[#C8B674]',
                isAutoplayActive ? 'featured-progress-bar' : 'scale-x-100'
              )}
              style={
                isAutoplayActive
                  ? { animationDuration: `${autoplayDelay}ms` }
                  : undefined
              }
            />
          </div>
        </article>
      </div>

      {/* Synchronized Verified Google Maps Review Strip — always crisp & visible on Desktop and Mobile */}
      <div className="rounded-2xl bg-[#121514]/94 p-5 sm:px-7 sm:py-6">
        <div
          key={`review-${activeItem.id}`}
          className="featured-review-enter grid grid-cols-1 items-center gap-4 lg:grid-cols-12 lg:gap-8"
        >
          {/* Left: Real verbatim review quote */}
          <div className="lg:col-span-8">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
              <div
                className="flex items-center gap-1"
                aria-label={`Calificación ${activeItem.guestRating} de 5 estrellas en Google`}
              >
                {FIVE_STARS.map((starIdx) => (
                  <Star
                    key={starIdx}
                    className={cn(
                      'h-3.5 w-3.5',
                      starIdx < activeItem.guestRating
                        ? 'fill-[#C8B674] text-[#C8B674]'
                        : 'text-[#3A3E3C]'
                    )}
                    strokeWidth={1.5}
                  />
                ))}
                <span className="ml-1.5 text-xs font-semibold tabular-nums text-[#F2F2EE]">
                  {activeItem.guestRating}.0
                </span>
              </div>

              <span className="text-[11px] uppercase tracking-[0.18em] text-[#C8B674]/85">
                Opinión sobre {activeItem.shortLabel}
              </span>
            </div>

            <p className="mt-2.5 text-sm leading-relaxed text-[#F2F2EE]/92 sm:text-[15px]">
              “{activeItem.guestComment}”
            </p>
          </div>

          {/* Right: Author + Google Maps verified badge */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 lg:col-span-4 lg:flex-col lg:items-end lg:pt-0">
            <div className="flex items-center gap-3">
              <div
                className="flex size-9 shrink-0 items-center justify-center rounded-full bg-[#103734] text-xs font-semibold tracking-wider text-[#E3D5A0]"
                aria-hidden="true"
              >
                {activeItem.guestInitials}
              </div>
              <div className="min-w-0">
                <p className="truncate text-xs font-semibold text-[#F2F2EE]">
                  {activeItem.guestName}
                </p>
                <p className="truncate text-[11px] text-[#9D9F9A]">
                  {activeItem.guestDate}
                </p>
              </div>
            </div>

            <a
              href={SITE_CONFIG.googleMapsUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#191C1B] px-3.5 py-1.5 text-[11px] font-medium text-[#9D9F9A] transition-colors duration-200 hover:bg-[#103734] hover:text-[#E3D5A0]"
            >
              <GoogleMapsIcon className="h-3.5 w-3.5 shrink-0" />
              <span>
                Google · {SITE_CONFIG.googleRating} ({SITE_CONFIG.googleReviewsCount})
              </span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
