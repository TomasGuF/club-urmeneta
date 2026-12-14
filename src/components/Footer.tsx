import { Ticket } from 'lucide-react';
import { GoogleMapsIcon, InstagramIcon } from '@/components/ui/brand-icons';
import { ButtonLink } from '@/components/ui/button';
import { SITE_CONFIG } from '@/data/config';

const CURRENT_YEAR = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="bg-linear-to-b from-[#0D2825] via-[#0F312E] to-[#103734] py-16 text-[#F2F2EE] lg:py-20 no-print">
      <div className="mx-auto flex max-w-6xl flex-col items-center px-5 text-center sm:px-8">
        <div className="flex flex-col items-center">
          <img
            src="/images/logo-club-urmeneta.svg"
            alt="Club Urmeneta — Loungebar & Restaurant · By La Barra"
            className="h-32 w-auto sm:h-36"
          />
        </div>

        <p className="mt-4 text-xs uppercase tracking-[0.2em] text-[#B2C5C1]">
          {SITE_CONFIG.shortAddress} · By La Barra
        </p>

        <nav
          className="mt-8 flex flex-wrap items-center justify-center gap-3"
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

        <p className="mt-10 text-xs text-[#9CB3AE]">
          © {CURRENT_YEAR} {SITE_CONFIG.brandName} · {SITE_CONFIG.tagline}. Todos los derechos reservados.
        </p>
      </div>
    </footer>
  );
}
