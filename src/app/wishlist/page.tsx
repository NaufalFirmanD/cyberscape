'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Heart } from 'lucide-react';
import { useWishlistStore } from '@/stores/wishlistStore';
import Container from '@/components/ui/Container';
import PageHeader from '@/components/ui/PageHeader';
import ProductCard from '@/components/ProductCard';
import { buttonStyles } from '@/components/ui/buttonStyles';

export default function WishlistPage() {
  const [mounted, setMounted] = useState(false);
  const items = useWishlistStore((state) => state.items);
  const remove = useWishlistStore((state) => state.remove);

  useEffect(() => setMounted(true), []);

  return (
    <section className="min-h-screen bg-background pb-16 pt-28 md:pb-24 md:pt-32">
      <Container>
        <PageHeader
          eyebrow="Wishlist"
          title="Favorit Anda"
          description="Simpan produk yang Anda sukai dan kembali lagi nanti."
          className="mb-8 md:mb-10"
        />

        {!mounted ? (
          <div className="grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <div
                key={i}
                className="aspect-[4/5] animate-pulse rounded-xl border border-border bg-surface sm:rounded-2xl"
              />
            ))}
          </div>
        ) : items.length === 0 ? (
          <div className="flex flex-col items-center py-16 text-center sm:py-20">
            <div className="flex h-16 w-16 items-center justify-center rounded-full border border-border bg-surface">
              <Heart className="h-7 w-7 text-muted" />
            </div>
            <p className="mt-6 text-lg text-muted">
              Belum ada produk di wishlist Anda.
            </p>
            <Link
              href="/shop"
              className={buttonStyles({ size: 'lg', className: 'mt-6' })}
            >
              Explore Shop
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-4">
            {items.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onRemove={() => remove(product.id)}
              />
            ))}
          </div>
        )}
      </Container>
    </section>
  );
}
