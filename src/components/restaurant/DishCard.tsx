import { useState } from 'react';
import { Bookmark, Share2 } from 'lucide-react';
import clsx from 'clsx';
import { Dish } from '../../types';
import { VegIcon } from '../ui/VegIcon';
import { AddButton } from '../ui/AddButton';
import { formatINR } from '../../utils/format';

export interface DishCardProps {
  dish: Dish;
  quantity: number;
  onAdd: () => void;
  onIncrement: () => void;
  onDecrement: () => void;
  compact?: boolean;
}

export function DishCard({
  dish,
  quantity,
  onAdd,
  onIncrement,
  onDecrement,
  compact = false,
}: DishCardProps) {
  const [expanded, setExpanded] = useState(false);
  const [bookmarked, setBookmarked] = useState(false);

  if (compact) {
    return (
      <div className="flex items-center justify-between gap-3 py-3 border-b border-line/60 last:border-b-0">
        <div className="flex items-start gap-2.5 min-w-0">
          {dish.image && (
            <div className="relative w-14 h-14 rounded-xl overflow-hidden shrink-0 bg-surface-muted">
              <img src={dish.image} alt={dish.name} loading="lazy" className="w-full h-full object-cover" />
              <div className="absolute top-1 left-1">
                <VegIcon type={dish.foodType} size={14} />
              </div>
            </div>
          )}
          <div className="min-w-0">
            <h4 className="text-[15px] font-bold text-ink-900 truncate">{dish.name}</h4>
            <p className="text-[13px] font-semibold text-ink-900 tabular-nums mt-0.5">
              {formatINR(dish.price)}
            </p>
            {dish.lastOrderedAgo && (
              <p className="text-[12px] text-ink-500 mt-0.5">{dish.lastOrderedAgo}</p>
            )}
          </div>
        </div>
        <div className="shrink-0">
          <AddButton
            size="sm"
            quantity={quantity}
            onAdd={onAdd}
            onIncrement={onIncrement}
            onDecrement={onDecrement}
            isCustomizable={dish.isCustomizable}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="py-4 border-b border-line/70 last:border-b-0 flex justify-between gap-3">
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <VegIcon type={dish.foodType} size={16} />
          {dish.isBestseller && (
            <span className="text-[11px] font-bold text-amber-600 bg-amber-50 px-1.5 py-0.5 rounded">
              ★ Bestseller
            </span>
          )}
        </div>

        <h4 className="text-[16px] font-bold text-ink-900 mt-1.5 leading-snug">{dish.name}</h4>

        {dish.isHighlyReordered && (
          <div className="flex items-center gap-2 mt-1.5">
            <div className="w-12 h-2 rounded-full bg-rating-high/20 overflow-hidden">
              <div className="w-9 h-full bg-rating-high rounded-full" />
            </div>
            <span className="text-[11px] font-medium text-ink-500">Highly reordered</span>
          </div>
        )}

        <div className="mt-2 flex items-baseline gap-1.5 tabular-nums">
          <span className="text-[15px] font-bold text-ink-900">{formatINR(dish.price)}</span>
          {dish.originalPrice && (
            <span className="text-[13px] text-ink-400 line-through">
              {formatINR(dish.originalPrice)}
            </span>
          )}
        </div>

        {dish.discountLabel && (
          <p className="text-[12px] font-bold text-offer mt-0.5">{dish.discountLabel}</p>
        )}
        {dish.servingInfo && (
          <p className="text-[12px] text-ink-500 mt-0.5">{dish.servingInfo}</p>
        )}
        {dish.notEligibleForCoupons && (
          <p className="text-[11px] font-medium text-ink-500 tracking-wide uppercase mt-1">
            NOT ELIGIBLE FOR COUPONS
          </p>
        )}

        {dish.description && (
          <p className="text-[13px] text-ink-500 mt-1.5 leading-relaxed">
            {expanded || dish.description.length <= 72
              ? dish.description
              : `${dish.description.slice(0, 72)}... `}
            {!expanded && dish.description.length > 72 && (
              <button
                type="button"
                onClick={() => setExpanded(true)}
                className="font-semibold text-ink-700"
              >
                more
              </button>
            )}
          </p>
        )}

        <div className="flex items-center gap-2 mt-3">
          <button
            type="button"
            aria-label="Bookmark dish"
            onClick={() => setBookmarked((b) => !b)}
            className="w-8 h-8 rounded-full border border-line flex items-center justify-center text-ink-700 hover:bg-surface-sunken"
          >
            <Bookmark className={clsx('w-4 h-4', bookmarked && 'fill-brand text-brand')} />
          </button>
          <button
            type="button"
            aria-label="Share dish"
            className="w-8 h-8 rounded-full border border-line flex items-center justify-center text-ink-700 hover:bg-surface-sunken"
          >
            <Share2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="shrink-0 flex flex-col items-center">
        {dish.image ? (
          <div className="relative w-[132px]">
            <img
              src={dish.image}
              alt={dish.name}
              loading="lazy"
              className="w-[132px] h-[126px] rounded-2xl object-cover bg-surface-muted"
            />
            <div className="relative -mt-5 flex justify-center">
              <AddButton
                quantity={quantity}
                onAdd={onAdd}
                onIncrement={onIncrement}
                onDecrement={onDecrement}
                isCustomizable={dish.isCustomizable}
              />
            </div>
          </div>
        ) : (
          <div className="pt-4">
            <AddButton
              quantity={quantity}
              onAdd={onAdd}
              onIncrement={onIncrement}
              onDecrement={onDecrement}
              isCustomizable={dish.isCustomizable}
            />
          </div>
        )}
      </div>
    </div>
  );
}
