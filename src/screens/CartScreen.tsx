/*
 * Cart / Checkout Screen Spec (refs: Image 21, 22, 23, 24):
 * - Header: Back, Restaurant name, "25-30 mins to Home | address v", Share
 * - Savings strip: "You saved ₹xxx, including ₹27 with Gold"
 * - Special offer card ("Get a free Thalaivaa Dining voucher worth ₹300", ADDED x)
 * - Cart items card with stepper, + Add more items, Add a note
 * - "Complete your meal with" horizontal upsell strip
 * - Coupon row + View all coupons sheet
 * - Delivery details + expandable Total Bill summary
 * - Donate to Feeding India card (₹5, ₹10, ₹15 1 MEAL, Custom)
 * - Cancellation policy + Sticky bottom bar (Thalaivaa Wallet + PAY USING + Place Order)
 */
import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  Share2,
  ChevronDown,
  ChevronRight,
  Plus,
  Minus,
  FileText,
  Check,
  Zap,
  MapPin,
  Phone,
  ReceiptText,
  Wallet,
  X,
  BadgePercent,
  UtensilsCrossed,
} from 'lucide-react';
import clsx from 'clsx';
import { useCart } from '../context/CartContext';
import { useLocationContext } from '../context/LocationContext';
import { restaurants } from '../data/restaurants';
import { availableCoupons } from '../data/offers';
import { VegIcon } from '../components/ui/VegIcon';
import { BottomSheet } from '../components/ui/BottomSheet';
import { formatINR } from '../utils/format';

export function CartScreen() {
  const navigate = useNavigate();
  const {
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
    addDishWithConflictCheck,
  } = useCart();
  const { selectedAddress } = useLocationContext();

  const [couponSheetOpen, setCouponSheetOpen] = useState(false);
  const [billExpanded, setBillExpanded] = useState(false);
  const [noteOpen, setNoteOpen] = useState(false);
  const [voucherModalOpen, setVoucherModalOpen] = useState(false);

  const lines = Object.values(state.lines);
  const restaurant = useMemo(
    () => restaurants.find((r) => r.id === state.restaurantId) ?? restaurants[0]!,
    [state.restaurantId],
  );

  const upsellDishes = useMemo(
    () => restaurant.menu.flatMap((s) => s.items).slice(0, 4),
    [restaurant],
  );

  if (itemCount === 0) {
    return (
      <div className="min-h-screen bg-surface-muted flex flex-col">
        <header className="bg-white px-4 py-3 border-b border-line flex items-center gap-3">
          <button
            type="button"
            aria-label="Back"
            onClick={() => navigate(-1)}
            className="p-1.5 rounded-full hover:bg-surface-sunken"
          >
            <ArrowLeft className="w-5 h-5 text-ink-900" />
          </button>
          <h1 className="text-[17px] font-bold text-ink-900">Your Cart</h1>
        </header>

        <div className="flex-1 flex flex-col items-center justify-center px-6 text-center">
          <div className="w-20 h-20 rounded-full bg-brand-light flex items-center justify-center text-brand mb-4">
            <UtensilsCrossed className="w-9 h-9" />
          </div>
          <h2 className="text-[18px] font-bold text-ink-900">Your cart is empty</h2>
          <p className="text-[13px] text-ink-500 mt-1">
            Add delicious dishes from your favourite restaurants to get started.
          </p>
          <button
            type="button"
            onClick={() => navigate('/')}
            className="mt-5 px-6 py-2.5 rounded-btn bg-brand text-white text-[14px] font-bold shadow-sm"
          >
            Browse restaurants
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-surface-muted pb-40">
      {/* Header */}
      <header className="sticky top-0 z-30 bg-white border-b border-line/70 px-3 py-2.5 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <button
            type="button"
            aria-label="Back"
            onClick={() => navigate(-1)}
            className="w-9 h-9 rounded-full flex items-center justify-center hover:bg-surface-sunken shrink-0"
          >
            <ArrowLeft className="w-5 h-5 text-ink-900" />
          </button>
          <div className="min-w-0">
            <p className="text-[13px] font-bold text-ink-900 truncate">{restaurant.name}</p>
            <p className="text-[12px] text-ink-500 truncate flex items-center gap-1">
              <span className="font-semibold text-rating-high">
                {restaurant.deliveryTimeMins[0]}–{restaurant.deliveryTimeMins[1]} mins to{' '}
                {selectedAddress.label}
              </span>
              <span>|</span>
              <span className="truncate">{selectedAddress.shortAddress}</span>
              <ChevronDown className="w-3.5 h-3.5 shrink-0" />
            </p>
          </div>
        </div>
        <button
          type="button"
          aria-label="Share cart"
          className="w-9 h-9 rounded-full border border-line flex items-center justify-center shrink-0"
        >
          <Share2 className="w-4 h-4 text-ink-700" />
        </button>
      </header>

      {/* Savings Strip */}
      <div className="bg-offer-light px-4 py-2 text-[12px] font-semibold text-offer flex items-center gap-2">
        <span>🥳</span>
        <span>
          You saved {formatINR(totalSavings)}, including {formatINR(goldSavings)} with{' '}
          <strong className="text-gold">Family Club</strong>
        </span>
      </div>

      <div className="p-3 space-y-3">
        {/* Special offer card */}
        <div className="bg-white rounded-2xl p-3.5 shadow-sm border border-line/50">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[13px] font-bold text-ink-900">Special offer for you</span>
            <span className="text-[14px]">🎁</span>
          </div>
          <div className="flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => setVoucherModalOpen(true)}
              className="flex items-center gap-3 text-left min-w-0"
            >
              <div className="w-11 h-11 rounded-xl bg-brand-light text-brand flex items-center justify-center shrink-0">
                <UtensilsCrossed className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <p className="text-[13px] font-bold text-ink-900 leading-snug">
                  Get a free Thalaivaa Dining voucher worth ₹300
                </p>
                <p className="text-[11px] font-medium text-offer mt-0.5">
                  Claim voucher after order is placed
                </p>
              </div>
            </button>

            <div className="flex flex-col items-end shrink-0">
              <button
                type="button"
                onClick={() => dispatch({ type: 'TOGGLE_VOUCHER', added: !state.diningVoucherAdded })}
                className={clsx(
                  'px-2.5 py-1 rounded-lg border text-[11px] font-bold flex items-center gap-1',
                  state.diningVoucherAdded
                    ? 'border-line bg-surface-sunken text-ink-900'
                    : 'border-brand text-brand',
                )}
              >
                {state.diningVoucherAdded ? (
                  <>
                    ADDED <X className="w-3 h-3" />
                  </>
                ) : (
                  'ADD'
                )}
              </button>
              <span className="text-[11px] text-offer font-bold mt-1">
                <span className="line-through text-ink-400 font-normal mr-1">₹300</span>FREE
              </span>
            </div>
          </div>
        </div>

        {/* Cart Items Card */}
        <div className="bg-white rounded-2xl p-3.5 shadow-sm border border-line/50 space-y-3">
          {lines.map((line) => {
            const unitPrice = line.dish.price + line.extraPrice;
            const unitOrig = (line.dish.originalPrice ?? line.dish.price) + line.extraPrice;

            return (
              <div key={line.lineKey} className="flex items-start justify-between gap-2">
                <div className="flex items-start gap-2 min-w-0">
                  <div className="mt-1">
                    <VegIcon type={line.dish.foodType} size={14} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[14px] font-bold text-ink-900 leading-snug">
                      {line.dish.name}
                    </p>
                    {line.customizationLabel && (
                      <p className="text-[12px] text-ink-500">{line.customizationLabel}</p>
                    )}
                    <button
                      type="button"
                      onClick={() => navigate(`/restaurant/${restaurant.id}`)}
                      className="text-[12px] font-semibold text-ink-700 flex items-center gap-0.5 mt-0.5"
                    >
                      Edit <ChevronRight className="w-3 h-3" />
                    </button>
                    {line.dish.notEligibleForCoupons && (
                      <p className="text-[10px] font-medium text-ink-500 tracking-wide uppercase mt-1">
                        NOT ELIGIBLE FOR COUPONS
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex flex-col items-end shrink-0">
                  <div className="flex items-center justify-between w-[86px] h-8 rounded-lg border border-brand/40 bg-brand-light/40 px-2 text-brand font-bold">
                    <button
                      type="button"
                      aria-label="Decrease"
                      onClick={() => dispatch({ type: 'DECREMENT', lineKey: line.lineKey })}
                    >
                      <Minus className="w-3.5 h-3.5 stroke-[2.5]" />
                    </button>
                    <span className="text-[13px] text-ink-900 tabular-nums">{line.quantity}</span>
                    <button
                      type="button"
                      aria-label="Increase"
                      onClick={() => dispatch({ type: 'INCREMENT', lineKey: line.lineKey })}
                    >
                      <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
                    </button>
                  </div>

                  <div className="flex items-baseline gap-1 mt-1 tabular-nums">
                    <span className="text-[13px] font-bold text-ink-900">
                      {formatINR(unitPrice * line.quantity)}
                    </span>
                    {line.dish.originalPrice && (
                      <span className="text-[11px] text-ink-400 line-through">
                        {formatINR(unitOrig * line.quantity)}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            );
          })}

          <div className="pt-2 border-t border-line/60 flex items-center gap-2">
            <button
              type="button"
              onClick={() => navigate(`/restaurant/${restaurant.id}`)}
              className="px-3 py-2 rounded-xl border border-line text-[12px] font-bold text-brand flex items-center gap-1"
            >
              <Plus className="w-3.5 h-3.5" /> Add more items
            </button>
            <button
              type="button"
              onClick={() => setNoteOpen((n) => !n)}
              className="flex-1 px-3 py-2 rounded-xl border border-line text-[12px] font-medium text-ink-700 flex items-center gap-1.5 truncate"
            >
              <FileText className="w-3.5 h-3.5 text-ink-500 shrink-0" />
              <span className="truncate">
                {state.cookingNote || 'Add a note for the restaurant'}
              </span>
            </button>
          </div>

          {noteOpen && (
            <input
              type="text"
              value={state.cookingNote}
              onChange={(e) => dispatch({ type: 'SET_COOKING_NOTE', note: e.target.value })}
              placeholder="e.g. Make it less spicy, no cutlery..."
              className="w-full px-3 py-2 rounded-lg border border-line text-[13px] focus:outline-none focus:border-brand"
            />
          )}
        </div>

        {/* Complete your meal with */}
        <div className="bg-white rounded-2xl p-3.5 shadow-sm border border-line/50">
          <h3 className="text-[14px] font-bold text-ink-900 mb-3">
            Complete your meal with
          </h3>
          <div className="flex gap-2.5 overflow-x-auto no-scrollbar">
            {upsellDishes.map((d) => (
              <div key={d.id} className="w-[104px] shrink-0">
                <div className="relative h-[86px] rounded-xl overflow-hidden bg-surface-muted">
                  {d.image && (
                    <img src={d.image} alt={d.name} className="w-full h-full object-cover" />
                  )}
                  <div className="absolute bottom-1.5 left-1.5">
                    <VegIcon type={d.foodType} size={14} />
                  </div>
                  <button
                    type="button"
                    aria-label={`Add ${d.name}`}
                    onClick={() => addDishWithConflictCheck(d)}
                    className="absolute bottom-1.5 right-1.5 w-6 h-6 rounded-md bg-white border border-brand/50 text-brand flex items-center justify-center shadow-sm"
                  >
                    <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
                  </button>
                </div>
                <p className="text-[12px] font-semibold text-ink-900 line-clamp-2 mt-1.5 leading-tight">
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
        </div>

        {/* Coupons Card */}
        <div className="bg-white rounded-2xl p-3.5 shadow-sm border border-line/50 space-y-2.5">
          {state.appliedCouponCode && (
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-5 h-5 rounded-full bg-rating-high text-white flex items-center justify-center">
                  <Check className="w-3 h-3 stroke-[3]" />
                </span>
                <span className="text-[13px] font-bold text-ink-900">
                  {state.appliedCouponCode} applied!
                </span>
              </div>
              <span className="text-[13px] font-bold text-offer tabular-nums">
                -{formatINR(discount)}
              </span>
            </div>
          )}

          <button
            type="button"
            onClick={() => setCouponSheetOpen(true)}
            className="w-full pt-2 border-t border-line/60 flex items-center justify-between text-left"
          >
            <div className="flex items-center gap-2 text-[13px] font-semibold text-ink-900">
              <BadgePercent className="w-4 h-4 text-ink-700" />
              <span>View all coupons</span>
            </div>
            <ChevronRight className="w-4 h-4 text-ink-500" />
          </button>
        </div>

        {/* Delivery & Bill Summary Card */}
        <div className="bg-white rounded-2xl p-3.5 shadow-sm border border-line/50 divide-y divide-line/60">
          <div className="pb-3 flex items-start gap-2.5">
            <Zap className="w-4 h-4 text-rating-high mt-0.5 shrink-0" />
            <div>
              <p className="text-[13px] font-semibold text-ink-900">
                Delivery in{' '}
                <span className="text-rating-high">
                  {restaurant.deliveryTimeMins[0]}–{restaurant.deliveryTimeMins[1]} mins
                </span>
              </p>
              <p className="text-[12px] text-ink-500 underline decoration-dotted mt-0.5">
                Want this later? Schedule it
              </p>
            </div>
          </div>

          <div className="py-3 flex items-start justify-between gap-2">
            <div className="flex items-start gap-2.5 min-w-0">
              <MapPin className="w-4 h-4 text-ink-700 mt-0.5 shrink-0" />
              <div className="min-w-0">
                <p className="text-[13px] font-semibold text-ink-900">
                  Delivery at <strong>{selectedAddress.label}</strong>
                </p>
                <p className="text-[12px] text-ink-500 truncate mt-0.5">
                  {selectedAddress.fullAddress}
                </p>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-ink-500 shrink-0 mt-1" />
          </div>

          <div className="py-3 flex items-center justify-between">
            <div className="flex items-center gap-2.5 text-[13px] font-semibold text-ink-900">
              <Phone className="w-4 h-4 text-ink-700" />
              <span>Kamyab Ali Momin, +91-9106507362</span>
            </div>
            <ChevronRight className="w-4 h-4 text-ink-500" />
          </div>

          <div className="pt-3">
            <button
              type="button"
              onClick={() => setBillExpanded((b) => !b)}
              className="w-full flex items-center justify-between text-left"
            >
              <div className="flex items-start gap-2.5">
                <ReceiptText className="w-4 h-4 text-ink-700 mt-0.5" />
                <div>
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <span className="text-[13px] font-semibold text-ink-900">Total Bill</span>
                    <span className="text-[12px] text-ink-400 line-through tabular-nums">
                      {formatINR(mrpTotal + gstAndCharges)}
                    </span>
                    <span className="text-[14px] font-bold text-ink-900 tabular-nums">
                      {formatINR(totalToPay)}
                    </span>
                    <span className="text-[11px] font-bold bg-offer-light text-offer px-1.5 py-0.5 rounded">
                      You saved {formatINR(totalSavings)}
                    </span>
                  </div>
                  <p className="text-[11px] text-ink-500 mt-0.5">Incl. taxes and charges</p>
                </div>
              </div>
              <ChevronRight
                className={clsx(
                  'w-4 h-4 text-ink-500 transition-transform',
                  billExpanded && 'rotate-90',
                )}
              />
            </button>

            {billExpanded && (
              <div className="mt-3 pt-3 border-t border-line/60 space-y-1.5 text-[12px] text-ink-700 tabular-nums">
                <div className="flex justify-between">
                  <span>Item total</span>
                  <span>{formatINR(subtotal)}</span>
                </div>
                <div className="flex justify-between text-rating-high">
                  <span>Delivery fee (Family Club Free)</span>
                  <span>FREE</span>
                </div>
                <div className="flex justify-between">
                  <span>GST &amp; restaurant charges</span>
                  <span>{formatINR(gstAndCharges)}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-offer font-semibold">
                    <span>Coupon discount</span>
                    <span>-{formatINR(Math.min(discount, Math.round(subtotal * 0.5)))}</span>
                  </div>
                )}
                {state.donationAmount > 0 && (
                  <div className="flex justify-between">
                    <span>Feeding India donation</span>
                    <span>{formatINR(state.donationAmount)}</span>
                  </div>
                )}
                <div className="flex justify-between font-bold text-ink-900 pt-1.5 border-t border-line/60 text-[13px]">
                  <span>To Pay</span>
                  <span>{formatINR(totalToPay)}</span>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Donate to Feeding India */}
        <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-line/50">
          <div className="bg-gradient-to-r from-[#DCECF7] to-[#EEF6FA] px-4 py-3">
            <p className="text-[15px] font-extrabold text-ink-900">
              Donate to <span className="font-black">feeding india</span>
            </p>
            <p className="text-[12px] text-ink-700 mt-0.5">
              Together, we can fuel young minds to grow, learn, and thrive
            </p>
          </div>
          <div className="p-3 grid grid-cols-4 gap-2">
            {[5, 10, 15].map((amt) => {
              const selected = state.donationAmount === amt;
              return (
                <button
                  key={amt}
                  type="button"
                  onClick={() =>
                    dispatch({ type: 'SET_DONATION', amount: selected ? 0 : amt })
                  }
                  className={clsx(
                    'py-2 rounded-xl border text-[13px] font-bold tabular-nums relative',
                    selected
                      ? 'border-brand bg-brand-light text-brand'
                      : 'border-line text-ink-900',
                  )}
                >
                  {amt === 15 && (
                    <span className="absolute -top-2 left-1/2 -translate-x-1/2 bg-brand-light text-brand text-[8px] font-extrabold px-1.5 rounded uppercase whitespace-nowrap">
                      1 MEAL
                    </span>
                  )}
                  ₹{amt}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => dispatch({ type: 'SET_DONATION', amount: 25 })}
              className={clsx(
                'py-2 rounded-xl border text-[13px] font-bold',
                state.donationAmount === 25
                  ? 'border-brand bg-brand-light text-brand'
                  : 'border-line text-ink-900',
              )}
            >
              Custom
            </button>
          </div>
        </div>

        {/* Cancellation Policy */}
        <div className="px-1 py-2">
          <p className="text-[11px] font-bold uppercase tracking-widest text-ink-500">
            CANCELLATION POLICY
          </p>
          <p className="text-[12px] text-ink-500 mt-1 leading-relaxed">
            A 100% cancellation charge will apply. This helps us compensate the restaurant partner for food preparation.
          </p>
        </div>
      </div>

      {/* Bottom Sticky Payment Bar */}
      <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] z-30 bg-white border-t border-line shadow-nav pb-[env(safe-area-inset-bottom)]">
        <button
          type="button"
          onClick={() => navigate('/payment')}
          className="w-full px-4 py-2.5 border-b border-line/60 flex items-center justify-between text-left"
        >
          <div className="flex items-center gap-2.5">
            <span className="w-8 h-8 rounded-lg bg-brand-light text-brand flex items-center justify-center">
              <Wallet className="w-4 h-4" />
            </span>
            <div>
              <p className="text-[13px] font-bold text-ink-900">Thalaivaa Wallet</p>
              <p className="text-[11px] text-ink-500">Single tap payments. Zero failures</p>
            </div>
          </div>
          <ChevronRight className="w-4 h-4 text-ink-500" />
        </button>

        <div className="px-4 py-2.5 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => navigate('/payment')}
            className="text-left min-w-0 flex-1"
          >
            <p className="text-[10px] font-bold uppercase tracking-wider text-ink-500">
              PAY USING ▴
            </p>
            <p className="text-[14px] font-bold text-ink-900 truncate">{state.paymentMethod}</p>
            <p className="text-[11px] text-ink-500 truncate">Use cash or ask for QR</p>
          </button>

          <button
            type="button"
            onClick={() => {
              dispatch({ type: 'CLEAR' });
              navigate('/order-success', {
                state: { restaurantName: restaurant.name, totalPaid: totalToPay },
              });
            }}
            className="h-12 px-4 rounded-xl bg-brand text-white flex items-center gap-4 shadow-sm active:scale-[0.98] transition-transform shrink-0"
          >
            <div className="text-left leading-tight">
              <p className="text-[14px] font-extrabold tabular-nums">{formatINR(totalToPay)}</p>
              <p className="text-[10px] uppercase tracking-wider text-white/85">TOTAL</p>
            </div>
            <span className="text-[15px] font-bold flex items-center gap-1">
              Place Order <ChevronRight className="w-4 h-4" />
            </span>
          </button>
        </div>
      </div>

      {/* Coupons Bottom Sheet */}
      <BottomSheet
        open={couponSheetOpen}
        onClose={() => setCouponSheetOpen(false)}
        title="Apply Coupon"
        showFloatingClose={false}
      >
        <div className="p-4 bg-white space-y-3">
          {availableCoupons.map((c) => {
            const active = state.appliedCouponCode === c.code;
            return (
              <div
                key={c.id}
                className={clsx(
                  'p-3.5 rounded-xl border flex items-center justify-between gap-3',
                  active ? 'border-brand bg-brand-light/40' : 'border-line',
                )}
              >
                <div>
                  <p className="text-[14px] font-bold text-ink-900">{c.label}</p>
                  <p className="text-[12px] text-ink-500 mt-0.5">
                    Code: <strong className="text-ink-900">{c.code}</strong>
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    dispatch({ type: 'APPLY_COUPON', code: active ? null : (c.code ?? null) });
                    setCouponSheetOpen(false);
                  }}
                  className="px-3.5 py-1.5 rounded-lg bg-brand text-white text-[12px] font-bold"
                >
                  {active ? 'REMOVE' : 'APPLY'}
                </button>
              </div>
            );
          })}
        </div>
      </BottomSheet>

      {/* Dining Voucher Unlocked Modal */}
      {voucherModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-6">
          <div className="w-full max-w-[330px] bg-white rounded-3xl p-6 text-center shadow-float">
            <div className="w-16 h-16 rounded-full border border-brand/40 bg-brand-light text-brand flex items-center justify-center mx-auto mb-4">
              <UtensilsCrossed className="w-7 h-7" />
            </div>
            <h3 className="text-[18px] font-extrabold text-ink-900">Dining voucher unlocked!</h3>
            <p className="text-[13px] text-ink-500 mt-1.5">
              Get a free Thalaivaa Dining voucher worth ₹300
            </p>
            <button
              type="button"
              onClick={() => setVoucherModalOpen(false)}
              className="mt-5 w-full py-2.5 rounded-xl bg-surface-muted text-brand font-bold text-[14px]"
            >
              Got it
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
