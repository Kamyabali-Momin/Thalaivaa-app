import React, { createContext, useContext, useMemo, useState } from 'react';
import { FilterId, SortOption } from '../types';

export interface FilterContextValue {
  activeFilters: Set<FilterId>;
  sort: SortOption;
  category: string | null;
  vegMode: boolean;
  hostMode: boolean;
  toggleFilter: (id: FilterId) => void;
  setSort: (sort: SortOption) => void;
  setCategory: (category: string | null) => void;
  setVegMode: (value: boolean) => void;
  setHostMode: (value: boolean) => void;
  clearAll: () => void;
}

const FilterContext = createContext<FilterContextValue | null>(null);

export function FilterProvider({ children }: { children: React.ReactNode }) {
  const [activeFilters, setActiveFilters] = useState<Set<FilterId>>(() => new Set());
  const [sort, setSort] = useState<SortOption>('relevance');
  const [category, setCategory] = useState<string | null>('all');
  const [vegMode, setVegMode] = useState(false);
  const [hostMode, setHostMode] = useState(false);

  const toggleFilter = (id: FilterId) => {
    setActiveFilters((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const clearAll = () => {
    setActiveFilters(new Set());
    setSort('relevance');
    setCategory('all');
    setVegMode(false);
  };

  const value = useMemo<FilterContextValue>(
    () => ({
      activeFilters,
      sort,
      category,
      vegMode,
      hostMode,
      toggleFilter,
      setSort,
      setCategory,
      setVegMode,
      setHostMode,
      clearAll,
    }),
    [activeFilters, sort, category, vegMode, hostMode],
  );

  return <FilterContext.Provider value={value}>{children}</FilterContext.Provider>;
}

export function useFilters(): FilterContextValue {
  const ctx = useContext(FilterContext);
  if (!ctx) throw new Error('useFilters must be used within FilterProvider');
  return ctx;
}
