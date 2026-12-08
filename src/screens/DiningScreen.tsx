import { useNavigate } from 'react-router-dom';
import { Search, BadgePercent } from 'lucide-react';
import { diningCollections } from '../data/collections';
import { restaurants } from '../data/restaurants';
import { LocationHeader } from '../components/home/LocationHeader';
import { BottomNav } from '../components/layout/BottomNav';
import { RatingBadge } from '../components/ui/RatingBadge';
import { Divider } from '../components/ui/Divider';

export function DiningScreen() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-white pb-24">
      <header className="bg-gradient-to-b from-[#26471F] to-[#325C29] pb-4">
        <LocationHeader />
        <div className="px-4 mt-1">
          <button
            type="button"
            onClick={() => navigate('/search')}
            className="w-full h-11 bg-white rounded-2xl px-3.5 flex items-center gap-2.5 text-left"
          >
            <Search className="w-[18px] h-[18px] text-brand" />
            <span className="text-[14px] text-ink-500">
              Search restaurants, cuisines, or rooftops
            </span>
          </button>
        </div>
      </header>

      <main>
        <Divider label="CURATED COLLECTIONS" />

        <div className="flex gap-3 overflow-x-auto no-scrollbar px-4">
          {diningCollections.map((col) => (
            <div
              key={col.id}
              className="relative w-[156px] h-[200px] rounded-2xl overflow-hidden shrink-0 shadow-card"
            >
              <img
                src={col.image}
                alt={col.title}
                loading="lazy"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute bottom-3 left-3 right-3 text-white">
                <p className="text-[15px] font-bold leading-tight">{col.title}</p>
                <p className="text-[12px] text-white/80 mt-0.5">{col.placesCount} Places ▸</p>
              </div>
            </div>
          ))}
        </div>

        <Divider label="POPULAR DINING SPOTS" />

        <div className="px-4 space-y-4">
          {restaurants.slice(0, 6).map((r) => (
            <button
              key={r.id}
              type="button"
              onClick={() => navigate(`/restaurant/${r.id}`)}
              className="w-full rounded-card shadow-card border border-line/60 bg-white overflow-hidden text-left block"
            >
              <div className="relative h-[160px]">
                <img
                  src={r.images[0]}
                  alt={r.name}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-2.5 left-2.5 bg-brand text-white text-[11px] font-bold px-2.5 py-1 rounded-md flex items-center gap-1">
                  <BadgePercent className="w-3.5 h-3.5" />
                  Book a table • Flat 15% OFF
                </div>
              </div>
              <div className="p-3.5 flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <h3 className="text-[16px] font-bold text-ink-900 truncate">{r.name}</h3>
                  <p className="text-[12px] text-ink-500 truncate mt-0.5">
                    {r.cuisines.join(', ')} • {r.locality}
                  </p>
                </div>
                <RatingBadge rating={r.rating} size="md" />
              </div>
            </button>
          ))}
        </div>
      </main>

      <BottomNav />
    </div>
  );
}
