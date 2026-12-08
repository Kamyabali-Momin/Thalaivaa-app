/*
 * Home / Delivery Screen Spec (ref: Image 14):
 * - Red hero header (#CE2A39 -> #D93744): LocationHeader + Search pill + Mic + VEG MODE toggle + Promo Banner ("ITEMS AT 50% OFF", Order now >)
 * - White rounded sheet (-mt-2 rounded-t-[20px]): CategoryCarousel + sticky FilterBar
 * - "RECOMMENDED FOR YOU": 3-col compact restaurant cards (4:3 image, offer ribbon, green rating badge, name, ETA)
 * - "ALL RESTAURANTS DELIVERING TO YOU": full-width 16:10 restaurant cards
 * - BottomNav floating at bottom
 */
import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Mic, ChevronRight } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import clsx from 'clsx';
import { restaurants } from '../data/restaurants';
import { applyFilters } from '../data/selectors';
import { useFilters } from '../context/FilterContext';
import { LocationHeader } from '../components/home/LocationHeader';
import { CategoryCarousel } from '../components/home/CategoryCarousel';
import { FilterBar } from '../components/home/FilterBar';
import { CompactRestaurantCard } from '../components/home/CompactRestaurantCard';
import { RestaurantCard } from '../components/home/RestaurantCard';
import { Divider } from '../components/ui/Divider';
import { BottomNav } from '../components/layout/BottomNav';
import { Skeleton } from '../components/ui/Skeleton';

const searchPrompts = ['"ghee podi dosa"', '"filter coffee"', '"idli platter"', '"complete thali"', '"mysore dosa"'];

const promoSlides = [
  {
    id: 'slide-1',
    headline: 'AUTHENTIC FLAVORS',
    subhead: '20% OFF FIRST ORDER',
    cta: 'Order now',
    image: '/brand/images/dosa-spread.jpg',
    targetId: 'thalaivaa-vesu',
  },
  {
    id: 'slide-2',
    headline: 'BANANA LEAF FEAST',
    subhead: 'FLAT ₹100 OFF THALI',
    cta: 'Explore',
    image: '/brand/images/rice-curry.jpg',
    targetId: 'thalaivaa-parle-point',
  },
  {
    id: 'slide-3',
    headline: 'FREE FILTER COFFEE',
    subhead: 'ABOVE ₹399',
    cta: 'Order now',
    image: '/brand/images/gallery-155.jpg',
    targetId: 'thalaivaa-ring-road',
  },
];

export function HomeScreen() {
  const navigate = useNavigate();
  const { activeFilters, sort, category, vegMode, setVegMode, clearAll } = useFilters();
  const [promptIdx, setPromptIdx] = useState(0);
  const [slideIdx, setSlideIdx] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const t = window.setTimeout(() => setLoading(false), 350);
    return () => window.clearTimeout(t);
  }, []);

  useEffect(() => {
    const id = window.setInterval(() => {
      setPromptIdx((i) => (i + 1) % searchPrompts.length);
    }, 2500);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    const id = window.setInterval(() => {
      setSlideIdx((i) => (i + 1) % promoSlides.length);
    }, 4500);
    return () => window.clearInterval(id);
  }, []);

  const filteredRestaurants = useMemo(
    () => applyFilters(restaurants, { activeFilters, sort, category, vegMode }),
    [activeFilters, sort, category, vegMode],
  );

  const recommendedGrid = filteredRestaurants.slice(0, 6);
  const currentSlide = promoSlides[slideIdx] ?? promoSlides[0]!;

  return (
    <div className="min-h-screen bg-white pb-24">
      <header className="bg-gradient-to-b from-[#26471F] via-[#325C29] to-[#3B6B31] pb-5 relative overflow-hidden">
        <LocationHeader />

        <div className="px-4 mt-1 flex items-center gap-2">
          <button
            type="button"
            onClick={() => navigate('/search')}
            className="flex-1 h-11 bg-white rounded-2xl px-3.5 flex items-center gap-2.5 shadow-sm text-left"
          >
            <Search className="w-[18px] h-[18px] text-ink-900 shrink-0" />
            <div className="flex items-center text-[14px] text-ink-500 overflow-hidden h-5">
              <span className="mr-1">Search</span>
              <AnimatePresence mode="wait">
                <motion.span
                  key={promptIdx}
                  initial={{ y: 12, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -12, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="font-medium text-ink-500"
                >
                  {searchPrompts[promptIdx]}
                </motion.span>
              </AnimatePresence>
            </div>
          </button>

          <button
            type="button"
            aria-label="Voice search"
            onClick={() => navigate('/search')}
            className="w-11 h-11 rounded-full bg-white/20 border border-white/25 text-white flex items-center justify-center shrink-0"
          >
            <Mic className="w-5 h-5" />
          </button>

          <button
            type="button"
            role="switch"
            aria-checked={vegMode}
            onClick={() => setVegMode(!vegMode)}
            className="flex flex-col items-center shrink-0 pl-0.5"
          >
            <span className="text-[9px] font-extrabold text-white leading-[1.05] tracking-wider text-center">
              VEG
              <br />
              MODE
            </span>
            <span
              className={clsx(
                'w-9 h-5 rounded-full mt-1 p-0.5 transition-colors flex items-center',
                vegMode ? 'bg-veg justify-end' : 'bg-white/40 justify-start',
              )}
            >
              <span className="w-4 h-4 rounded-full bg-white shadow-sm" />
            </span>
          </button>
        </div>

        <div className="px-4 pt-4 pb-1">
          <div className="flex items-center justify-between gap-2 min-h-[104px]">
            <div className="z-10">
              <p className="text-[20px] font-black italic tracking-tight text-gold-bright drop-shadow-[0_2px_0_rgba(0,0,0,0.4)] leading-none">
                {currentSlide.headline}
              </p>
              <p className="text-[24px] font-display font-extrabold tracking-tight text-white drop-shadow-[0_2px_0_rgba(0,0,0,0.45)] leading-tight mt-1">
                {currentSlide.subhead}
              </p>
              <button
                type="button"
                onClick={() => navigate(`/restaurant/${currentSlide.targetId}`)}
                className="mt-2 inline-flex items-center gap-1 bg-ink-900 text-white text-[12px] font-bold px-3.5 py-1.5 rounded-full shadow-sm active:scale-95 transition-transform"
              >
                <span>{currentSlide.cta}</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="w-[140px] h-[96px] rounded-2xl overflow-hidden border-2 border-white/30 shadow-float shrink-0 rotate-2">
              <img
                src={currentSlide.image}
                alt={currentSlide.subhead}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="flex justify-center gap-1.5 mt-2">
            {promoSlides.map((s, i) => (
              <button
                key={s.id}
                type="button"
                aria-label={`Slide ${i + 1}`}
                onClick={() => setSlideIdx(i)}
                className={clsx(
                  'h-1.5 rounded-full transition-all',
                  i === slideIdx ? 'w-4 bg-white' : 'w-1.5 bg-white/45',
                )}
              />
            ))}
          </div>
        </div>
      </header>

      <main className="bg-white rounded-t-[20px] -mt-3 relative z-10">
        <CategoryCarousel />
        <FilterBar />

        <div className="px-4 pt-3 pb-2">
          <h2 className="text-section uppercase text-ink-500">RECOMMENDED FOR YOU</h2>
        </div>

        {loading ? (
          <div className="grid grid-cols-3 gap-2.5 px-4 pb-4">
            {Array.from({ length: 6 }).map((_, idx) => (
              <div key={idx} className="space-y-1.5">
                <Skeleton className="aspect-[1/0.86] w-full rounded-xl" />
                <Skeleton className="h-3.5 w-4/5" />
                <Skeleton className="h-3 w-3/5" />
              </div>
            ))}
          </div>
        ) : filteredRestaurants.length === 0 ? (
          <div className="px-4 py-12 text-center">
            <p className="text-[16px] font-bold text-ink-900">No restaurants match your filters</p>
            <p className="text-[13px] text-ink-500 mt-1">
              Try clearing some filters or switching off Veg Mode.
            </p>
            <button
              type="button"
              onClick={clearAll}
              className="mt-4 px-5 py-2 rounded-btn bg-brand text-white text-[13px] font-semibold"
            >
              Clear all filters
            </button>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-3 gap-x-2.5 gap-y-4 px-4 pb-3">
              {recommendedGrid.map((r) => (
                <CompactRestaurantCard key={r.id} restaurant={r} />
              ))}
            </div>

            <Divider label={`${filteredRestaurants.length} RESTAURANTS DELIVERING TO YOU`} />

            <div>
              {filteredRestaurants.map((r) => (
                <RestaurantCard key={r.id} restaurant={r} />
              ))}
            </div>
          </>
        )}
      </main>

      <BottomNav />
    </div>
  );
}
