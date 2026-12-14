import { ArrowLeft, CalendarCheck, Ticket } from 'lucide-react';
import { GoogleMapsIcon, InstagramIcon } from '@/components/ui/brand-icons';
import { Button, ButtonLink } from '@/components/ui/button';
import { MenuSection } from '@/components/MenuSection';
import { SITE_CONFIG, type StoreStatus } from '@/data/config';
import { MENU_PILLARS, type MenuCategory, type MenuPillar } from '@/data/menu';
import { isModifiedClick } from '@/utils/navigation';

interface CartaPageProps {
  storeStatus: StoreStatus;
  activePillar: MenuPillar | null;
  activeCategory: MenuCategory | null;
  highlightedItemId: string | null;
  onPillarChange: (pillar: MenuPillar | null) => void;
  onCategoryChange: (category: MenuCategory) => void;
  onOpenReservation: () => void;
  onOpenRecommender: () => void;
  onNavigateHome: (sectionHash?: string) => void;
}

const CURRENT_YEAR = new Date().getFullYear();

export function CartaPage({
  storeStatus,
  activePillar,
  activeCategory,
  highlightedItemId,
  onPillarChange,
  onCategoryChange,
  onOpenReservation,
  onOpenRecommender,
  onNavigateHome,
}: CartaPageProps) {
  const activePillarLabel = activePillar
    ? MENU_PILLARS.find((p) => p.id === activePillar)?.label
    : null;

  const handleHomeLink = (sectionHash?: string) => (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (isModifiedClick(e)) return;
    e.preventDefault();
    onNavigateHome(sectionHash);
  };

  return (
    <div className="relative isolate min-h-screen bg-[#071917] text-[#F2F2EE]">
      {/* Atmospheric fixed backdrop: Avenida Urmeneta tree tunnel glazed in dark Club Urmeneta emerald */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#061816] no-print"
      >
        <img
          src="/images/carta-urmeneta-bg.jpg"
          alt=""
          className="h-full w-full scale-[1.02] object-cover object-[center_58%] opacity-[0.60]"
        />
        <div className="absolute inset-0 bg-[#0A2522]/45 mix-blend-multiply" />
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 72% 66% at 50% 46%, rgba(12, 42, 39, 0.16) 0%, rgba(5, 19, 17, 0.72) 100%)',
          }}
        />
        <div className="absolute inset-0 bg-linear-to-b from-[#061816]/62 via-[#0A2522]/28 to-[#051412]/78" />
      </div>

      {/* Dedicated minimalist QR header in subtle dark emerald glass */}
      <header className="sticky top-0 z-40 h-16 bg-[#071917]/78 backdrop-blur-md no-print">
        <div className="mx-auto flex h-full max-w-5xl items-center justify-between gap-2 px-4 sm:gap-4 sm:px-8">
          <div className="flex min-w-0 items-center gap-2 sm:gap-4">
            {activePillar ? (
              <button
                type="button"
                onClick={() => onPillarChange(null)}
                className="group inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-full py-1.5 pr-1 text-xs font-medium text-[#B2C5C1] transition-colors duration-200 hover:text-[#F2F2EE] sm:gap-1.5 sm:pr-2"
              >
                <ArrowLeft
                  className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-0.5"
                  strokeWidth={1.6}
                />
                <span>Carta</span>
              </button>
            ) : (
              <a
                href="/"
                onClick={handleHomeLink()}
                className="group inline-flex shrink-0 items-center gap-1 rounded-full py-1.5 pr-1 text-xs font-medium text-[#B2C5C1] transition-colors duration-200 hover:text-[#F2F2EE] sm:gap-1.5 sm:pr-2"
              >
                <ArrowLeft
                  className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-0.5"
                  strokeWidth={1.6}
                />
                <span>Inicio</span>
              </a>
            )}

            <span className="h-4 w-px shrink-0 bg-[#FFFFFF]/[0.14]" aria-hidden="true" />

            <div className="inline-flex min-w-0 items-center gap-1.5 sm:gap-2">
              <img
                src="/images/logo-mark.svg"
                alt=""
                aria-hidden="true"
                className="h-5 w-5 shrink-0 sm:h-6 sm:w-6"
              />
              <span className="truncate whitespace-nowrap text-[11px] font-semibold uppercase tracking-[0.14em] text-[#F2F2EE] sm:text-xs sm:tracking-[0.2em]">
                {activePillarLabel ?? 'CLUB URMENETA'}
              </span>
            </div>
          </div>

          <Button
            variant="primary"
            size="sm"
            onClick={onOpenReservation}
            className="px-3 sm:px-4"
            aria-label="Reservar mesa"
          >
            <CalendarCheck className="h-4 w-4" strokeWidth={1.6} />
            <span className="hidden sm:inline">Reservar mesa</span>
            <span className="sm:hidden">Reservar</span>
          </Button>
        </div>
      </header>

      <main className="relative z-10">
        <MenuSection
          storeStatus={storeStatus}
          activePillar={activePillar}
          activeCategory={activeCategory}
          onPillarChange={onPillarChange}
          onCategoryChange={onCategoryChange}
          highlightedItemId={highlightedItemId}
          onOpenRecommender={onOpenRecommender}
        />
      </main>

      {/* Clean standalone QR footer in subtle dark emerald glass */}
      <footer className="relative z-10 bg-[#061513]/85 py-12 text-[#F2F2EE] backdrop-blur-md no-print">
        <div className="mx-auto flex max-w-5xl flex-col items-center px-5 text-center sm:px-8">
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-medium uppercase tracking-[0.18em] text-[#B2C5C1]">
            <a
              href="/"
              onClick={handleHomeLink()}
              className="transition-colors duration-200 hover:text-[#F2F2EE]"
            >
              Inicio
            </a>
            <a
              href="/#eventos"
              onClick={handleHomeLink('eventos')}
              className="transition-colors duration-200 hover:text-[#F2F2EE]"
            >
              Eventos
            </a>
            <a
              href="/#horarios"
              onClick={handleHomeLink('horarios')}
              className="transition-colors duration-200 hover:text-[#F2F2EE]"
            >
              Horarios
            </a>
          </div>

          <nav
            className="mt-6 flex flex-wrap items-center justify-center gap-2.5"
            aria-label="Canales oficiales de Club Urmeneta"
          >
            <ButtonLink
              href={SITE_CONFIG.instagramUrl}
              target="_blank"
              rel="noreferrer"
              variant="emeraldSurface"
              size="sm"
            >
              <InstagramIcon className="h-4 w-4 text-current" />
              <span>Instagram</span>
            </ButtonLink>

            <ButtonLink
              href={SITE_CONFIG.vestiUrl}
              target="_blank"
              rel="noreferrer"
              variant="emeraldSurface"
              size="sm"
            >
              <Ticket className="h-4 w-4" strokeWidth={1.6} />
              <span>Entradas Vesti</span>
            </ButtonLink>

            <ButtonLink
              href={SITE_CONFIG.googleMapsUrl}
              target="_blank"
              rel="noreferrer"
              variant="emeraldSurface"
              size="sm"
            >
              <GoogleMapsIcon className="h-4 w-4" />
              <span>Google Maps</span>
            </ButtonLink>
          </nav>

          <p className="mt-7 text-xs text-[#9CB3AE]">
            © {CURRENT_YEAR} {SITE_CONFIG.brandName} · {SITE_CONFIG.shortAddress}
          </p>
        </div>
      </footer>
    </div>
  );
}
