import clsx from 'clsx';
import { categories } from '../../data/categories';
import { useFilters } from '../../context/FilterContext';

export function CategoryCarousel() {
  const { category, setCategory } = useFilters();

  return (
    <div className="flex items-start gap-3 overflow-x-auto no-scrollbar px-4 pt-3 pb-2 border-b border-line/60">
      {categories.map((cat) => {
        const isActive = category === cat.id;

        if (cat.isSpecial) {
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => setCategory(cat.id)}
              className="flex flex-col items-center shrink-0 w-[78px] group"
            >
              <div className="relative w-[72px] h-[68px] rounded-xl bg-gradient-to-b from-[#FAF3E8] to-[#F3E2C7] border border-[#E6CFA8] flex flex-col items-center justify-between p-1.5 overflow-hidden">
                <div className="bg-brand text-white text-[9px] font-extrabold leading-tight text-center px-1.5 py-0.5 rounded">
                  BEST OFFERS
                  <br />
                  APPLIED
                </div>
                <span className="bg-[#346974] text-white text-[10px] font-semibold px-2 py-0.5 rounded-full">
                  Explore ›
                </span>
              </div>
              {isActive && <span className="w-10 h-[3px] bg-brand rounded-full mt-1.5" />}
            </button>
          );
        }

        return (
          <button
            key={cat.id}
            type="button"
            onClick={() => setCategory(cat.id)}
            className="flex flex-col items-center shrink-0 w-[68px] pb-1"
          >
            <div
              className={clsx(
                'w-14 h-14 rounded-full overflow-hidden border transition-transform',
                isActive ? 'border-brand scale-105' : 'border-transparent',
              )}
            >
              <img
                src={cat.image}
                alt={cat.label}
                width={56}
                height={56}
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
            <span
              className={clsx(
                'text-[12px] mt-1.5 truncate max-w-full',
                isActive ? 'font-bold text-ink-900' : 'font-medium text-ink-500',
              )}
            >
              {cat.label}
            </span>
            {isActive && <span className="w-12 h-[3px] bg-brand rounded-full mt-1" />}
          </button>
        );
      })}
    </div>
  );
}
