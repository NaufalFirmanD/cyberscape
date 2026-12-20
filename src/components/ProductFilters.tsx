'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import {
  CategoryOption,
  PRICE_RANGES,
  PriceValue,
} from '@/lib/catalog';

interface FilterSectionProps {
  title: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
}

function FilterSection({ title, children, defaultOpen = true }: FilterSectionProps) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className="border-t border-border py-4 first:border-t-0 first:pt-0">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        className="flex min-h-10 w-full items-center justify-between text-sm font-semibold text-foreground"
      >
        {title}
        <ChevronDown
          className={`h-4 w-4 text-muted transition-transform duration-200 ${
            open ? 'rotate-180' : ''
          }`}
        />
      </button>
      {open && <div className="mt-4 space-y-3">{children}</div>}
    </div>
  );
}

interface FiltersPanelProps {
  idPrefix: string;
  categories: (CategoryOption & { count: number })[];
  selectedCategories: string[];
  onToggleCategory: (value: string) => void;
  price: PriceValue;
  onPriceChange: (value: PriceValue) => void;
  onClear: () => void;
  activeCount: number;
  hideHeader?: boolean;
}

export default function FiltersPanel({
  idPrefix,
  categories,
  selectedCategories,
  onToggleCategory,
  price,
  onPriceChange,
  onClear,
  activeCount,
  hideHeader = false,
}: FiltersPanelProps) {
  return (
    <div>
      {!hideHeader && (
        <div className="mb-2 flex items-center justify-between">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-foreground">
            Filters
          </h2>
          <button
            type="button"
            onClick={onClear}
            disabled={activeCount === 0}
            className="text-xs font-medium text-muted transition-colors hover:text-foreground disabled:cursor-not-allowed disabled:opacity-40"
          >
            Clear all
          </button>
        </div>
      )}

      <FilterSection title="Categories">
        {categories.map((category) => {
          const checked = selectedCategories.includes(category.value);
          return (
            <label
              key={category.value}
              className="flex min-h-10 cursor-pointer items-center gap-3 py-1.5 text-sm"
            >
              <input
                type="checkbox"
                checked={checked}
                onChange={() => onToggleCategory(category.value)}
                className="h-4 w-4 rounded border-border bg-surface accent-primary"
              />
              <span
                className={`flex-1 transition-colors ${
                  checked ? 'text-foreground' : 'text-muted'
                }`}
              >
                {category.label}
              </span>
              <span className="text-xs text-muted">{category.count}</span>
            </label>
          );
        })}
      </FilterSection>

      <FilterSection title="Price">
        {PRICE_RANGES.map((range) => (
          <label
            key={range.value}
            className="flex min-h-10 cursor-pointer items-center gap-3 py-1.5 text-sm"
          >
            <input
              type="radio"
              name={`price-${idPrefix}`}
              checked={price === range.value}
              onChange={() => onPriceChange(range.value)}
              className="h-4 w-4 accent-primary"
            />
            <span
              className={`transition-colors ${
                price === range.value ? 'text-foreground' : 'text-muted'
              }`}
            >
              {range.label}
            </span>
          </label>
        ))}
      </FilterSection>
    </div>
  );
}
