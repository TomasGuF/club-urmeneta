import {
  ArrowRight,
  Clock,
  CupSoda,
  Leaf,
  Martini,
  Search,
  Sparkles,
  UtensilsCrossed,
  X,
} from 'lucide-react';
import { useMemo, useRef, useState, type ReactNode } from 'react';
import { Button } from '@/components/ui/button';
import { SharingBoardIcon, SushiRollIcon } from '@/components/ui/menu-icons';
import { SITE_CONFIG, formatCLP, type StoreStatus } from '@/data/config';
import {
  MENU_CATEGORIES,
  MENU_ITEMS,
  MENU_PILLARS,
  type MenuCategory,
  type MenuItem,
  type MenuPillar,
} from '@/data/menu';
import { cn } from '@/lib/utils';

interface MenuSectionProps {
  storeStatus: StoreStatus;
  activePillar: MenuPillar | null;
  activeCategory: MenuCategory | null;
  onPillarChange: (pillar: MenuPillar | null) => void;
  onCategoryChange: (category: MenuCategory) => void;
  highlightedItemId: string | null;
  onOpenRecommender: () => void;
}

const PILLAR_ICONS: Record<MenuPillar, ReactNode> = {
  barra: <Martini className="h-[18px] w-[18px]" strokeWidth={1.5} />,
  burgers: <UtensilsCrossed className="h-[18px] w-[18px]" strokeWidth={1.5} />,
  sushi: <SushiRollIcon className="h-[18px] w-[18px]" />,
  sinalcohol: <CupSoda className="h-[18px] w-[18px]" strokeWidth={1.5} />,
};

function isVeggieFoodDish(item: MenuItem): boolean {
  return (
    item.isVegetarian &&
    item.category !== 'spritz' &&
    item.category !== 'sour' &&
    item.category !== 'destilados' &&
    item.category !== 'cervezas' &&
    item.category !== 'sinalcohol'
  );
}

function getFallbackIconForCategory(category: MenuCategory): ReactNode {
  if (
    category === 'spritz' ||
    category === 'sour' ||
    category === 'destilados' ||
    category === 'cervezas'
  ) {
    return <Martini className="h-6 w-6 text-[#6D9089]" strokeWidth={1.4} />;
  }
  if (category === 'sushi') {
    return <SushiRollIcon className="h-6 w-6 text-[#6D9089]" />;
  }
  if (category === 'tablas' || category === 'papas') {
    return <SharingBoardIcon className="h-6 w-6 text-[#6D9089]" />;
  }
  if (category === 'sinalcohol') {
    return <CupSoda className="h-6 w-6 text-[#6D9089]" strokeWidth={1.4} />;
  }
  return <UtensilsCrossed className="h-6 w-6 text-[#6D9089]" strokeWidth={1.4} />;
}

export function MenuSection({
  storeStatus,
  activePillar,
  activeCategory,
  onPillarChange,
  onCategoryChange,
  highlightedItemId,
  onOpenRecommender,
}: MenuSectionProps) {
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [veggieOnly, setVeggieOnly] = useState(false);
  const searchInputRef = useRef<HTMLInputElement | null>(null);

  const currentPillarMeta = useMemo(
    () => (activePillar ? MENU_PILLARS.find((p) => p.id === activePillar) ?? null : null),
    [activePillar]
  );

  const pillarCategories = useMemo(
    () =>
      currentPillarMeta
        ? MENU_CATEGORIES.filter((cat) => currentPillarMeta.categories.includes(cat.id))
        : [],
    [currentPillarMeta]
  );

  const resolvedCategory: MenuCategory | null =
    activeCategory ?? pillarCategories[0]?.id ?? null;

  const activeCategoryMeta = useMemo(
    () =>
      resolvedCategory
        ? MENU_CATEGORIES.find((c) => c.id === resolvedCategory) ?? null
        : null,
    [resolvedCategory]
  );

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const isSearching = normalizedQuery.length > 0;
  const showVeggieFilter = activePillar === 'burgers' || activePillar === 'sushi';

  const visibleItems = useMemo(() => {
    if (isSearching) {
      return MENU_ITEMS.filter((item) => {
        const catLabel =
          MENU_CATEGORIES.find((c) => c.id === item.category)?.label ?? '';
        const haystack = `${item.name} ${item.description} ${catLabel}`.toLowerCase();
        return haystack.includes(normalizedQuery);
      });
    }

    if (!resolvedCategory) return [];

    if (showVeggieFilter && veggieOnly && currentPillarMeta) {
      return MENU_ITEMS.filter(
        (item) =>
          currentPillarMeta.categories.includes(item.category) && isVeggieFoodDish(item)
      );
    }

    return MENU_ITEMS.filter((item) => item.category === resolvedCategory);
  }, [
    isSearching,
    normalizedQuery,
    resolvedCategory,
    showVeggieFilter,
    veggieOnly,
    currentPillarMeta,
  ]);

  const handleSelectPillar = (pillarId: MenuPillar) => {
    setSearchQuery('');
    setSearchOpen(false);
    setVeggieOnly(false);
    onPillarChange(pillarId);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const handleSelectCategory = (catId: MenuCategory) => {
    setVeggieOnly(false);
    onCategoryChange(catId);
  };

  const openSearch = () => {
    setSearchOpen(true);
    window.requestAnimationFrame(() => {
      searchInputRef.current?.focus();
    });
  };

  const closeSearch = () => {
    setSearchQuery('');
    setSearchOpen(false);
  };

  // STEP 1: Clean, serene 4-button QR Portal Gate floating over dark-emerald Av. Urmeneta backdrop
  if (!currentPillarMeta) {
    return (
      <section
        id="carta"
        className="relative flex min-h-[calc(100vh-4rem)] flex-col items-center justify-center overflow-hidden bg-transparent px-5 py-12 text-[#F2F2EE] sm:px-8 no-print"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/3 left-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full opacity-55 blur-3xl"
          style={{
            background:
              'radial-gradient(circle, rgba(16, 55, 52, 0.55) 0%, rgba(7, 25, 23, 0) 70%)',
          }}
        />

        <div className="relative z-10 mx-auto flex w-full max-w-[360px] flex-col items-center text-center">
          <img
            src="/images/logo-club-urmeneta.svg"
            alt="Club Urmeneta — Loungebar & Restaurant · By La Barra"
            className="h-36 w-auto drop-shadow-[0_10px_28px_rgba(0,0,0,0.45)] sm:h-40"
          />

          <h1 className="sr-only">Carta Digital — Club Urmeneta Limache</h1>

          <div
            className="mt-8 flex w-full flex-col gap-3"
            role="navigation"
            aria-label="Secciones de la carta"
          >
            {MENU_PILLARS.map((pillar) => (
              <Button
                key={pillar.id}
                variant="emeraldSurface"
                size="lg"
                onClick={() => handleSelectPillar(pillar.id)}
                className="h-13 w-full justify-between bg-[#0B2623]/84 px-6 backdrop-blur-md shadow-[0_10px_28px_rgba(0,0,0,0.3)]"
              >
                <span className="inline-flex items-center gap-3">
                  <span className="text-[#C8B674] transition-colors duration-300 group-hover:text-[#0A0B0B]">
                    {PILLAR_ICONS[pillar.id]}
                  </span>
                  <span className="text-xs font-semibold uppercase tracking-[0.2em]">
                    {pillar.label}
                  </span>
                </span>
                <ArrowRight
                  className="h-4 w-4 opacity-70 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:opacity-100"
                  strokeWidth={1.5}
                />
              </Button>
            ))}
          </div>

          <button
            type="button"
            onClick={onOpenRecommender}
            className="group mt-7 inline-flex cursor-pointer flex-wrap items-center justify-center gap-1.5 py-1 text-sm text-[#C0D1CD] transition-colors duration-200 hover:text-[#F2F2EE]"
          >
            <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#C8B674]" strokeWidth={1.5} />
            <span>¿No sabes qué pedir?</span>
            <span className="font-medium text-[#E3D5A0] underline decoration-[#C8B674]/45 underline-offset-4 transition-colors duration-200 group-hover:text-[#F2F2EE] group-hover:decoration-[#F2F2EE]">
              Te ayudamos a elegir →
            </span>
          </button>

          <div className="mt-10 flex flex-col items-center gap-1.5 text-xs text-[#C0D1CD]">
            <span className="inline-flex items-center gap-1.5">
              <Clock
                className={`h-3.5 w-3.5 ${storeStatus.isOpen ? 'text-[#C8B674]' : 'text-[#C0D1CD]'}`}
                strokeWidth={1.5}
              />
              <span>{storeStatus.headline}</span>
            </span>
            <span className="text-[11px] uppercase tracking-[0.2em] text-[#A2B8B3]">
              {SITE_CONFIG.eyebrowLocation}
            </span>
          </div>
        </div>
      </section>
    );
  }

  // STEP 2: Focused single-subcategory view floating over dark-emerald Av. Urmeneta backdrop
  return (
    <section
      id="carta"
      className="min-h-[calc(100vh-4rem)] bg-transparent pb-20 text-[#F2F2EE] no-print"
    >
      <div className="sticky top-16 z-30 bg-[#071917]/78 backdrop-blur-md">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-5 py-3 sm:px-8">
          {searchOpen ? (
            <div className="relative flex w-full items-center">
              <Search
                className="pointer-events-none absolute left-3.5 h-4 w-4 text-[#A7BDB8]"
                strokeWidth={1.5}
              />
              <input
                ref={searchInputRef}
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Buscar spritz, burger, sushi, ceviche o schop..."
                aria-label="Buscar plato o trago en la carta"
                className="h-9 w-full rounded-full bg-[#0E2E2B]/90 pr-10 pl-10 text-sm text-[#F2F2EE] placeholder:text-[#9BB2AD] transition-colors duration-200 focus:bg-[#133A36]"
              />
              <button
                type="button"
                onClick={closeSearch}
                aria-label="Cerrar búsqueda"
                className="absolute right-3 inline-flex h-6 w-6 cursor-pointer items-center justify-center rounded-full text-[#A7BDB8] transition-colors duration-200 hover:text-[#F2F2EE]"
              >
                <X className="h-4 w-4" strokeWidth={1.6} />
              </button>
            </div>
          ) : (
            <>
              <div className="min-w-0 flex-1 overflow-x-auto no-scrollbar">
                <div
                  className="flex min-w-max items-center gap-6"
                  role="tablist"
                  aria-label={`Subcategorías de ${currentPillarMeta.label}`}
                >
                  {pillarCategories.map((cat) => {
                    const isActive = resolvedCategory === cat.id;
                    return (
                      <button
                        key={cat.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => handleSelectCategory(cat.id)}
                        className={cn(
                          'relative cursor-pointer py-2 text-xs font-medium uppercase tracking-[0.16em] transition-colors duration-200',
                          isActive
                            ? 'text-[#F2F2EE]'
                            : 'text-[#A7BDB8] hover:text-[#F2F2EE]'
                        )}
                      >
                        {cat.label}
                        {isActive ? (
                          <span className="absolute right-0 bottom-0 left-0 h-[2px] rounded-full bg-[#C8B674]" />
                        ) : null}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-2">
                {showVeggieFilter ? (
                  <button
                    type="button"
                    onClick={() => setVeggieOnly((curr) => !curr)}
                    aria-pressed={veggieOnly}
                    className={cn(
                      'inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-full px-3.5 text-xs font-medium transition-colors duration-200',
                      veggieOnly
                        ? 'bg-[#C8B674] font-semibold text-[#0A0B0B]'
                        : 'bg-[#0E2D2A]/85 text-[#B2C5C1] hover:bg-[#143D38] hover:text-[#F2F2EE]'
                    )}
                  >
                    <Leaf
                      className={cn(
                        'h-3.5 w-3.5',
                        veggieOnly ? 'text-[#0A0B0B]' : 'text-[#C8B674]'
                      )}
                      strokeWidth={1.6}
                    />
                    <span>Veggie</span>
                  </button>
                ) : null}

                <button
                  type="button"
                  onClick={openSearch}
                  aria-label="Buscar en la carta"
                  title="Buscar plato o trago"
                  className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-[#0E2D2A]/85 text-[#B2C5C1] transition-colors duration-200 hover:bg-[#143D38] hover:text-[#F2F2EE]"
                >
                  <Search className="h-4 w-4" strokeWidth={1.6} />
                </button>
              </div>
            </>
          )}
        </div>
      </div>

      <div className="mx-auto max-w-5xl px-5 pt-8 sm:px-8 sm:pt-10">
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 pb-2">
          <h1 className="font-display text-2xl font-bold text-[#F2F2EE] sm:text-3xl">
            {isSearching
              ? `Resultados para “${searchQuery}”`
              : showVeggieFilter && veggieOnly
                ? `Opciones Veggie · ${currentPillarMeta.label}`
                : (activeCategoryMeta?.label ?? currentPillarMeta.label)}
          </h1>
          <p className="text-xs text-[#B8CAC6]">
            {isSearching
              ? `${visibleItems.length} ${visibleItems.length === 1 ? 'resultado' : 'resultados'}`
              : showVeggieFilter && veggieOnly
                ? `${visibleItems.length} ${visibleItems.length === 1 ? 'opción vegetariana' : 'opciones vegetarianas'} en esta sección`
                : activeCategoryMeta?.shortNote}
          </p>
        </div>

        {visibleItems.length === 0 ? (
          <div className="mt-10 rounded-2xl bg-[#071A18]/85 px-6 py-12 text-center backdrop-blur-md shadow-[0_12px_32px_rgba(0,0,0,0.3)]">
            <p className="font-display text-base font-semibold text-[#F2F2EE]">
              No hay opciones con ese filtro en esta categoría.
            </p>
            <Button
              variant="primary"
              size="sm"
              onClick={() => {
                setVeggieOnly(false);
                closeSearch();
              }}
              className="mt-5"
            >
              Ver toda la categoría
            </Button>
          </div>
        ) : (
          <div
            key={`${isSearching ? 'search' : (resolvedCategory ?? 'none')}-${veggieOnly ? 'v' : 'a'}`}
            className="featured-review-enter mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-5"
          >
            {visibleItems.map((item) => {
              const isHighlighted = highlightedItemId === item.id;
              const isVeggie = isVeggieFoodDish(item);
              const metaLabel = isVeggie
                ? 'Veggie'
                : item.isShareable
                  ? 'Para compartir'
                  : item.badge === 'POPULAR'
                    ? 'Más pedido'
                    : item.badge === 'CASA'
                      ? 'De la casa'
                      : null;

              return (
                <article
                  key={item.id}
                  id={`menu-item-${item.id}`}
                  className={cn(
                    'flex scroll-mt-36 items-start gap-4 rounded-2xl p-4 backdrop-blur-md transition-colors duration-200 sm:p-5',
                    isHighlighted
                      ? 'bg-[#14403B]/92 shadow-[0_14px_34px_rgba(0,0,0,0.36)]'
                      : 'bg-[#071A18]/84 shadow-[0_8px_24px_rgba(0,0,0,0.22)] hover:bg-[#0D2C28]/90'
                  )}
                >
                  <div className="flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-[#0F2F2C] sm:h-22 sm:w-22">
                    {item.image ? (
                      <img
                        src={item.image}
                        alt={item.name}
                        loading="lazy"
                        className="h-full w-full object-cover contrast-[1.03] saturate-[1.04]"
                      />
                    ) : (
                      getFallbackIconForCategory(item.category)
                    )}
                  </div>

                  <div className="flex min-w-0 flex-1 flex-col justify-between self-stretch">
                    <div>
                      <div className="flex items-start justify-between gap-3">
                        <h2 className="font-display text-[15px] font-semibold leading-snug text-[#F2F2EE] sm:text-base">
                          {item.name}
                        </h2>

                        <span className="shrink-0 text-sm font-semibold tabular-nums text-[#E3D5A0] sm:text-[15px]">
                          {formatCLP(item.price)}
                        </span>
                      </div>

                      <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#B8CAC6] sm:text-[13px]">
                        {item.description}
                      </p>
                    </div>

                    {metaLabel ? (
                      <div className="mt-3 flex items-center gap-2 text-[11px] text-[#B8CAC6]">
                        {isVeggie ? (
                          <span className="inline-flex items-center gap-1.5 font-medium text-[#E3D5A0]">
                            <Leaf className="h-3.5 w-3.5" strokeWidth={1.6} />
                            <span>Veggie</span>
                          </span>
                        ) : item.isShareable ? (
                          <span>Para compartir</span>
                        ) : (
                          <span className="text-[#E3D5A0]/95">{metaLabel}</span>
                        )}
                      </div>
                    ) : null}
                  </div>
                </article>
              );
            })}
          </div>
        )}

        <p className="mt-8 text-center text-xs leading-relaxed text-[#A3B9B4]">
          {SITE_CONFIG.menuClosing.note}
        </p>

        <div className="mt-12 flex flex-col items-center gap-5 pt-4 text-center">
          <div className="flex flex-wrap items-center justify-center gap-2">
            {MENU_PILLARS.map((pillar) => {
              const isCurrent = pillar.id === activePillar;
              return (
                <button
                  key={pillar.id}
                  type="button"
                  onClick={() => handleSelectPillar(pillar.id)}
                  className={cn(
                    'inline-flex h-9 cursor-pointer items-center gap-2 rounded-full px-4 text-xs font-medium uppercase tracking-[0.14em] backdrop-blur-md transition-colors duration-200',
                    isCurrent
                      ? 'bg-[#C8B674] text-[#0A0B0B]'
                      : 'bg-[#0B2623]/84 text-[#B8CAC6] hover:bg-[#133A36] hover:text-[#F2F2EE]'
                  )}
                >
                  <span className={isCurrent ? 'text-[#0A0B0B]' : 'text-[#C8B674]'}>
                    {PILLAR_ICONS[pillar.id]}
                  </span>
                  <span>{pillar.label}</span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={onOpenRecommender}
            className="group inline-flex cursor-pointer items-center gap-1.5 text-xs text-[#B8CAC6] transition-colors duration-200 hover:text-[#F2F2EE]"
          >
            <Sparkles className="h-3.5 w-3.5 text-[#C8B674]" strokeWidth={1.5} />
            <span>¿No sabes qué pedir?</span>
            <span className="font-medium text-[#E3D5A0] underline decoration-[#C8B674]/45 underline-offset-4">
              Te ayudamos a elegir →
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}
