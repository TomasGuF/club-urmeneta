import { ArrowDown, ArrowRight, CalendarCheck } from 'lucide-react';
import { Button, ButtonLink } from '@/components/ui/button';
import { ClubUrmenetaHeroMark } from '@/components/ui/club-urmeneta-hero-mark';
import { SITE_CONFIG } from '@/data/config';
import { isModifiedClick } from '@/utils/navigation';

interface HeroProps {
  onOpenReservation: () => void;
  onOpenCarta: () => void;
}

export function Hero({ onOpenReservation, onOpenCarta }: HeroProps) {
  return (
    <section
      id="inicio"
      className="relative flex min-h-[94vh] flex-col items-center justify-center overflow-hidden bg-[#0D2623] pt-24 pb-24 text-[#F2F2EE] sm:pt-28 sm:pb-28 no-print"
    >
      {/* Clear, luminous real nocturnal terrace photo dissolving gently only near the bottom edge into #0D2623 */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <img
          src="/images/hero-club.jpg"
          alt=""
          fetchPriority="high"
          decoding="sync"
          className="h-full w-full object-cover object-center"
          style={{
            WebkitMaskImage:
              'linear-gradient(to bottom, rgba(0, 0, 0, 1) 0%, rgba(0, 0, 0, 1) 62%, rgba(0, 0, 0, 0.55) 82%, rgba(0, 0, 0, 0) 97%)',
            maskImage:
              'linear-gradient(to bottom, rgba(0, 0, 0, 1) 0%, rgba(0, 0, 0, 1) 62%, rgba(0, 0, 0, 0.55) 82%, rgba(0, 0, 0, 0) 97%)',
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background: [
              'linear-gradient(to bottom, rgba(6, 13, 12, 0.52) 0%, rgba(7, 15, 14, 0.14) 22%, rgba(8, 18, 17, 0.22) 52%, rgba(13, 38, 35, 0.72) 78%, #0D2623 96%, #0D2623 100%)',
              'radial-gradient(ellipse 52% 44% at 50% 42%, rgba(6, 15, 14, 0.46) 0%, rgba(6, 15, 14, 0.12) 62%, rgba(6, 15, 14, 0) 100%)',
            ].join(', '),
          }}
        />
      </div>

      {/* Centered minimalist editorial composition with pure-vector official Club Urmeneta crest */}
      <div className="relative z-10 mx-auto flex w-full max-w-4xl flex-col items-center px-5 text-center sm:px-8">
        <p className="eyebrow text-[#F2F2EE]/85 drop-shadow-[0_1px_10px_rgba(0,0,0,0.65)]">
          {SITE_CONFIG.eyebrowLocation}
        </p>

        <h1
          className="mt-4 w-full sm:mt-5"
          aria-label="Club Urmeneta — Loungebar & Restaurant · By La Barra · Limache"
        >
          <ClubUrmenetaHeroMark className="drop-shadow-[0_6px_28px_rgba(0,0,0,0.65)]" />
          <span className="sr-only">
            Club Urmeneta — Loungebar &amp; Restaurant · By La Barra · Limache
          </span>
        </h1>

        {/* Two serene Flow Hover rounded pill CTAs */}
        <div className="mt-7 flex flex-wrap items-center justify-center gap-3 sm:mt-8">
          <ButtonLink
            href="/carta"
            variant="primary"
            size="lg"
            onClick={(e) => {
              if (isModifiedClick(e)) return;
              e.preventDefault();
              onOpenCarta();
            }}
          >
            <span>Ver carta</span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
              strokeWidth={1.7}
            />
          </ButtonLink>

          <Button
            variant="heroGhost"
            size="lg"
            onClick={onOpenReservation}
            className="backdrop-blur-xs"
          >
            <CalendarCheck className="h-4 w-4" strokeWidth={1.6} />
            <span>Reservar mesa</span>
          </Button>
        </div>

        {/* Quiet architectural service cadence */}
        <p className="mt-8 text-[11px] font-medium uppercase tracking-[0.26em] text-[#F2F2EE]/70 drop-shadow-[0_1px_8px_rgba(0,0,0,0.65)] sm:mt-9">
          Coctelería · Burgers &amp; Sushi · Terraza · Música en vivo
        </p>
      </div>

      {/* Subtle scroll cue */}
      <ButtonLink
        href="#destacados"
        variant="iconDark"
        size="icon"
        aria-label="Explorar destacados"
        className="relative z-10 mt-8 bg-[#FFFFFF]/12 text-[#F2F2EE] backdrop-blur-xs sm:mt-9"
      >
        <ArrowDown className="h-4 w-4" strokeWidth={1.6} />
      </ButtonLink>
    </section>
  );
}
