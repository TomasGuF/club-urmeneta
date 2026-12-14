import { FeaturedShowcase } from '@/components/ui/featured-showcase';
import { FEATURED_FAMILIES, type MenuCategory } from '@/data/menu';

interface FeaturedSectionProps {
  onSelectCategory: (category: MenuCategory) => void;
  onSelectSection: (sectionId: 'eventos' | 'horarios') => void;
  onOpenReservation: () => void;
}

export function FeaturedSection({
  onSelectCategory,
  onSelectSection,
  onOpenReservation,
}: FeaturedSectionProps) {
  return (
    <section
      id="destacados"
      className="relative -mt-px scroll-mt-20 bg-linear-to-b from-[#0D2623] via-[#0B1E1B] to-[#0A0B0B] pt-14 pb-20 text-[#F2F2EE] lg:pt-20 lg:pb-28 no-print"
    >
      <FeaturedShowcase
        items={FEATURED_FAMILIES}
        onSelectCategory={onSelectCategory}
        onSelectSection={onSelectSection}
        onOpenReservation={onOpenReservation}
      />
    </section>
  );
}
