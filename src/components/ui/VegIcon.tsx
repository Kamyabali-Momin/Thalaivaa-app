import { FoodType } from '../../types';

export interface VegIconProps {
  type: FoodType;
  size?: 14 | 16 | 18;
}

export function VegIcon({ type, size = 16 }: VegIconProps) {
  const isVeg = type === 'veg';
  const color = isVeg ? '#24963F' : type === 'egg' ? '#D97706' : '#A5432F';

  return (
    <span
      role="img"
      aria-label={isVeg ? 'Vegetarian' : type === 'egg' ? 'Contains egg' : 'Non-vegetarian'}
      style={{ width: size, height: size, borderColor: color }}
      className="inline-flex items-center justify-center border-[1.5px] rounded-[4px] bg-white shrink-0"
    >
      {isVeg ? (
        <span
          style={{
            width: Math.round(size * 0.45),
            height: Math.round(size * 0.45),
            backgroundColor: color,
          }}
          className="rounded-full"
        />
      ) : (
        <svg
          width={Math.round(size * 0.55)}
          height={Math.round(size * 0.55)}
          viewBox="0 0 10 10"
          fill={color}
          aria-hidden="true"
        >
          <polygon points="5,1 9,9 1,9" />
        </svg>
      )}
    </span>
  );
}
