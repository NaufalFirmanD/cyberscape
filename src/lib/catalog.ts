// src/lib/catalog.ts

export interface CategoryOption {
  value: string;
  label: string;
}

export const CATEGORY_OPTIONS: CategoryOption[] = [
  { value: 'Rings', label: 'Rings' },
  { value: 'Bracelets', label: 'Bracelets' },
  { value: 'Necklaces', label: 'Necklaces' },
  { value: 'Keychains', label: 'Key Chains' },
];

export const CATEGORY_LABELS: Record<string, string> = Object.fromEntries(
  CATEGORY_OPTIONS.map((option) => [option.value, option.label])
);

export const PRICE_RANGES = [
  { value: 'all', label: 'All prices', min: 0, max: Number.POSITIVE_INFINITY },
  { value: 'under-50000', label: 'Under Rp 50.000', min: 0, max: 49999 },
  { value: '50000-100000', label: 'Rp 50.000 – 100.000', min: 50000, max: 100000 },
  { value: '100000-200000', label: 'Rp 100.000 – 200.000', min: 100000, max: 200000 },
  { value: '200000-plus', label: 'Rp 200.000 +', min: 200000, max: Number.POSITIVE_INFINITY },
] as const;

export type PriceValue = (typeof PRICE_RANGES)[number]['value'];

export const SORT_OPTIONS = [
  { value: 'featured', label: 'Featured' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'name-asc', label: 'Name: A–Z' },
] as const;

export type SortValue = (typeof SORT_OPTIONS)[number]['value'];

export function isPriceValue(value: string): value is PriceValue {
  return PRICE_RANGES.some((range) => range.value === value);
}

export function isSortValue(value: string): value is SortValue {
  return SORT_OPTIONS.some((option) => option.value === value);
}

export function matchesPrice(price: number, value: PriceValue): boolean {
  const range = PRICE_RANGES.find((item) => item.value === value);
  if (!range) return true;
  return price >= range.min && price <= range.max;
}
