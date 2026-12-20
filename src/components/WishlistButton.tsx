'use client';

import { useEffect, useState } from 'react';
import { Heart } from 'lucide-react';
import { useWishlistStore } from '@/stores/wishlistStore';
import { Product } from '@/types';

interface WishlistButtonProps {
  product: Product;
  className?: string;
}

export default function WishlistButton({
  product,
  className = '',
}: WishlistButtonProps) {
  const [mounted, setMounted] = useState(false);
  const items = useWishlistStore((state) => state.items);
  const toggle = useWishlistStore((state) => state.toggle);

  useEffect(() => setMounted(true), []);

  const active = mounted && items.some((item) => item.id === product.id);

  return (
    <button
      type="button"
      onClick={() => toggle(product)}
      aria-label={active ? 'Remove from wishlist' : 'Add to wishlist'}
      aria-pressed={active}
      className={`flex h-9 w-9 items-center justify-center rounded-full border backdrop-blur transition-colors ${
        active
          ? 'border-primary/60 bg-primary/10 text-primary'
          : 'border-border bg-background/70 text-muted hover:border-primary hover:text-primary'
      } ${className}`}
    >
      <Heart className={`h-4 w-4 ${active ? 'fill-current' : ''}`} />
    </button>
  );
}
