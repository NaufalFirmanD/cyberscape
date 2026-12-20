// src/app/product/[id]/page.tsx

import Link from 'next/link';
import { notFound } from 'next/navigation';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '@/app/lib/firebase';
import { Product } from '@/types';
import Image from 'next/image';
import AddToCartButton from '@/components/AddToCartButton';
import WishlistButton from '@/components/WishlistButton';
import Container from '@/components/ui/Container';

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  let product: Product | null = null;

  try {
    const docRef = doc(db, 'products', id);
    const docSnap = await getDoc(docRef);

    if (docSnap.exists()) {
      const data = docSnap.data() as Omit<Product, 'id'>;
      product = { id: docSnap.id, ...data };
    }
  } catch (err) {
    console.error('Error fetching product: ', err);
    return (
      <section className="flex min-h-screen items-center justify-center bg-background px-4 sm:px-6">
        <p className="text-center text-base text-danger sm:text-lg">
          Failed to load product details. Please try again later.
        </p>
      </section>
    );
  }

  if (!product) {
    notFound();
  }

  return (
    <section className="min-h-screen bg-background pb-16 pt-28 md:pb-24 md:pt-32">
      <Container>
        <Link
          href="/shop"
          className="mb-6 inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-foreground md:mb-8"
        >
          &larr; Back to shop
        </Link>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-14">
          {/* Product image */}
          <div className="relative aspect-square overflow-hidden rounded-xl border border-border bg-surface sm:rounded-2xl">
            <Image
              src={product.image}
              alt={product.name}
              fill
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>

          {/* Product details */}
          <div className="flex flex-col">
            <span className="text-xs font-medium uppercase tracking-[0.3em] text-primary">
              {product.category}
            </span>
            <h1 className="mt-2 text-3xl font-semibold tracking-tight text-foreground sm:mt-3 sm:text-4xl md:text-5xl">
              {product.name}
            </h1>
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <p className="text-xl font-semibold text-foreground sm:text-2xl">
                Rp {product.price.toLocaleString('id-ID')}
              </p>
              <WishlistButton product={product} />
            </div>

            <p className="mt-5 text-sm leading-relaxed text-muted sm:mt-6 sm:text-base">{product.description}</p>

            <div className="mt-6 border-t border-border pt-6 sm:mt-8 sm:pt-8">
              <AddToCartButton product={product} />
            </div>

            <div className="mt-6 grid gap-2.5 text-xs text-muted sm:mt-8 sm:gap-3 sm:text-sm">
              <p>✦ Handcrafted with premium materials</p>
              <p>✦ Free shipping on all orders</p>
              <p>✦ Secure checkout</p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
