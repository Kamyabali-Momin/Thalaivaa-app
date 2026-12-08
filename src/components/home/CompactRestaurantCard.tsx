import { Link } from 'react-router-dom';
import { Clock } from 'lucide-react';
import { Restaurant } from '../../types';
import { RatingBadge } from '../ui/RatingBadge';

export interface CompactRestaurantCardProps {
  restaurant: Restaurant;
}

export function CompactRestaurantCard({ restaurant }: CompactRestaurantCardProps) {
  return (
    <Link
      to={`/restaurant/${restaurant.id}`}
      className="flex flex-col group active:scale-[0.98] transition-transform"
    >
      <div className="relative aspect-[1/0.86] rounded-xl overflow-hidden bg-surface-muted">
        <img
          src={restaurant.images[0]}
          alt={restaurant.name}
          loading="lazy"
          className="w-full h-full object-cover"
        />
        {restaurant.imageBadge && (
          <div className="absolute top-0 inset-x-0 bg-gradient-to-b from-black/75 via-black/45 to-transparent px-2 pt-1.5 pb-3">
            <p className="text-[10px] font-bold text-white leading-tight truncate">
              {restaurant.imageBadge}
            </p>
          </div>
        )}
        <div className="absolute bottom-1.5 left-1.5">
          <RatingBadge rating={restaurant.rating} size="sm" />
        </div>
      </div>

      <h3 className="text-[13px] font-bold text-ink-900 truncate mt-1.5 leading-snug">
        {restaurant.name}
      </h3>
      <div className="flex items-center gap-1 text-[11px] text-ink-500 mt-0.5 tabular-nums">
        <Clock className="w-3 h-3 shrink-0 text-ink-400" />
        <span className="truncate">
          {restaurant.deliveryTimeMins[0]}–{restaurant.deliveryTimeMins[1]} mins
        </span>
      </div>
    </Link>
  );
}
