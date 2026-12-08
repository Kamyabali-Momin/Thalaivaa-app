import { Offer } from '../types';

export const availableCoupons: Offer[] = [
  {
    id: 'coupon-1',
    label: '20% OFF on first order',
    code: 'FIRST20',
    kind: 'percent',
    discountAmount: 80,
    minOrder: 199,
  },
  {
    id: 'coupon-2',
    label: 'Flat ₹100 OFF on Family Thali',
    code: 'THALI100',
    kind: 'flat',
    discountAmount: 100,
    minOrder: 349,
  },
  {
    id: 'coupon-3',
    label: 'Free Filter Coffee above ₹399',
    code: 'COFFEEFREE',
    kind: 'freebie',
    discountAmount: 75,
    minOrder: 399,
  },
  {
    id: 'coupon-4',
    label: 'Flat ₹60 OFF with Thalaivaa Family Club',
    code: 'FAMILY60',
    kind: 'bank',
    discountAmount: 60,
    minOrder: 249,
  },
];
