import { useState } from 'react';
import { SlidersHorizontal, Zap } from 'lucide-react';
import { homeFilterChips, sortOptions } from '../../data/filters';
import { useFilters } from '../../context/FilterContext';
import { Chip } from '../ui/Chip';
import { BottomSheet } from '../ui/BottomSheet';
import { FilterId } from '../../types';

export function FilterBar() {
  const { activeFilters, toggleFilter, sort, setSort, clearAll } = useFilters();
  const [sortSheetOpen, setSortSheetOpen] = useState(false);

  const handleChipClick = (id: FilterId) => {
    if (id === 'sort' || id === 'schedule') {
      setSortSheetOpen(true);
      return;
    }
    toggleFilter(id);
  };

  return (
    <>
      <div className="sticky top-0 z-20 bg-white/95 backdrop-blur-sm py-2.5 border-b border-line/50">
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar px-4">
          {homeFilterChips.map((chip) => {
            const isActive =
              chip.id === 'sort' ? sort !== 'relevance' : activeFilters.has(chip.id);

            return (
              <Chip
                key={chip.id}
                active={isActive}
                hasDropdown={chip.kind === 'dropdown'}
                leftIcon={
                  chip.id === 'sort' ? (
                    <SlidersHorizontal className="w-3.5 h-3.5" />
                  ) : chip.id === 'near-fast' ? (
                    <Zap className="w-3.5 h-3.5 fill-rating-high text-rating-high" />
                  ) : undefined
                }
                onClick={() => handleChipClick(chip.id)}
              >
                {chip.label}
              </Chip>
            );
          })}
        </div>
      </div>

      <BottomSheet
        open={sortSheetOpen}
        onClose={() => setSortSheetOpen(false)}
        title="Sort & Filters"
        showFloatingClose={false}
      >
        <div className="p-4 bg-white space-y-4">
          <div>
            <p className="text-[12px] font-bold uppercase tracking-wider text-ink-500 mb-2">
              Sort by
            </p>
            <div className="space-y-1">
              {sortOptions.map((opt) => {
                const selected = sort === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => {
                      setSort(opt.id);
                      setSortSheetOpen(false);
                    }}
                    className="w-full flex items-center justify-between py-2.5 px-2 rounded-lg hover:bg-surface-sunken text-left"
                  >
                    <span className="text-[14px] font-medium text-ink-900">{opt.label}</span>
                    <span
                      className={
                        selected
                          ? 'w-5 h-5 rounded-full border-2 border-brand flex items-center justify-center'
                          : 'w-5 h-5 rounded-full border-2 border-ink-400'
                      }
                    >
                      {selected && <span className="w-2.5 h-2.5 rounded-full bg-brand" />}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex gap-3 pt-2 border-t border-line">
            <button
              type="button"
              onClick={() => {
                clearAll();
                setSortSheetOpen(false);
              }}
              className="flex-1 py-2.5 rounded-btn border border-line text-[14px] font-semibold text-ink-700"
            >
              Clear all
            </button>
            <button
              type="button"
              onClick={() => setSortSheetOpen(false)}
              className="flex-1 py-2.5 rounded-btn bg-brand text-white text-[14px] font-semibold"
            >
              Apply
            </button>
          </div>
        </div>
      </BottomSheet>
    </>
  );
}
