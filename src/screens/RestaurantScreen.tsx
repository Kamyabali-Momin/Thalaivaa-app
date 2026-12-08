/*
 * Restaurant Detail Screen Spec (refs: Image 13, 15, 16, 17, 18, 19, 20):
 * - Sticky top bar: Back, Search pill, HOST MODE pill, more menu
 * - Hero image (when available) + dish caption + dots
 * - White rounded-top info card: Pure Veg leaf pill, Restaurant name (i), RatingBadge + orders count,
 *   distance & locality, delivery time & schedule, trust pills, offer row ("6 offers v")
 * - Menu filter chips ("Filters v", "Highly reordered", "Spicy", "No onion/garlic")
 * - "Most ordered together" combo cards + collapsible menu sections with DishCards
 * - Floating "Menu" black pill + Gold free delivery strip + ViewCartBar ("1 item added | Continue >")
 */
import { useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Search,
  IndianRupee,
  MoreVertical,
  Info,
  MapPin,
  Clock,
  Check,
  BadgePercent,
  ChevronDown,
  ChevronUp,
  ChevronRight,
  Utensils,
  Leaf,
  Plus,
} from 'lucide-react';
import clsx from 'clsx';
import { restaurants } from '../data/restaurants';
import { Dish } from '../types';
import { useCart } from '../context/CartContext';
import { useFilters } from '../context/FilterContext';
import { RatingBadge } from '../components/ui/RatingBadge';
import { Chip } from '../components/ui/Chip';
import { DishCard } from '../components/restaurant/DishCard';
import { DishCustomizationSheet } from '../components/restaurant/DishCustomizationSheet';
import { BottomSheet } from '../components/ui/BottomSheet';
import { VegIcon } from '../components/ui/VegIcon';
import { formatINR } from '../utils/format';

export function RestaurantScreen() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const {
    state: cartState,
    dispatch,
    itemCount,
    totalSavings,
    getDishQty,
    addDishWithConflictCheck,
  } = useCart();
  const { hostMode, setHostMode } = useFilters();

  const restaurant = useMemo(
    () => restaurants.find((r) => r.id === id) ?? restaurants[0]!,
    [id],
  );

  const [menuSearch, setMenuSearch] = useState('');
  const [showSearchInput, setShowSearchInput] = useState(false);
  const [activeFilter, setActiveFilter] = useState<'all' | 'highly-reordered' | 'spicy' | 'no-onion'>('all');
  const [collapsedSections, setCollapsedSections] = useState<Set<string>>(() => new Set());
  const [customizingDish, setCustomizingDish] = useState<Dish | null>(null);
  const [menuSheetOpen, setMenuSheetOpen] = useState(false);
  const [offersSheetOpen, setOffersSheetOpen] = useState(false);
  const [conflictPending, setConflictPending] = useState<{
    dish: Dish;
    label?: string;
    extraPrice?: number;
  } | null>(null);

  const filteredSections = useMemo(() => {
    const q = menuSearch.trim().toLowerCase();
    return restaurant.menu
      .map((sec) => ({
        ...sec,
        items: sec.items.filter((item) => {
          if (q && !item.name.toLowerCase().includes(q)) return false;
          if (activeFilter === 'highly-reordered' && !item.isHighlyReordered) return false;
          if (activeFilter === 'spicy' && !item.isSpicy) return false;
          if (activeFilter === 'no-onion' && !item.noOnionGarlic) return false;
          return true;
        }),
      }))
      .filter((sec) => sec.items.length > 0);
  }, [restaurant, menuSearch, activeFilter]);

  const handleAddDish = (dish: Dish) => {
    if (dish.isCustomizable && dish.customizationGroups?.length) {
      setCustomizingDish(dish);
      return;
    }
    const ok = addDishWithConflictCheck(dish);
    if (!ok) {
      setConflictPending({ dish });
    }
  };

  const handleConfirmCustomization = (
    dish: Dish,
    quantity: number,
    label: string,
    extraPrice: number,
  ) => {
    if (cartState.restaurantId && cartState.restaurantId !== dish.restaurantId) {
      setCustomizingDish(null);
      setConflictPending({ dish, label, extraPrice });
      return;
    }
    for (let i = 0; i < quantity; i++) {
      dispatch({ type: 'ADD', dish, customizationLabel: label, extraPrice });
    }
    setCustomizingDish(null);
  };

  const findFirstLineKeyForDish = (dishId: string): string | null => {
    const line = Object.values(cartState.lines).find((l) => l.dish.id === dishId);
    return line ? line.lineKey : null;
  };

  const toggleSection = (secId: string) => {
    setCollapsedSections((prev) => {
      const next = new Set(prev);
      if (next.has(secId)) next.delete(secId);
      else next.add(secId);
      return next;
    });
  };

  const firstAddedDish = Object.values(cartState.lines)[0]?.dish;
  const pairingDishes = restaurant.menu.flatMap((s) => s.items).slice(0, 4);

  return (
    <div className="min-h-screen bg-white pb-32">
      {/* Top Floating Bar */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-line/60 px-3 py-2 flex items-center justify-between gap-2">
        <button
          type="button"
          aria-label="Back"
          onClick={() => navigate(-1)}
          className="w-9 h-9 rounded-full bg-surface-sunken border border-line/80 flex items-center justify-center shrink-0"
        >
          <ArrowLeft className="w-5 h-5 text-ink-900" />
        </button>

        {showSearchInput ? (
          <div className="flex-1 h-9 bg-surface-sunken border border-line rounded-full px-3 flex items-center gap-2">
            <Search className="w-4 h-4 text-brand shrink-0" />
            <input
              type="text"
              autoFocus
              value={menuSearch}
              onChange={(e) => setMenuSearch(e.target.value)}
              placeholder={`Search in ${restaurant.name}...`}
              className="w-full bg-transparent text-[13px] focus:outline-none"
            />
          </div>
        ) : (
          <button
            type="button"
            onClick={() => setShowSearchInput(true)}
            className="flex-1 h-9 bg-surface-sunken border border-line/80 rounded-full px-3 flex items-center gap-2 text-ink-500 text-[13px] truncate"
          >
            <Search className="w-4 h-4 text-brand shrink-0" />
            <span className="truncate">Search in {restaurant.name}</span>
          </button>
        )}

        <button
          type="button"
          onClick={() => setHostMode(!hostMode)}
          className={clsx(
            'flex items-center gap-1 rounded-full pl-1 pr-2 py-0.5 text-[9px] font-extrabold leading-[1.05] border border-line shrink-0',
            hostMode ? 'bg-amber-200 text-ink-900' : 'bg-surface-sunken text-ink-900',
          )}
        >
          <span className="w-5 h-5 rounded-full bg-brand text-white flex items-center justify-center">
            <IndianRupee className="w-3 h-3 stroke-[2.5]" />
          </span>
          <span>
            HOST
            <br />
            MODE
          </span>
        </button>

        <button
          type="button"
          aria-label="More options"
          className="w-9 h-9 rounded-full bg-surface-sunken border border-line/80 flex items-center justify-center shrink-0"
        >
          <MoreVertical className="w-4 h-4 text-ink-900" />
        </button>
      </header>

      {/* Hero Photo Banner */}
      <div className="relative h-[200px] bg-ink-900 overflow-hidden">
        <img
          src={restaurant.images[0]}
          alt={restaurant.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/20" />
        {restaurant.heroDishName && (
          <div className="absolute bottom-7 inset-x-0 text-center text-white">
            <p className="text-[13px] font-semibold drop-shadow">
              {restaurant.heroDishName} ›
            </p>
            <div className="flex justify-center gap-1 mt-1.5">
              <span className="w-4 h-1 rounded-full bg-white" />
              <span className="w-1.5 h-1 rounded-full bg-white/50" />
              <span className="w-1.5 h-1 rounded-full bg-white/50" />
            </div>
          </div>
        )}
      </div>

      {/* Restaurant Info Card */}
      <div className="bg-white rounded-t-[20px] -mt-4 relative z-10 px-4 pt-3.5 pb-3 border-b border-line/70">
        {restaurant.isPureVeg && (
          <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-rating-high bg-rating-high/10 px-2 py-0.5 rounded-md mb-1.5">
            <Leaf className="w-3 h-3 fill-rating-high" />
            Pure Veg
          </span>
        )}

        <div className="flex items-start justify-between gap-2">
          <div>
            <div className="flex items-center gap-1.5">
              <h1 className="text-display font-display text-ink-900">{restaurant.name}</h1>
              <Info className="w-4 h-4 text-ink-500" />
            </div>
            <div className="flex items-center gap-1.5 text-[13px] text-ink-700 mt-1">
              <MapPin className="w-3.5 h-3.5 text-ink-500" />
              <span>
                {restaurant.distanceKm} km • {restaurant.locality}
              </span>
              <ChevronDown className="w-3.5 h-3.5 text-ink-500" />
            </div>
            <div className="flex items-center gap-1.5 text-[13px] text-ink-700 mt-1 tabular-nums">
              <Clock className="w-3.5 h-3.5 text-ink-500" />
              <span>
                {restaurant.deliveryTimeMins[0]}–{restaurant.deliveryTimeMins[1]} mins • Schedule for later
              </span>
              <ChevronDown className="w-3.5 h-3.5 text-ink-500" />
            </div>
          </div>

          <div className="flex flex-col items-end shrink-0">
            <RatingBadge rating={restaurant.rating} size="md" />
            <span className="text-[11px] text-ink-500 underline decoration-dotted mt-1">
              {restaurant.ratingCount}
            </span>
          </div>
        </div>

        {restaurant.trustBadges && restaurant.trustBadges.length > 0 && (
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar mt-3">
            {restaurant.trustBadges.map((badge) => (
              <span
                key={badge}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-surface-muted text-[12px] font-medium text-ink-700 whitespace-nowrap"
              >
                <Check className="w-3.5 h-3.5 text-rating-high stroke-[2.5]" />
                {badge}
              </span>
            ))}
          </div>
        )}

        {restaurant.offer && (
          <button
            type="button"
            onClick={() => setOffersSheetOpen(true)}
            className="w-full mt-3 pt-3 border-t border-line/70 flex items-center justify-between text-left"
          >
            <div className="flex items-center gap-2 min-w-0">
              <BadgePercent className="w-4 h-4 text-offer shrink-0" />
              <span className="text-[13px] font-semibold text-ink-900 truncate">
                {restaurant.offer.label}
              </span>
            </div>
            <span className="text-[12px] font-medium text-ink-500 flex items-center gap-0.5 shrink-0">
              {restaurant.offersList?.length ?? 4} offers
              <ChevronDown className="w-3.5 h-3.5" />
            </span>
          </button>
        )}
      </div>

      {/* Menu Filter Chips */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar px-4 py-3 border-b border-line/60">
        <Chip
          active={activeFilter === 'all'}
          onClick={() => setActiveFilter('all')}
        >
          All
        </Chip>
        <Chip
          active={activeFilter === 'highly-reordered'}
          onClick={() =>
            setActiveFilter((f) => (f === 'highly-reordered' ? 'all' : 'highly-reordered'))
          }
        >
          Highly reordered
        </Chip>
        <Chip
          active={activeFilter === 'spicy'}
          onClick={() => setActiveFilter((f) => (f === 'spicy' ? 'all' : 'spicy'))}
        >
          🌶️ Spicy
        </Chip>
        <Chip
          active={activeFilter === 'no-onion'}
          onClick={() => setActiveFilter((f) => (f === 'no-onion' ? 'all' : 'no-onion'))}
        >
          🧅 No onion/garlic
        </Chip>
      </div>

      {/* Combos ("Most ordered together") */}
      {restaurant.combos && restaurant.combos.length > 0 && (
        <section className="py-4 border-b-8 border-surface-muted">
          <h2 className="px-4 text-[16px] font-bold text-ink-900 mb-3">
            Most ordered together
          </h2>
          <div className="flex gap-3 overflow-x-auto no-scrollbar px-4">
            {restaurant.combos.map((combo) => (
              <div
                key={combo.id}
                className="w-[248px] shrink-0 rounded-2xl border border-line bg-white p-2.5 shadow-sm"
              >
                <div className="relative flex gap-1.5 h-[108px]">
                  <img
                    src={combo.images[0]}
                    alt={combo.title}
                    className="w-1/2 h-full object-cover rounded-xl"
                  />
                  <img
                    src={combo.images[1]}
                    alt={combo.title}
                    className="w-1/2 h-full object-cover rounded-xl"
                  />
                  <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-white shadow flex items-center justify-center">
                    <Plus className="w-3.5 h-3.5 text-ink-900" />
                  </span>
                </div>
                <div className="flex items-center gap-1.5 mt-2">
                  <VegIcon type={combo.foodType} size={14} />
                  <span className="text-[11px] font-semibold bg-amber-100 text-amber-900 px-1.5 py-0.5 rounded">
                    {combo.orderedByText}
                  </span>
                </div>
                <p className="text-[14px] font-bold text-ink-900 mt-1 line-clamp-2">
                  {combo.title}
                </p>
                <div className="flex items-center justify-between mt-2">
                  <span className="text-[14px] font-bold tabular-nums">
                    {formatINR(combo.price)}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      const first = restaurant.menu[0]?.items[0];
                      if (first) handleAddDish(first);
                    }}
                    className="px-3 py-1 rounded-lg border border-brand/50 text-brand text-[12px] font-bold flex items-center gap-0.5"
                  >
                    See items <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Menu Sections */}
      <div>
        {filteredSections.map((sec) => {
          const isCollapsed = collapsedSections.has(sec.id);
          const isCompact = sec.id === 'rd-orders';

          return (
            <section
              key={sec.id}
              id={`section-${sec.id}`}
              className="px-4 py-3 border-b-8 border-surface-muted"
            >
              <button
                type="button"
                onClick={() => toggleSection(sec.id)}
                className="w-full flex items-center justify-between py-1 text-left"
              >
                <div>
                  <h2 className="text-[17px] font-extrabold text-ink-900">
                    {sec.title}
                  </h2>
                  {sec.subtitle && (
                    <p className="text-[12px] text-ink-500 mt-0.5">{sec.subtitle}</p>
                  )}
                </div>
                {isCollapsed ? (
                  <ChevronDown className="w-5 h-5 text-ink-700" />
                ) : (
                  <ChevronUp className="w-5 h-5 text-ink-700" />
                )}
              </button>

              {!isCollapsed && (
                <div className="mt-1">
                  {sec.items.map((dish) => {
                    const lineKey = findFirstLineKeyForDish(dish.id);
                    return (
                      <DishCard
                        key={dish.id}
                        dish={dish}
                        compact={isCompact}
                        quantity={getDishQty(dish.id)}
                        onAdd={() => handleAddDish(dish)}
                        onIncrement={() => {
                          if (dish.isCustomizable && dish.customizationGroups?.length) {
                            setCustomizingDish(dish);
                          } else if (lineKey) {
                            dispatch({ type: 'INCREMENT', lineKey });
                          }
                        }}
                        onDecrement={() => {
                          if (lineKey) {
                            dispatch({ type: 'DECREMENT', lineKey });
                          }
                        }}
                      />
                    );
                  })}
                </div>
              )}
            </section>
          );
        })}
      </div>

      {/* Pairing Upsell Strip when items in cart */}
      {itemCount > 0 && pairingDishes.length > 0 && (
        <section className="px-4 py-4 border-b-8 border-surface-muted">
          <h3 className="text-[16px] font-bold text-ink-900 mb-3">
            You will love pairing it with
          </h3>
          <div className="flex gap-3 overflow-x-auto no-scrollbar">
            {pairingDishes.map((d) => (
              <div key={d.id} className="w-[128px] shrink-0">
                <div className="relative h-[100px] rounded-xl overflow-hidden bg-surface-muted">
                  {d.image && (
                    <img src={d.image} alt={d.name} className="w-full h-full object-cover" />
                  )}
                  <div className="absolute bottom-1.5 left-1.5">
                    <VegIcon type={d.foodType} size={14} />
                  </div>
                  <button
                    type="button"
                    onClick={() => handleAddDish(d)}
                    className="absolute bottom-1.5 right-1.5 bg-white border border-brand/40 text-brand text-[11px] font-extrabold px-2.5 py-1 rounded-md shadow-sm"
                  >
                    ADD +
                  </button>
                </div>
                <p className="text-[12px] font-semibold text-ink-900 line-clamp-2 mt-1.5">
                  {d.name}
                </p>
                <p className="text-[12px] font-bold text-ink-900 tabular-nums mt-0.5">
                  {formatINR(d.price)}{' '}
                  {d.originalPrice && (
                    <span className="text-ink-400 line-through font-normal">
                      {formatINR(d.originalPrice)}
                    </span>
                  )}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Floating Menu FAB */}
      <button
        type="button"
        onClick={() => setMenuSheetOpen(true)}
        className={clsx(
          'fixed right-4 z-30 bg-ink-900 text-white px-4 py-2.5 rounded-full shadow-float flex items-center gap-1.5 text-[13px] font-bold active:scale-95 transition-all',
          itemCount > 0 ? 'bottom-28' : 'bottom-14',
        )}
      >
        <Utensils className="w-3.5 h-3.5" />
        <span>Menu</span>
      </button>

      {/* Bottom Sticky Bar: Gold strip OR View Cart Bar */}
      {itemCount > 0 ? (
        <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] z-30 bg-white border-t border-line pb-[env(safe-area-inset-bottom)]">
          <div className="bg-offer-light px-4 py-2 flex items-center gap-2 text-[12px] font-semibold text-offer">
            <BadgePercent className="w-4 h-4 shrink-0" />
            <span className="truncate">
              Free delivery unlocked &amp; {formatINR(totalSavings || 109)} saved
              {firstAddedDish ? ` on ${firstAddedDish.name}` : ''}
            </span>
          </div>
          <div className="p-3">
            <button
              type="button"
              onClick={() => navigate('/cart')}
              className="w-full h-12 rounded-xl bg-brand text-white px-4 flex items-center justify-between font-bold shadow-sm active:scale-[0.99] transition-transform"
            >
              <div className="flex items-center gap-2.5">
                {firstAddedDish?.image && (
                  <img
                    src={firstAddedDish.image}
                    alt=""
                    className="w-8 h-8 rounded-full object-cover border border-white/40"
                  />
                )}
                <span className="text-[15px]">
                  {itemCount} {itemCount === 1 ? 'item' : 'items'} added
                </span>
              </div>
              <span className="flex items-center gap-1 text-[15px]">
                Continue <ChevronRight className="w-4 h-4" />
              </span>
            </button>
          </div>
        </div>
      ) : (
        <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] z-20 bg-offer-light border-t border-line px-4 py-2.5 flex items-center justify-center gap-2 text-[13px] font-medium text-ink-900 pb-[env(safe-area-inset-bottom)]">
          <span>
            Get <strong>FREE</strong> delivery above ₹99 with{' '}
            <strong className="text-gold tracking-wider">FAMILY CLUB</strong>
          </span>
        </div>
      )}

      {/* Customization Sheet */}
      <DishCustomizationSheet
        dish={customizingDish}
        onClose={() => setCustomizingDish(null)}
        onConfirm={handleConfirmCustomization}
      />

      {/* Menu Category Sheet */}
      <BottomSheet
        open={menuSheetOpen}
        onClose={() => setMenuSheetOpen(false)}
        title="Menu"
        showFloatingClose={false}
      >
        <div className="p-4 bg-white divide-y divide-line">
          {restaurant.menu.map((sec) => (
            <button
              key={sec.id}
              type="button"
              onClick={() => {
                setMenuSheetOpen(false);
                document
                  .getElementById(`section-${sec.id}`)
                  ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }}
              className="w-full py-3 flex items-center justify-between text-left"
            >
              <span className="text-[15px] font-semibold text-ink-900">{sec.title}</span>
              <span className="text-[13px] font-bold text-ink-500 tabular-nums">
                {sec.items.length}
              </span>
            </button>
          ))}
        </div>
      </BottomSheet>

      {/* Offers Sheet */}
      <BottomSheet
        open={offersSheetOpen}
        onClose={() => setOffersSheetOpen(false)}
        title={`Offers at ${restaurant.name}`}
        showFloatingClose={false}
      >
        <div className="p-4 bg-white space-y-3">
          {(restaurant.offersList ?? (restaurant.offer ? [restaurant.offer] : [])).map((o) => (
            <div key={o.id} className="p-3.5 rounded-xl border border-line flex items-start gap-3">
              <BadgePercent className="w-5 h-5 text-offer shrink-0 mt-0.5" />
              <div>
                <p className="text-[14px] font-bold text-ink-900">{o.label}</p>
                {o.code && (
                  <p className="text-[12px] text-ink-500 mt-0.5">
                    Use code <strong className="text-ink-900">{o.code}</strong>
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </BottomSheet>

      {/* Replace Cart Conflict Sheet */}
      <BottomSheet
        open={Boolean(conflictPending)}
        onClose={() => setConflictPending(null)}
        title="Replace cart item?"
        showFloatingClose={false}
      >
        <div className="p-4 bg-white">
          <p className="text-[14px] text-ink-700">
            Your cart contains dishes from another restaurant. Do you want to discard the selection and add{' '}
            <strong>{conflictPending?.dish.name}</strong>?
          </p>
          <div className="flex gap-3 mt-5">
            <button
              type="button"
              onClick={() => setConflictPending(null)}
              className="flex-1 py-2.5 rounded-btn border border-line text-[14px] font-bold text-ink-700"
            >
              No
            </button>
            <button
              type="button"
              onClick={() => {
                if (conflictPending) {
                  dispatch({
                    type: 'REPLACE_RESTAURANT',
                    dish: conflictPending.dish,
                    customizationLabel: conflictPending.label,
                    extraPrice: conflictPending.extraPrice,
                  });
                }
                setConflictPending(null);
              }}
              className="flex-1 py-2.5 rounded-btn bg-brand text-white text-[14px] font-bold"
            >
              Yes, replace
            </button>
          </div>
        </div>
      </BottomSheet>
    </div>
  );
}
