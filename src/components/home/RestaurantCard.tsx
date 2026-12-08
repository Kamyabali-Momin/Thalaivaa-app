import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, Clock, BadgePercent } from 'lucide-react';
import clsx from 'clsx';
import { Restaurant } from '../../types';
import { RatingBadge } from '../ui/RatingBadge';
import { formatINR } from '../../utils/format';

export interface RestaurantCardProps {
  restaurant: Restaurant;
}

export function RestaurantCard({ restaurant }: RestaurantCardProps) {
  const [saved, setSaved] = useState(false);

  return (
    <div className="mx-4 mb-5 rounded-card shadow-card bg-white overflow-hidden border border-line/50">
      <Link to={`/restaurant/${restaurant.id}`} className="block active:scale-[0.99] transition-transform">
        <div className="relative aspect-[16/10] bg-surface-muted overflow-hidden">
          <img
            src={restaurant.images[0]}
            alt={restaurant.name}
            loading="lazy"
            className="w-full h-full object-cover"
          />

          <button
            type="button"
            aria-label={saved ? 'Remove from favorites' : 'Save restaurant'}
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              setSaved((prev) => !prev);
            }}
            className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center shadow-sm"
          >
            <Heart
              className={clsx(
                'w-4 h-4 transition-colors',
                saved ? 'fill-brand text-brand' : 'text-ink-700',
              )}
            />
          </button>

          {restaurant.offer && (
            <div className="absolute bottom-3 left-3 bg-offer text-white px-2.5 py-1 rounded-md text-[11px] font-bold shadow-sm flex items-center gap-1">
              <BadgePercent className="w-3.5 h-3.5" />
              <span>{restaurant.offer.label}</span>
            </div>
          )}
        </div>

        <div className="p-3.5">
          <div className="flex items-start justify-between gap-2">
            <h3 className="text-title text-ink-900 truncate">{restaurant.name}</h3>
            <RatingBadge rating={restaurant.rating} size="md" />
          </div>

          <div className="flex items-center gap-1.5 text-meta text-ink-500 mt-1 tabular-nums">
            <Clock className="w-3.5 h-3.5 text-ink-500" />
            <span>
              {restaurant.deliveryTimeMins[0]}–{restaurant.deliveryTimeMins[1]} mins
            </span>
            <span>•</span>
            <span>{restaurant.distanceKm.toFixed(1)} km</span>
          </div>

          <p className="text-meta text-ink-500 truncate mt-1">
            {restaurant.cuisines.join(', ')} • {formatINR(restaurant.priceForOne)} for one
          </p>
        </div>
      </Link>
    </div>
  );
}
