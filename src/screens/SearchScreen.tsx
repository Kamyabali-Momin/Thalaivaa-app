import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Search, X, Clock, TrendingUp } from 'lucide-react';
import { restaurants } from '../data/restaurants';
import { useDebounce } from '../hooks/useDebounce';
import { RatingBadge } from '../components/ui/RatingBadge';
import { VegIcon } from '../components/ui/VegIcon';
import { formatINR } from '../utils/format';

const RECENTS_KEY = 'thalaivaa_recent_searches_v1';
const trendingTags = [
  'Ghee Podi Dosa',
  'Filter Coffee',
  'Complete Thali',
  'Idli Platter',
  'Mysore Dosa',
  'Lemon Rice',
  'Payasam',
];

function loadRecents(): string[] {
  try {
    const raw = sessionStorage.getItem(RECENTS_KEY);
    if (!raw) return ['Ghee Podi Dosa', 'Filter Coffee'];
    const parsed = JSON.parse(raw) as string[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function HighlightMatch({ text, query }: { text: string; query: string }) {
  if (!query.trim()) return <>{text}</>;
  const idx = text.toLowerCase().indexOf(query.toLowerCase());
  if (idx === -1) return <>{text}</>;
  return (
    <>
      {text.slice(0, idx)}
      <strong className="font-extrabold text-ink-900">{text.slice(idx, idx + query.length)}</strong>
      {text.slice(idx + query.length)}
    </>
  );
}

export function SearchScreen() {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const debouncedQuery = useDebounce(query, 200);
  const [recents, setRecents] = useState<string[]>(loadRecents);

  useEffect(() => {
    try {
      sessionStorage.setItem(RECENTS_KEY, JSON.stringify(recents));
    } catch {
      // Ignore storage errors
    }
  }, [recents]);

  const saveRecent = (term: string) => {
    const clean = term.trim();
    if (!clean) return;
    setRecents((prev) => [clean, ...prev.filter((t) => t.toLowerCase() !== clean.toLowerCase())].slice(0, 6));
  };

  const results = useMemo(() => {
    const q = debouncedQuery.trim().toLowerCase();
    if (!q) return { restaurants: [], dishes: [] };

    const matchedRestaurants = restaurants.filter(
      (r) =>
        r.name.toLowerCase().includes(q) ||
        r.cuisines.some((c) => c.toLowerCase().includes(q)),
    );

    const matchedDishes = restaurants.flatMap((r) =>
      r.menu.flatMap((sec) =>
        sec.items
          .filter((d) => d.name.toLowerCase().includes(q))
          .map((dish) => ({ dish, restaurantName: r.name, restaurantId: r.id })),
      ),
    );

    return { restaurants: matchedRestaurants, dishes: matchedDishes };
  }, [debouncedQuery]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    saveRecent(query);
  };

  return (
    <div className="min-h-screen bg-white">
      <form
        onSubmit={handleSubmit}
        className="sticky top-0 z-20 bg-white px-4 py-3 border-b border-line flex items-center gap-2.5"
      >
        <button
          type="button"
          aria-label="Go back"
          onClick={() => navigate(-1)}
          className="p-1.5 rounded-full hover:bg-surface-sunken"
        >
          <ArrowLeft className="w-5 h-5 text-ink-900" />
        </button>

        <div className="flex-1 h-11 bg-surface-sunken border border-line rounded-xl px-3 flex items-center gap-2">
          <Search className="w-4 h-4 text-brand shrink-0" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search for restaurants or dishes..."
            className="w-full bg-transparent text-[14px] text-ink-900 placeholder:text-ink-400 focus:outline-none"
          />
          {query && (
            <button
              type="button"
              aria-label="Clear search"
              onClick={() => setQuery('')}
              className="p-1 rounded-full hover:bg-line/50"
            >
              <X className="w-4 h-4 text-ink-500" />
            </button>
          )}
        </div>
      </form>

      <div className="p-4">
        {!debouncedQuery.trim() ? (
          <div className="space-y-6">
            {recents.length > 0 && (
              <div>
                <div className="flex items-center justify-between mb-2">
                  <h2 className="text-[13px] font-bold uppercase tracking-wider text-ink-500">
                    Recent Searches
                  </h2>
                  <button
                    type="button"
                    onClick={() => setRecents([])}
                    className="text-[12px] font-semibold text-brand"
                  >
                    Clear
                  </button>
                </div>
                <div className="divide-y divide-line/60">
                  {recents.map((term) => (
                    <div key={term} className="flex items-center justify-between py-2.5">
                      <button
                        type="button"
                        onClick={() => setQuery(term)}
                        className="flex items-center gap-3 text-left flex-1"
                      >
                        <Clock className="w-4 h-4 text-ink-400" />
                        <span className="text-[14px] text-ink-900">{term}</span>
                      </button>
                      <button
                        type="button"
                        aria-label={`Remove ${term}`}
                        onClick={() => setRecents((prev) => prev.filter((t) => t !== term))}
                        className="p-1 text-ink-400 hover:text-ink-700"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div>
              <h2 className="text-[13px] font-bold uppercase tracking-wider text-ink-500 mb-3 flex items-center gap-1.5">
                <TrendingUp className="w-4 h-4 text-brand" />
                <span>Popular Cuisines & Dishes</span>
              </h2>
              <div className="flex flex-wrap gap-2">
                {trendingTags.map((tag) => (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => {
                      setQuery(tag);
                      saveRecent(tag);
                    }}
                    className="px-3.5 py-1.5 rounded-full border border-line bg-surface-sunken text-[13px] font-medium text-ink-700 hover:border-brand/50"
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>
          </div>
        ) : results.restaurants.length === 0 && results.dishes.length === 0 ? (
          <div className="text-center py-14">
            <p className="text-[16px] font-bold text-ink-900">
              No results for &ldquo;{debouncedQuery}&rdquo;
            </p>
            <p className="text-[13px] text-ink-500 mt-1">
              Try searching for Dhokla, Chowmein, Biryani, or Pizza.
            </p>
          </div>
        ) : (
          <div className="space-y-6">
            {results.restaurants.length > 0 && (
              <div>
                <h2 className="text-[12px] font-bold uppercase tracking-wider text-ink-500 mb-2">
                  Restaurants
                </h2>
                <div className="space-y-2.5">
                  {results.restaurants.map((r) => (
                    <button
                      key={r.id}
                      type="button"
                      onClick={() => {
                        saveRecent(r.name);
                        navigate(`/restaurant/${r.id}`);
                      }}
                      className="w-full flex items-center gap-3 p-2.5 rounded-xl border border-line/70 hover:bg-surface-sunken text-left"
                    >
                      <img
                        src={r.images[0]}
                        alt={r.name}
                        className="w-14 h-14 rounded-xl object-cover shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-2">
                          <p className="text-[15px] font-semibold text-ink-900 truncate">
                            <HighlightMatch text={r.name} query={debouncedQuery} />
                          </p>
                          <RatingBadge rating={r.rating} size="sm" />
                        </div>
                        <p className="text-[12px] text-ink-500 truncate mt-0.5">
                          {r.cuisines.join(', ')} • {r.deliveryTimeMins[0]}–{r.deliveryTimeMins[1]} mins
                        </p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {results.dishes.length > 0 && (
              <div>
                <h2 className="text-[12px] font-bold uppercase tracking-wider text-ink-500 mb-2">
                  Dishes
                </h2>
                <div className="space-y-2.5">
                  {results.dishes.map(({ dish, restaurantName, restaurantId }) => (
                    <button
                      key={dish.id}
                      type="button"
                      onClick={() => {
                        saveRecent(dish.name);
                        navigate(`/restaurant/${restaurantId}`);
                      }}
                      className="w-full flex items-center justify-between gap-3 p-2.5 rounded-xl border border-line/70 hover:bg-surface-sunken text-left"
                    >
                      <div className="flex items-start gap-2.5 min-w-0">
                        <div className="mt-0.5">
                          <VegIcon type={dish.foodType} size={14} />
                        </div>
                        <div className="min-w-0">
                          <p className="text-[14px] font-semibold text-ink-900 truncate">
                            <HighlightMatch text={dish.name} query={debouncedQuery} />
                          </p>
                          <p className="text-[12px] text-ink-500 truncate">
                            in {restaurantName} • {formatINR(dish.price)}
                          </p>
                        </div>
                      </div>
                      {dish.image && (
                        <img
                          src={dish.image}
                          alt={dish.name}
                          className="w-12 h-12 rounded-lg object-cover shrink-0"
                        />
                      )}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
