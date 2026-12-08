import React from 'react';
import { ChevronDown } from 'lucide-react';
import clsx from 'clsx';

export interface ChipProps extends React.ComponentPropsWithoutRef<'button'> {
  active?: boolean;
  hasDropdown?: boolean;
  leftIcon?: React.ReactNode;
}

export function Chip({
  active = false,
  hasDropdown = false,
  leftIcon,
  children,
  className,
  ...rest
}: ChipProps) {
  return (
    <button
      type="button"
      className={clsx(
        'inline-flex items-center gap-1.5 px-3 py-1.5 rounded-chip border text-[13px] font-medium whitespace-nowrap transition-colors shrink-0 min-h-[34px]',
        active
          ? 'bg-brand-light border-brand text-brand-dark'
          : 'bg-white border-line text-ink-900 hover:bg-surface-sunken',
        className,
      )}
      {...rest}
    >
      {leftIcon}
      <span>{children}</span>
      {hasDropdown && <ChevronDown className="w-3.5 h-3.5 text-ink-700" />}
    </button>
  );
}
