export type FoodType = 'veg' | 'nonveg' | 'egg';

export interface Offer {
  id: string;
  label: string;
  code?: string;
  kind: 'flat' | 'percent' | 'freebie' | 'bank';
  discountAmount?: number;
  minOrder?: number;
}

export interface CustomizationOption {
  id: string;
  name: string;
  price: number;
  foodType: FoodType;
}

export interface CustomizationGroup {
  id: string;
  title: string;
  subtitle: string;
  type: 'single' | 'multi';
  required: boolean;
  maxSelect?: number;
  options: CustomizationOption[];
}

export interface Dish {
  id: string;
  restaurantId: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  discountLabel?: string;
  servingInfo?: string;
  notEligibleForCoupons?: boolean;
  foodType: FoodType;
  image?: string;
  rating?: number;
  ratingCount?: number;
  isBestseller: boolean;
  isHighlyReordered?: boolean;
  isSpicy?: boolean;
  noOnionGarlic?: boolean;
  isCustomizable: boolean;
  customizationGroups?: CustomizationGroup[];
  lastOrderedAgo?: string;
}

export interface MenuSection {
  id: string;
  title: string;
  subtitle?: string;
  items: Dish[];
}

export interface ComboItem {
  id: string;
  restaurantId: string;
  title: string;
  orderedByText: string;
  price: number;
  images: [string, string];
  foodType: FoodType;
}

export interface Restaurant {
  id: string;
  name: string;
  cuisines: string[];
  rating: number;
  ratingCount: string;
  deliveryTimeMins: [number, number];
  distanceKm: number;
  priceForOne: number;
  locality: string;
  images: string[];
  heroDishName?: string;
  imageBadge?: string;
  offer?: Offer;
  offersList?: Offer[];
  isPureVeg: boolean;
  trustBadges?: string[];
  tags: Array<'pro' | 'bestseller' | 'newly-opened' | 'trending'>;
  menu: MenuSection[];
  combos?: ComboItem[];
}

export interface Category {
  id: string;
  label: string;
  image: string;
  isSpecial?: boolean;
}

export type FilterId =
  | 'sort'
  | 'near-fast'
  | 'rating-4'
  | 'pure-veg'
  | 'offers'
  | 'under-200'
  | 'schedule';

export interface FilterChip {
  id: FilterId;
  label: string;
  kind: 'toggle' | 'dropdown';
}

export type SortOption =
  | 'relevance'
  | 'rating'
  | 'delivery-time'
  | 'cost-low'
  | 'cost-high';

export interface SelectedCustomization {
  groupId: string;
  optionIds: string[];
  extraPrice: number;
  summaryLabel: string;
}

export interface CartLine {
  lineKey: string;
  dish: Dish;
  quantity: number;
  customizationLabel?: string;
  extraPrice: number;
}

export interface CartState {
  restaurantId: string | null;
  lines: Record<string, CartLine>;
  appliedCouponCode: string | null;
  cookingNote: string;
  deliveryInstruction: string;
  donationAmount: number;
  diningVoucherAdded: boolean;
  paymentMethod: string;
}

export type CartAction =
  | { type: 'ADD'; dish: Dish; customizationLabel?: string; extraPrice?: number }
  | { type: 'INCREMENT'; lineKey: string }
  | { type: 'DECREMENT'; lineKey: string }
  | { type: 'REPLACE_RESTAURANT'; dish: Dish; customizationLabel?: string; extraPrice?: number }
  | { type: 'APPLY_COUPON'; code: string | null }
  | { type: 'SET_COOKING_NOTE'; note: string }
  | { type: 'SET_DELIVERY_INSTRUCTION'; instruction: string }
  | { type: 'SET_DONATION'; amount: number }
  | { type: 'TOGGLE_VOUCHER'; added: boolean }
  | { type: 'SET_PAYMENT_METHOD'; method: string }
  | { type: 'CLEAR' };

export interface SavedAddress {
  id: string;
  label: 'Home' | 'Work' | 'Other';
  shortAddress: string;
  fullAddress: string;
}

export interface DiningCollection {
  id: string;
  title: string;
  placesCount: number;
  image: string;
}
