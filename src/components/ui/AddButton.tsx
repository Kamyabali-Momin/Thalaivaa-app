import { Minus, Plus } from 'lucide-react';
import { motion } from 'framer-motion';
import clsx from 'clsx';

export interface AddButtonProps {
  quantity: number;
  onAdd: () => void;
  onIncrement: () => void;
  onDecrement: () => void;
  size?: 'md' | 'sm';
  isCustomizable?: boolean;
}

export function AddButton({
  quantity,
  onAdd,
  onIncrement,
  onDecrement,
  size = 'md',
  isCustomizable = false,
}: AddButtonProps) {
  return (
    <div className="flex flex-col items-center">
      {quantity <= 0 ? (
        <motion.button
          type="button"
          whileTap={{ scale: 0.95 }}
          onClick={onAdd}
          className={clsx(
            'relative bg-white border border-brand/40 text-brand font-extrabold rounded-btn shadow-card flex items-center justify-center transition-colors hover:bg-brand-light',
            size === 'md' ? 'w-[104px] h-[38px] text-[15px]' : 'w-[86px] h-[32px] text-[13px]',
          )}
        >
          <span>ADD</span>
          <Plus className="w-3 h-3 absolute top-1.5 right-2 stroke-[2.75]" />
        </motion.button>
      ) : (
        <motion.div
          layout
          className={clsx(
            'bg-brand text-white font-bold rounded-btn shadow-card flex items-center justify-between px-2',
            size === 'md' ? 'w-[104px] h-[38px] text-[14px]' : 'w-[86px] h-[32px] text-[13px]',
          )}
        >
          <button
            type="button"
            aria-label="Decrease quantity"
            onClick={onDecrement}
            className="p-1.5 active:scale-90 transition-transform"
          >
            <Minus className="w-3.5 h-3.5 stroke-[2.75]" />
          </button>
          <span className="tabular-nums">{quantity}</span>
          <button
            type="button"
            aria-label="Increase quantity"
            onClick={onIncrement}
            className="p-1.5 active:scale-90 transition-transform"
          >
            <Plus className="w-3.5 h-3.5 stroke-[2.75]" />
          </button>
        </motion.div>
      )}
      {isCustomizable && (
        <span className="text-[10px] text-ink-500 mt-1 font-medium">customisable</span>
      )}
    </div>
  );
}
