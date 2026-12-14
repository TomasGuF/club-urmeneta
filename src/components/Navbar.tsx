import { CalendarCheck, Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { isModifiedClick } from '@/utils/navigation';

interface NavbarProps {
  activeSection: string;
  onOpenReservation: () => void;
  onOpenCarta: () => void;
}

const NAV_LINKS = [
  { id: 'inicio', label: 'INICIO', href: '#inicio', isCarta: false },
  { id: 'destacados', label: 'DESTACADOS', href: '#destacados', isCarta: false },
  { id: 'galeria', label: 'GALERÍA', href: '#galeria', isCarta: false },
  { id: 'eventos', label: 'EVENTOS', href: '#eventos', isCarta: false },
  { id: 'carta', label: 'CARTA', href: '/carta', isCarta: true },
  { id: 'horarios', label: 'HORARIOS', href: '#horarios', isCarta: false },
];

export function Navbar({
  activeSection,
  onOpenReservation,
  onOpenCarta,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [overHero, setOverHero] = useState(true);

  useEffect(() => {
    const onScroll = () => {
      const threshold = Math.max(260, window.innerHeight * 0.72);
      setOverHero(window.scrollY < threshold);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const isSolidDark = !overHero || mobileOpen;

  return (
    <header
      className={cn(
        'fixed top-0 z-40 w-full py-4 transition-colors duration-200 no-print',
        isSolidDark
          ? 'bg-[#0A0B0B]/92 backdrop-blur-md shadow-[0_8px_24px_rgba(0,0,0,0.28)]'
          : 'bg-linear-to-b from-[#091F1C]/80 to-transparent'
      )}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 sm:px-8">
        {/* Clean minimalist nocturnal navigation — no duplicate logo on desktop */}
        <nav className="hidden items-center gap-8 lg:flex" aria-label="Navegación principal">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={
                  link.isCarta
                    ? (e) => {
                        if (isModifiedClick(e)) return;
                        e.preventDefault();
                        onOpenCarta();
                      }
                    : undefined
                }
                className={cn(
                  'group relative py-1 text-[11px] font-medium uppercase tracking-[0.2em] transition-colors duration-200',
                  isActive
                    ? 'text-[#F2F2EE]'
                    : 'text-[#9D9F9A] hover:text-[#F2F2EE]'
                )}
              >
                <span>{link.label}</span>
                <span
                  aria-hidden="true"
                  className={cn(
                    'absolute inset-x-0 -bottom-1 h-[2px] origin-center rounded-full transition-transform duration-200',
                    isActive
                      ? 'scale-x-100 bg-[#C8B674]'
                      : 'scale-x-0 bg-[#E3D5A0] group-hover:scale-x-100'
                  )}
                />
              </a>
            );
          })}
        </nav>

        <div className="hidden items-center lg:flex">
          <Button variant="primary" size="default" onClick={onOpenReservation}>
            <CalendarCheck className="h-4 w-4" strokeWidth={1.6} />
            <span>Reservar mesa</span>
          </Button>
        </div>

        {/* Mobile header with official vector tree emblem + wordmark */}
        <div className="flex w-full items-center justify-between lg:hidden">
          <a
            href="#inicio"
            className="inline-flex items-center gap-2"
            aria-label="Club Urmeneta — Ir al inicio"
          >
            <img
              src="/images/logo-mark.svg"
              alt=""
              aria-hidden="true"
              className="h-6 w-6"
            />
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#F2F2EE]">
              CLUB URMENETA
            </span>
          </a>

          <div className="flex items-center gap-2">
            <Button
              variant="primary"
              size="sm"
              onClick={onOpenReservation}
              className="px-3.5"
              aria-label="Reservar mesa"
            >
              <CalendarCheck className="h-4 w-4" strokeWidth={1.6} />
              <span>Reservar</span>
            </Button>

            <Button
              variant="iconDark"
              size="icon"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? (
                <X className="h-4 w-4" strokeWidth={1.6} />
              ) : (
                <Menu className="h-4 w-4" strokeWidth={1.6} />
              )}
            </Button>
          </div>
        </div>
      </div>

      {/* Obsidian mobile navigation panel */}
      {mobileOpen ? (
        <nav
          className="mt-3 bg-[#0F1010] px-5 py-6 lg:hidden"
          aria-label="Navegación móvil"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => {
                    setMobileOpen(false);
                    if (link.isCarta && !isModifiedClick(e)) {
                      e.preventDefault();
                      onOpenCarta();
                    }
                  }}
                  className={cn(
                    'rounded-full px-4 py-3 text-xs font-medium uppercase tracking-[0.2em] transition-colors duration-200',
                    isActive
                      ? 'bg-[#103734] text-[#E3D5A0]'
                      : 'text-[#F2F2EE] hover:bg-[#181A19]'
                  )}
                >
                  {link.label}
                </a>
              );
            })}
            <Button
              variant="primary"
              size="lg"
              onClick={() => {
                setMobileOpen(false);
                onOpenReservation();
              }}
              className="mt-4 w-full"
            >
              <CalendarCheck className="h-4 w-4" strokeWidth={1.6} />
              <span>Reservar mesa</span>
            </Button>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
