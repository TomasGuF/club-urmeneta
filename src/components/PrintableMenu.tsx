import { SITE_CONFIG, formatCLP } from '../data/config';
import { MENU_CATEGORIES, MENU_ITEMS } from '../data/menu';

export function PrintableMenu() {
  return (
    <div className="hidden print-only p-8 text-[#0E2420]">
      <div className="flex items-center justify-between pb-6">
        <div className="flex items-center gap-3">
          <img
            src="/images/logo-mark.svg"
            alt="Club Urmeneta"
            className="h-12 w-12"
          />
          <div>
            <p className="font-display text-lg font-bold tracking-tight">CLUB URMENETA</p>
            <p className="text-xs uppercase tracking-[0.18em] text-[#4C6660]">
              Loungebar &amp; Restaurant · By La Barra
            </p>
          </div>
        </div>
        <div className="text-right text-xs text-[#4C6660]">
          <p className="font-semibold text-[#0E2420]">{SITE_CONFIG.shortAddress}</p>
          <p>{SITE_CONFIG.instagramHandle} · {SITE_CONFIG.email}</p>
        </div>
      </div>

      <div className="space-y-8">
        {MENU_CATEGORIES.map((category) => {
          const catItems = MENU_ITEMS.filter((i) => i.category === category.id);
          return (
            <section key={category.id}>
              <h2 className="font-display text-lg font-bold uppercase tracking-[0.14em] text-[#103734]">
                {category.label}
              </h2>
              <p className="text-xs text-[#4C6660]">{category.shortNote}</p>
              <div className="mt-3 grid grid-cols-2 gap-x-8 gap-y-3">
                {catItems.map((item) => (
                  <div key={item.id} className="pb-2">
                    <div className="flex items-baseline justify-between gap-2">
                      <h3 className="text-sm font-semibold">{item.name}</h3>
                      <span className="text-sm font-semibold tabular-nums">
                        {formatCLP(item.price)}
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs text-[#4C6660]">{item.description}</p>
                  </div>
                ))}
              </div>
            </section>
          );
        })}
      </div>

      <p className="mt-8 text-xs text-[#4C6660]">{SITE_CONFIG.menuClosing.note}</p>
    </div>
  );
}
