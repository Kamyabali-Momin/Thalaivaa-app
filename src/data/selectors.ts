import { FilterId, Restaurant, SortOption } from '../types';

export interface FilterCriteria {
  activeFilters: Set<FilterId>;
  sort: SortOption;
  category: string | null;
  vegMode: boolean;
}

export function applyFilters(list: Restaurant[], criteria: FilterCriteria): Restaurant[] {
  const { activeFilters, sort, category, vegMode } = criteria;

  let filtered = list.filter((r) => {
    if (vegMode && !r.isPureVeg) return false;

    if (category && category !== 'all') {
      if (category === 'best-offers') {
        if (!r.offer) return false;
      } else {
        const needle = category.replace(/-/g, ' ').toLowerCase();
        const matchesCuisine = r.cuisines.some((c) => c.toLowerCase().includes(needle));
        const matchesDish = r.menu.some((sec) =>
          sec.items.some((item) => item.name.toLowerCase().includes(needle)),
        );
        if (!matchesCuisine && !matchesDish) return false;
      }
    }

    if (activeFilters.has('pure-veg') && !r.isPureVeg) return false;
    if (activeFilters.has('rating-4') && r.rating < 4.0) return false;
    if (activeFilters.has('near-fast') && r.deliveryTimeMins[1] > 30 && r.distanceKm > 2.0) {
      return false;
    }
    if (activeFilters.has('under-200') && r.priceForOne > 200) return false;
    if (activeFilters.has('offers') && !r.offer) return false;

    return true;
  });

  if (sort !== 'relevance') {
    filtered = [...filtered].sort((a, b) => {
      switch (sort) {
        case 'rating':
          return b.rating - a.rating;
        case 'delivery-time':
          return a.deliveryTimeMins[0] - b.deliveryTimeMins[0];
        case 'cost-low':
          return a.priceForOne - b.priceForOne;
        case 'cost-high':
          return b.priceForOne - a.priceForOne;
        default:
          return 0;
      }
    });
  }

  return filtered;
}
