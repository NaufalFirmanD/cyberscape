'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, Check, Plus, Trash2 } from 'lucide-react';
import { Product } from '@/types';
import { useCartStore } from '@/stores/cartStore';
import WishlistButton from '@/components/WishlistButton';

interface ProductCardProps {
  product: Product;
  /** When provided, shows a remove button instead of the wishlist toggle. */
  onRemove?: () => void;
}

export default function ProductCard({ product, onRemove }: ProductCardProps) {
  const addToCart = useCartStore((state) => state.addToCart);
  const [justAdded, setJustAdded] = useState(false);

  useEffect(() => {
    if (!justAdded) return;
    const timer = setTimeout(() => setJustAdded(false), 1600);
    return () => clearTimeout(timer);
  }, [justAdded]);

  const handleQuickAdd = () => {
    addToCart(product);
    setJustAdded(true);
  };

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-xl border border-border bg-surface transition-all duration-300 hover:border-primary/50 hover:shadow-[0_0_50px_-12px_rgba(124,92,255,0.45)] sm:rounded-2xl">
      {/* Image + quick actions */}
      <div className="relative aspect-[4/5] overflow-hidden bg-surface-elevated">
        <Link
          href={`/product/${product.id}`}
          className="absolute inset-0 block"
          aria-label={product.name}
        >
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-surface/90 via-transparent to-transparent" />
        </Link>

        {onRemove ? (
          <button
            type="button"
            onClick={onRemove}
            aria-label={`Remove ${product.name} from wishlist`}
            className="absolute right-2 top-2 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-border bg-background/70 text-muted backdrop-blur transition-colors hover:border-danger hover:text-danger sm:right-3 sm:top-3"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        ) : (
          <WishlistButton
            product={product}
            className="absolute right-2 top-2 z-20 sm:right-3 sm:top-3"
          />
        )}

        {/* Quick add: always visible on mobile, reveal on hover on desktop */}
        <div className="absolute inset-x-2 bottom-2 z-10 transition-all duration-300 sm:inset-x-3 sm:bottom-3 md:translate-y-2 md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100">
          <button
            type="button"
            onClick={handleQuickAdd}
            aria-label={`Add ${product.name} to cart`}
            className={`inline-flex h-9 w-full items-center justify-center gap-1.5 whitespace-nowrap rounded-full px-2 text-xs font-semibold backdrop-blur transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:gap-2 sm:px-4 sm:text-sm ${
              justAdded
                ? 'bg-success text-white hover:bg-success/90'
                : 'bg-primary text-primary-foreground hover:bg-primary-hover'
            }`}
          >
            {justAdded ? (
              <>
                <Check className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                Added
              </>
            ) : (
              <>
                <Plus className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                Add to Cart
              </>
            )}
          </button>
        </div>
      </div>

      {/* Info */}
      <div className="flex flex-1 flex-col p-3 sm:p-4">
        <p className="text-[10px] font-medium uppercase tracking-[0.15em] text-muted sm:text-[11px] sm:tracking-[0.2em]">
          {product.category}
        </p>
        <h3 className="mt-1 truncate text-sm font-semibold text-foreground sm:mt-1.5 sm:text-base">
          {product.name}
        </h3>

        <div className="mt-auto flex flex-wrap items-center justify-between gap-x-2 gap-y-1 pt-3 sm:pt-4">
          <span className="text-sm font-semibold text-primary sm:text-base">
            Rp {product.price.toLocaleString('id-ID')}
          </span>
          <span className="hidden items-center gap-1 text-xs font-medium text-muted transition-colors group-hover:text-foreground sm:flex">
            View
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </span>
        </div>
      </div>
    </article>
  );
}
