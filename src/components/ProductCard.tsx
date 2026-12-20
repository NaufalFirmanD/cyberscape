'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, Check, Plus, Trash2 } from 'lucide-react';
import { Product } from '@/types';
import { useCartStore } from '@/stores/cartStore';
import WishlistButton from '@/components/WishlistButton';
import { buttonStyles } from '@/components/ui/buttonStyles';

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
    <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-surface transition-all duration-300 hover:border-primary/50 hover:shadow-[0_0_50px_-12px_rgba(124,92,255,0.45)]">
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
            className="absolute right-3 top-3 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-border bg-background/70 text-muted backdrop-blur transition-colors hover:border-danger hover:text-danger"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        ) : (
          <WishlistButton
            product={product}
            className="absolute right-3 top-3 z-20"
          />
        )}

        {/* Quick add: always visible on mobile, reveal on hover on desktop */}
        <div className="absolute inset-x-3 bottom-3 z-10 transition-all duration-300 md:translate-y-2 md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100">
          <button
            type="button"
            onClick={handleQuickAdd}
            aria-label={`Add ${product.name} to cart`}
            className={buttonStyles({
              size: 'sm',
              variant: justAdded ? 'success' : 'primary',
              className: 'w-full backdrop-blur',
            })}
          >
            {justAdded ? (
              <>
                <Check className="h-4 w-4" />
                Added
              </>
            ) : (
              <>
                <Plus className="h-4 w-4" />
                Add to Cart
              </>
            )}
          </button>
        </div>
      </div>

      {/* Info */}
      <div className="flex flex-1 flex-col p-4">
        <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-muted">
          {product.category}
        </p>
        <h3 className="mt-1.5 truncate font-semibold text-foreground">
          {product.name}
        </h3>

        <div className="mt-auto flex items-center justify-between gap-3 pt-4">
          <span className="font-semibold text-primary">
            Rp {product.price.toLocaleString('id-ID')}
          </span>
          <span className="flex items-center gap-1 text-xs font-medium text-muted transition-colors group-hover:text-foreground">
            View
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </span>
        </div>
      </div>
    </article>
  );
}
