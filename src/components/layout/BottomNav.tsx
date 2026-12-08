import { NavLink, useNavigate } from 'react-router-dom';
import { Bike, Tag, UtensilsCrossed, Sparkles, ArrowUpRight } from 'lucide-react';
import clsx from 'clsx';

export function BottomNav() {
  const navigate = useNavigate();

  return (
    <nav
      aria-label="Primary navigation"
      className="fixed bottom-3 left-1/2 -translate-x-1/2 w-full max-w-[430px] px-3 z-40 pointer-events-none pb-[env(safe-area-inset-bottom)]"
    >
      <div className="flex items-center justify-between gap-2 pointer-events-auto">
        <div className="flex-1 flex items-center justify-between bg-white/95 backdrop-blur-md border border-line/80 rounded-full px-3 py-1.5 shadow-float">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              clsx(
                'flex flex-col items-center justify-center px-2.5 py-0.5 rounded-full transition-colors min-w-[58px]',
                isActive ? 'text-brand' : 'text-ink-500 hover:text-ink-900',
              )
            }
          >
            <Bike className="w-5 h-5" strokeWidth={2} />
            <span className="text-[11px] font-semibold mt-0.5">Delivery</span>
          </NavLink>

          <NavLink
            to="/?filter=under-250"
            className="flex flex-col items-center justify-center px-2 py-0.5 rounded-full text-ink-500 hover:text-ink-900 transition-colors min-w-[66px]"
          >
            <Tag className="w-5 h-5" strokeWidth={1.85} />
            <span className="text-[11px] font-medium mt-0.5">Under ₹250</span>
          </NavLink>

          <NavLink
            to="/dining"
            className={({ isActive }) =>
              clsx(
                'flex flex-col items-center justify-center px-2.5 py-0.5 rounded-full transition-colors min-w-[58px]',
                isActive ? 'text-brand' : 'text-ink-500 hover:text-ink-900',
              )
            }
          >
            <UtensilsCrossed className="w-5 h-5" strokeWidth={1.85} />
            <span className="text-[11px] font-medium mt-0.5">Dining</span>
          </NavLink>

          <button
            type="button"
            aria-label="Explore collections"
            onClick={() => navigate('/search')}
            className="w-11 h-11 rounded-full bg-gradient-to-br from-brand to-brand-dark text-white flex items-center justify-center shadow-sm active:scale-95 transition-transform"
          >
            <Sparkles className="w-5 h-5" strokeWidth={2} />
          </button>
        </div>

        <button
          type="button"
          onClick={() => navigate('/dining')}
          className="h-[54px] px-4 rounded-full bg-gold text-ink-900 font-extrabold text-[13px] tracking-tight flex items-center gap-1 shadow-float active:scale-95 transition-transform shrink-0"
        >
          <span>Thali</span>
          <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
        </button>
      </div>
    </nav>
  );
}
