import React, { createContext, useContext, useEffect, useMemo, useReducer } from 'react';
import { CartAction, CartState, Dish } from '../types';
import { availableCoupons } from '../data/offers';

const STORAGE_KEY = 'thalaivaa_app_cart_v1';

const initialCartState: CartState = {
  restaurantId: null,
  lines: {},
  appliedCouponCode: 'FIRST20',
  cookingNote: '',
  deliveryInstruction: '',
  donationAmount: 0,
  diningVoucherAdded: true,
  paymentMethod: 'Pay on delivery',
};

function makeLineKey(dishId: string, customizationLabel?: string): string {
  return customizationLabel ? `${dishId}::${customizationLabel}` : dishId;
}

function loadCartFromSession(): CartState {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return initialCartState;
    const parsed = JSON.parse(raw) as CartState;
    if (parsed && typeof parsed === 'object' && parsed.lines) {
      return { ...initialCartState, ...parsed };
    }
  } catch {
    // Ignore storage errors
  }
  return initialCartState;
}

function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case 'ADD': {
      const { dish, customizationLabel, extraPrice = 0 } = action;
      const key = makeLineKey(dish.id, customizationLabel);
      const existing = state.lines[key];
      return {
        ...state,
        restaurantId: dish.restaurantId,
        lines: {
          ...state.lines,
          [key]: existing
            ? { ...existing, quantity: existing.quantity + 1 }
            : { lineKey: key, dish, quantity: 1, customizationLabel, extraPrice },
        },
      };
    }
    case 'INCREMENT': {
      const existing = state.lines[action.lineKey];
      if (!existing) return state;
      return {
        ...state,
        lines: {
          ...state.lines,
          [action.lineKey]: { ...existing, quantity: existing.quantity + 1 },
        },
      };
    }
    case 'DECREMENT': {
      const existing = state.lines[action.lineKey];
      if (!existing) return state;
      if (existing.quantity <= 1) {
        const nextLines = { ...state.lines };
        delete nextLines[action.lineKey];
        const hasMore = Object.keys(nextLines).length > 0;
        return {
          ...state,
          restaurantId: hasMore ? state.restaurantId : null,
          lines: nextLines,
        };
      }
      return {
        ...state,
        lines: {
          ...state.lines,
          [action.lineKey]: { ...existing, quantity: existing.quantity - 1 },
        },
      };
    }
    case 'REPLACE_RESTAURANT': {
      const { dish, customizationLabel, extraPrice = 0 } = action;
      const key = makeLineKey(dish.id, customizationLabel);
      return {
        ...initialCartState,
        restaurantId: dish.restaurantId,
        lines: {
          [key]: { lineKey: key, dish, quantity: 1, customizationLabel, extraPrice },
        },
      };
    }
    case 'APPLY_COUPON':
      return { ...state, appliedCouponCode: action.code };
    case 'SET_COOKING_NOTE':
      return { ...state, cookingNote: action.note };
    case 'SET_DELIVERY_INSTRUCTION':
      return { ...state, deliveryInstruction: action.instruction };
    case 'SET_DONATION':
      return { ...state, donationAmount: action.amount };
    case 'TOGGLE_VOUCHER':
      return { ...state, diningVoucherAdded: action.added };
    case 'SET_PAYMENT_METHOD':
      return { ...state, paymentMethod: action.method };
    case 'CLEAR':
      return initialCartState;
    default:
      return state;
  }
}

export interface CartContextValue {
  state: CartState;
  dispatch: React.Dispatch<CartAction>;
  itemCount: number;
  subtotal: number;
  mrpTotal: number;
  discount: number;
  goldSavings: number;
  gstAndCharges: number;
  totalToPay: number;
  totalSavings: number;
  getDishQty: (dishId: string) => number;
  addDishWithConflictCheck: (
    dish: Dish,
    customizationLabel?: string,
    extraPrice?: number,
  ) => boolean;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(cartReducer, undefined, loadCartFromSession);

  useEffect(() => {
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage errors
    }
  }, [state]);

  const value = useMemo<CartContextValue>(() => {
    const linesList = Object.values(state.lines);
    const itemCount = linesList.reduce((acc, l) => acc + l.quantity, 0);
    const subtotal = linesList.reduce(
      (acc, l) => acc + (l.dish.price + l.extraPrice) * l.quantity,
      0,
    );
    const mrpTotal = linesList.reduce(
      (acc, l) => acc + ((l.dish.originalPrice ?? l.dish.price) + l.extraPrice) * l.quantity,
      0,
    );

    const matchedCoupon = availableCoupons.find((c) => c.code === state.appliedCouponCode);
    const discount =
      subtotal > 0 && matchedCoupon
        ? Math.min(matchedCoupon.discountAmount ?? 0, Math.round(subtotal * 0.5) + 50)
        : 0;
    const goldSavings = subtotal >= 99 ? 27 : 0;
    const gstAndCharges = subtotal > 0 ? Math.max(18, Math.round(subtotal * 0.12)) : 0;
    const totalToPay = Math.max(
      0,
      subtotal - Math.min(discount, Math.round(subtotal * 0.5)) + gstAndCharges + state.donationAmount,
    );
    const totalSavings = Math.max(0, mrpTotal - subtotal + goldSavings);

    const getDishQty = (dishId: string): number =>
      linesList
        .filter((l) => l.dish.id === dishId)
        .reduce((sum, l) => sum + l.quantity, 0);

    const addDishWithConflictCheck = (
      dish: Dish,
      customizationLabel?: string,
      extraPrice = 0,
    ): boolean => {
      if (state.restaurantId && state.restaurantId !== dish.restaurantId) {
        return false;
      }
      dispatch({ type: 'ADD', dish, customizationLabel, extraPrice });
      return true;
    };

    return {
      state,
      dispatch,
      itemCount,
      subtotal,
      mrpTotal,
      discount,
      goldSavings,
      gstAndCharges,
      totalToPay,
      totalSavings,
      getDishQty,
      addDishWithConflictCheck,
    };
  }, [state]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
