// src/components/ProductList.tsx

'use client';

import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { collection, getDocs, query } from 'firebase/firestore';
import { SlidersHorizontal, X } from 'lucide-react';
import { db } from '@/app/lib/firebase';
import { Product } from '@/types';
import { buttonStyles } from '@/components/ui/buttonStyles';
import ProductCard from '@/components/ProductCard';
import FiltersPanel from '@/components/ProductFilters';
import {
  CATEGORY_OPTIONS,
  matchesPrice,
  PriceValue,
  SORT_OPTIONS,
  SortValue,
} from '@/lib/catalog';

interface ProductListProps {
  initialCategories?: string[];
  initialPrice?: PriceValue;
  initialSort?: SortValue;
  initialQuery?: string;
}

function ProductGridSkeleton() {
  return (
    <div className="grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-4">
      {Array.from({ length: 8 }).map((_, i) => (
        <div
          key={i}
          className="animate-pulse overflow-hidden rounded-xl border border-border bg-surface sm:rounded-2xl"
        >
          <div className="aspect-[4/5] bg-surface-elevated" />
          <div className="space-y-3 p-3 sm:p-4">
            <div className="h-3 w-1/3 rounded bg-surface-elevated" />
            <div className="h-4 w-3/4 rounded bg-surface-elevated" />
            <div className="h-4 w-1/2 rounded bg-surface-elevated" />
          </div>
        </div>
      ))}
    </div>
  );
}

function arraysEqual(a: string[], b: string[]) {
  return a.length === b.length && a.every((value, index) => value === b[index]);
}

export default function ProductList({
  initialCategories = [],
  initialPrice = 'all',
  initialSort = 'featured',
  initialQuery = '',
}: ProductListProps) {
  const router = useRouter();
  const [products, setProducts] = useState<Product[]>([]);
  const [selectedCategories, setSelectedCategories] =
    useState<string[]>(initialCategories);
  const [price, setPrice] = useState<PriceValue>(initialPrice);
  const [sort, setSort] = useState<SortValue>(initialSort);
  const [isFiltersOpen, setIsFiltersOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);
  const isFirstRender = useRef(true);

  // Fetch products
  useEffect(() => {
    let cancelled = false;

    const fetchProducts = async () => {
      try {
        setLoading(true);
        setError(null);
        const q = query(collection(db, 'products'));
        const querySnapshot = await getDocs(q);
        if (cancelled) return;

        const productsData = querySnapshot.docs.map(
          (doc) => ({ id: doc.id, ...doc.data() } as Product)
        );
        setProducts(productsData);
      } catch (err) {
        console.error('Error fetching products: ', err);
        if (!cancelled) {
          setError('Failed to load products. Please try again later.');
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    fetchProducts();
    return () => {
      cancelled = true;
    };
  }, [reloadKey]);

  // Keep filters in sync when the URL changes (navbar links, back button).
  useEffect(() => {
    setSelectedCategories((prev) =>
      arraysEqual(prev, initialCategories) ? prev : initialCategories
    );
  }, [initialCategories]);

  useEffect(() => {
    setPrice(initialPrice);
  }, [initialPrice]);

  useEffect(() => {
    setSort(initialSort);
  }, [initialSort]);

  // Reflect filter changes in the URL so they are shareable.
  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    const params = new URLSearchParams();
    if (selectedCategories.length > 0) {
      params.set('category', selectedCategories.join(','));
    }
    if (price !== 'all') params.set('price', price);
    if (sort !== 'featured') params.set('sort', sort);
    if (initialQuery) params.set('q', initialQuery);

    router.replace(params.toString() ? `/shop?${params.toString()}` : '/shop', {
      scroll: false,
    });
  }, [selectedCategories, price, sort, initialQuery, router]);

  // Lock background scroll while the mobile drawer is open.
  useEffect(() => {
    if (!isFiltersOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previous;
    };
  }, [isFiltersOpen]);

  const normalizedQuery = initialQuery.trim().toLowerCase();

  const categoryOptions = CATEGORY_OPTIONS.map((category) => ({
    ...category,
    count: products.filter((product) => product.category === category.value)
      .length,
  }));

  const activeCount =
    selectedCategories.length + (price !== 'all' ? 1 : 0);

  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      selectedCategories.length === 0 ||
      selectedCategories.includes(product.category);
    const matchesQuery =
      normalizedQuery === '' ||
      `${product.name} ${product.description} ${product.category}`
        .toLowerCase()
        .includes(normalizedQuery);
    return (
      matchesCategory && matchesQuery && matchesPrice(product.price, price)
    );
  });

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sort) {
      case 'price-asc':
        return a.price - b.price;
      case 'price-desc':
        return b.price - a.price;
      case 'name-asc':
        return a.name.localeCompare(b.name);
      default:
        return 0;
    }
  });

  const toggleCategory = (value: string) => {
    setSelectedCategories((prev) =>
      prev.includes(value)
        ? prev.filter((category) => category !== value)
        : [...prev, value]
    );
  };

  const clearFilters = () => {
    setSelectedCategories([]);
    setPrice('all');
    setSort('featured');
  };

  if (error) {
    return (
      <div className="flex flex-col items-center gap-4 py-20 text-center">
        <p className="text-lg text-danger">{error}</p>
        <button
          type="button"
          onClick={() => setReloadKey((key) => key + 1)}
          className={buttonStyles({ variant: 'secondary' })}
        >
          Try again
        </button>
      </div>
    );
  }

  if (loading) {
    return <ProductGridSkeleton />;
  }

  return (
    <>
      <div className="lg:grid lg:grid-cols-4 lg:gap-10">
        {/* Desktop sidebar */}
        <aside className="hidden lg:block">
          <div className="sticky top-24 rounded-2xl border border-border bg-surface p-5">
            <FiltersPanel
              idPrefix="desktop"
              categories={categoryOptions}
              selectedCategories={selectedCategories}
              onToggleCategory={toggleCategory}
              price={price}
              onPriceChange={setPrice}
              onClear={clearFilters}
              activeCount={activeCount}
            />
          </div>
        </aside>

        {/* Results */}
        <div className="lg:col-span-3">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-2 sm:mb-6 sm:gap-3">
            <div className="flex items-center gap-2 sm:gap-3">
              <button
                type="button"
                onClick={() => setIsFiltersOpen(true)}
                className={buttonStyles({
                  variant: 'secondary',
                  size: 'sm',
                  className: 'lg:hidden',
                })}
              >
                <SlidersHorizontal className="h-4 w-4" />
                Filters
                {activeCount > 0 && (
                  <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1 text-xs font-semibold text-primary-foreground">
                    {activeCount}
                  </span>
                )}
              </button>
              <p className="text-sm text-muted">
                {sortedProducts.length} products
              </p>
            </div>

            <label className="flex items-center gap-2 text-sm text-muted">
              <span className="hidden sm:inline">Sort</span>
              <select
                value={sort}
                onChange={(event) =>
                  setSort(event.target.value as SortValue)
                }
                className="rounded-full border border-border bg-surface px-3 py-2 text-xs text-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30 sm:text-sm"
              >
                {SORT_OPTIONS.map((option) => (
                  <option
                    key={option.value}
                    value={option.value}
                    className="bg-surface"
                  >
                    {option.label}
                  </option>
                ))}
              </select>
            </label>
          </div>

          {sortedProducts.length === 0 ? (
            <div className="py-20 text-center">
              <p className="text-lg text-muted">
                {normalizedQuery
                  ? `No products found for “${initialQuery}”.`
                  : 'No products match these filters.'}
              </p>
              <button
                type="button"
                onClick={clearFilters}
                className={buttonStyles({
                  variant: 'secondary',
                  className: 'mt-4',
                })}
              >
                Clear filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-3">
              {sortedProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Mobile filter drawer */}
      {isFiltersOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="absolute inset-0 bg-background/70 backdrop-blur-sm"
            onClick={() => setIsFiltersOpen(false)}
            aria-hidden="true"
          />
          <aside className="absolute inset-y-0 left-0 flex w-80 max-w-[85vw] flex-col border-r border-border bg-surface pt-[env(safe-area-inset-top)]">
            <div className="flex items-center justify-between border-b border-border p-4 sm:p-5">
              <h2 className="font-semibold text-foreground">Filters</h2>
              <div className="flex items-center gap-2 sm:gap-4">
                <button
                  type="button"
                  onClick={clearFilters}
                  disabled={activeCount === 0}
                  className="min-h-10 px-2 text-xs font-medium text-muted transition-colors hover:text-foreground disabled:opacity-40"
                >
                  Clear all
                </button>
                <button
                  type="button"
                  onClick={() => setIsFiltersOpen(false)}
                  aria-label="Close filters"
                  className="rounded-full p-2 text-muted transition-colors hover:bg-surface-elevated hover:text-foreground"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto overscroll-contain p-4 sm:p-5">
              <FiltersPanel
                idPrefix="mobile"
                hideHeader
                categories={categoryOptions}
                selectedCategories={selectedCategories}
                onToggleCategory={toggleCategory}
                price={price}
                onPriceChange={setPrice}
                onClear={clearFilters}
                activeCount={activeCount}
              />
            </div>

            <div className="border-t border-border p-4 pb-[calc(1rem+env(safe-area-inset-bottom))] sm:p-5 sm:pb-[calc(1.25rem+env(safe-area-inset-bottom))]">
              <button
                type="button"
                onClick={() => setIsFiltersOpen(false)}
                className={buttonStyles({ className: 'w-full' })}
              >
                Show {sortedProducts.length} products
              </button>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
