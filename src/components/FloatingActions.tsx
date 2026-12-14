import { InstagramIcon } from '@/components/ui/brand-icons';
import { ButtonLink } from '@/components/ui/button';
import { SITE_CONFIG } from '@/data/config';

export function FloatingActions() {
  return (
    <div className="fixed right-4 bottom-4 z-30 flex flex-col items-end gap-2.5 sm:right-6 sm:bottom-6 no-print">
      <ButtonLink
        href={SITE_CONFIG.instagramDmUrl}
        target="_blank"
        rel="noreferrer"
        variant="emerald"
        size="icon-lg"
        aria-label="Escribir a Club Urmeneta por DM en Instagram"
        title="DM @cluburmeneta"
        className="bg-[#0B2320] shadow-[0_10px_28px_rgba(0,0,0,0.5)] before:bg-[#C8B674] hover:scale-105 hover:text-[#0A0B0B]"
      >
        <InstagramIcon className="h-5 w-5 text-[#E3D5A0] transition-colors duration-300 group-hover:text-[#0A0B0B]" />
      </ButtonLink>
    </div>
  );
}
