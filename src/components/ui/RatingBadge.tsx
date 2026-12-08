import { Star } from 'lucide-react';
import clsx from 'clsx';
import { getRatingBgClass } from '../../utils/format';

export interface RatingBadgeProps {
  rating: number;
  size?: 'sm' | 'md';
}

export function RatingBadge({ rating, size = 'sm' }: RatingBadgeProps) {
  return (
    <span
      className={clsx(
        'inline-flex items-center gap-0.5 text-white font-bold tabular-nums rounded-badge',
        getRatingBgClass(rating),
        size === 'sm' ? 'px-1.5 py-0.5 text-[11px]' : 'px-2 py-0.5 text-[13px]',
      )}
    >
      <Star className={clsx('fill-white text-white', size === 'sm' ? 'w-2.5 h-2.5' : 'w-3 h-3')} />
      <span>{rating.toFixed(1)}</span>
    </span>
  );
}
