import { FilterChip, SortOption } from '../types';

export const homeFilterChips: FilterChip[] = [
  { id: 'sort', label: 'Filters', kind: 'dropdown' },
  { id: 'near-fast', label: 'Near & Fast', kind: 'toggle' },
  { id: 'under-200', label: 'Under ₹200', kind: 'toggle' },
  { id: 'schedule', label: 'Schedule', kind: 'dropdown' },
  { id: 'rating-4', label: 'Rating 4.0+', kind: 'toggle' },
  { id: 'pure-veg', label: 'Pure Veg', kind: 'toggle' },
  { id: 'offers', label: 'Great Offers', kind: 'toggle' },
];

export const sortOptions: Array<{ id: SortOption; label: string }> = [
  { id: 'relevance', label: 'Relevance' },
  { id: 'rating', label: 'Rating: High to Low' },
  { id: 'delivery-time', label: 'Delivery Time: Low to High' },
  { id: 'cost-low', label: 'Cost: Low to High' },
  { id: 'cost-high', label: 'Cost: High to Low' },
];
