import { useEffect, useMemo, useState } from 'react';
import { Bookmark, Share2, Minus, Plus, Check } from 'lucide-react';
import clsx from 'clsx';
import { Dish } from '../../types';
import { BottomSheet } from '../ui/BottomSheet';
import { VegIcon } from '../ui/VegIcon';
import { formatINR } from '../../utils/format';

export interface DishCustomizationSheetProps {
  dish: Dish | null;
  onClose: () => void;
  onConfirm: (dish: Dish, quantity: number, label: string, extraPrice: number) => void;
}

export function DishCustomizationSheet({
  dish,
  onClose,
  onConfirm,
}: DishCustomizationSheetProps) {
  const [qty, setQty] = useState(1);
  const [selectedSingle, setSelectedSingle] = useState<Record<string, string>>({});
  const [selectedMulti, setSelectedMulti] = useState<Record<string, string[]>>({});

  useEffect(() => {
    if (!dish) return;
    setQty(1);
    const initialSingle: Record<string, string> = {};
    dish.customizationGroups?.forEach((g) => {
      if (g.type === 'single' && g.options[0]) {
        initialSingle[g.id] = g.options[0].id;
      }
    });
    setSelectedSingle(initialSingle);
    setSelectedMulti({});
  }, [dish]);

  const { extraPrice, summaryLabel } = useMemo(() => {
    if (!dish?.customizationGroups) return { extraPrice: 0, summaryLabel: 'Regular' };
    let extra = 0;
    const labels: string[] = [];

    for (const group of dish.customizationGroups) {
      if (group.type === 'single') {
        const chosenId = selectedSingle[group.id];
        const opt = group.options.find((o) => o.id === chosenId);
        if (opt) {
          extra += opt.price;
          labels.push(opt.name);
        }
      } else {
        const chosenIds = selectedMulti[group.id] ?? [];
        for (const id of chosenIds) {
          const opt = group.options.find((o) => o.id === id);
          if (opt) {
            extra += opt.price;
            labels.push(opt.name);
          }
        }
      }
    }

    return {
      extraPrice: extra,
      summaryLabel: labels.join(', ') || 'Regular',
    };
  }, [dish, selectedSingle, selectedMulti]);

  if (!dish) return null;

  const finalUnitPrice = dish.price + extraPrice;
  const originalUnitPrice = (dish.originalPrice ?? dish.price) + extraPrice;

  const toggleMulti = (groupId: string, optionId: string, maxSelect = 4) => {
    setSelectedMulti((prev) => {
      const current = prev[groupId] ?? [];
      if (current.includes(optionId)) {
        return { ...prev, [groupId]: current.filter((id) => id !== optionId) };
      }
      if (current.length >= maxSelect) return prev;
      return { ...prev, [groupId]: [...current, optionId] };
    });
  };

  return (
    <BottomSheet open={Boolean(dish)} onClose={onClose} showFloatingClose>
      <div className="bg-white px-4 py-3.5 rounded-t-sheet border-b border-line flex items-center justify-between gap-3 sticky top-0 z-10">
        <div className="flex items-center gap-3 min-w-0">
          {dish.image && (
            <img
              src={dish.image}
              alt={dish.name}
              className="w-11 h-11 rounded-lg object-cover shrink-0"
            />
          )}
          <h3 className="text-[16px] font-bold text-ink-900 leading-snug line-clamp-2">
            {dish.name}
          </h3>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            aria-label="Bookmark"
            className="w-8 h-8 rounded-full border border-line flex items-center justify-center text-ink-700"
          >
            <Bookmark className="w-4 h-4" />
          </button>
          <button
            type="button"
            aria-label="Share"
            className="w-8 h-8 rounded-full border border-line flex items-center justify-center text-ink-700"
          >
            <Share2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="p-3.5 space-y-3.5 pb-24">
        {dish.customizationGroups?.map((group) => (
          <div key={group.id} className="bg-white rounded-2xl p-4 shadow-sm border border-line/50">
            <h4 className="text-[14px] font-extrabold text-ink-900 uppercase tracking-tight">
              {group.title}
            </h4>
            <p className="text-[12px] text-ink-500 mt-0.5 mb-3">{group.subtitle}</p>

            <div className="space-y-3">
              {group.options.map((opt) => {
                const isSelected =
                  group.type === 'single'
                    ? selectedSingle[group.id] === opt.id
                    : (selectedMulti[group.id] ?? []).includes(opt.id);

                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => {
                      if (group.type === 'single') {
                        setSelectedSingle((prev) => ({ ...prev, [group.id]: opt.id }));
                      } else {
                        toggleMulti(group.id, opt.id, group.maxSelect);
                      }
                    }}
                    className="w-full flex items-center justify-between gap-3 text-left py-0.5"
                  >
                    <div className="flex items-start gap-2.5 min-w-0">
                      <div className="mt-0.5">
                        <VegIcon type={opt.foodType} size={14} />
                      </div>
                      <span className="text-[14px] font-medium text-ink-900">{opt.name}</span>
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                      {opt.price > 0 && (
                        <span className="text-[13px] font-medium text-ink-700 tabular-nums">
                          {formatINR(opt.price)}
                        </span>
                      )}

                      {group.type === 'single' ? (
                        <span
                          className={clsx(
                            'w-5 h-5 rounded-full border-2 flex items-center justify-center',
                            isSelected ? 'border-brand' : 'border-brand/60',
                          )}
                        >
                          {isSelected && <span className="w-2.5 h-2.5 rounded-full bg-brand" />}
                        </span>
                      ) : (
                        <span
                          className={clsx(
                            'w-5 h-5 rounded-[5px] border-2 flex items-center justify-center',
                            isSelected ? 'border-brand bg-brand text-white' : 'border-brand/60',
                          )}
                        >
                          {isSelected && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                        </span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      <div className="sticky bottom-0 bg-white border-t border-line px-4 py-3 flex items-center gap-3">
        <div className="flex items-center justify-between w-[112px] h-11 rounded-btn border border-brand/50 bg-brand-light/40 px-2.5 text-brand font-bold">
          <button
            type="button"
            aria-label="Decrease"
            onClick={() => setQty((q) => Math.max(1, q - 1))}
            className="p-1"
          >
            <Minus className="w-4 h-4 stroke-[2.5]" />
          </button>
          <span className="tabular-nums text-[15px] text-ink-900">{qty}</span>
          <button
            type="button"
            aria-label="Increase"
            onClick={() => setQty((q) => q + 1)}
            className="p-1"
          >
            <Plus className="w-4 h-4 stroke-[2.5]" />
          </button>
        </div>

        <button
          type="button"
          onClick={() => onConfirm(dish, qty, summaryLabel, extraPrice)}
          className="flex-1 h-11 rounded-btn bg-brand text-white font-bold text-[15px] flex items-center justify-center gap-1.5 shadow-sm active:scale-[0.98] transition-transform"
        >
          <span>Add item -</span>
          {dish.originalPrice && (
            <span className="line-through text-white/75 text-[13px] tabular-nums">
              {formatINR(originalUnitPrice * qty)}
            </span>
          )}
          <span className="tabular-nums">{formatINR(finalUnitPrice * qty)}</span>
        </button>
      </div>
    </BottomSheet>
  );
}
