'use client';

import Image from 'next/image';
import Link from 'next/link';
import Container from '@/components/ui/Container';
import { buttonStyles } from '@/components/ui/buttonStyles';

interface Collection {
  id: number;
  title: string;
  description: string;
  image: string;
  link: string;
}

const collections: Collection[] = [
  {
    id: 1,
    title: 'Rings',
    description: 'Futuristic designs for your fingers',
    image: '/images/cincin-eyes.jpg',
    link: '/shop?category=Rings',
  },
  {
    id: 2,
    title: 'Bracelets',
    description: 'Wearable art for your wrists',
    image: '/images/gelang-butterfly.jpg',
    link: '/shop?category=Bracelets',
  },
  {
    id: 3,
    title: 'Necklaces',
    description: 'Statement pieces for bold souls',
    image: '/images/kalung-sun.jpg',
    link: '/shop?category=Necklaces',
  },
  {
    id: 4,
    title: 'Key Chains',
    description: 'Carry style wherever you go',
    image: '/images/keychain-1.jpg',
    link: '/shop?category=Keychains',
  },
];

export default function CollectionsGrid() {
  return (
    <section id="collections" className="bg-background py-24">
      <Container>
        {/* Header */}
        <div className="mb-14 text-center">
          <span className="text-xs font-medium uppercase tracking-[0.3em] text-primary">
            Curated
          </span>
          <h2 className="mt-3 text-4xl font-semibold tracking-tight text-foreground md:text-6xl">
            Explore Collections
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-muted">
            Setiap koleksi adalah perjalanan unik ke masa depan. Pilih kategori
            favorit Anda dan temukan karya yang sempurna.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {collections.map((collection) => (
            <Link
              key={collection.id}
              href={collection.link}
              className="group relative block aspect-[3/4] overflow-hidden rounded-2xl border border-border bg-surface"
            >
              <Image
                src={collection.image}
                alt={collection.title}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent opacity-90 transition-opacity duration-500 group-hover:opacity-70" />

              <div className="absolute inset-0 flex flex-col justify-end p-6">
                <h3 className="text-2xl font-bold text-white">
                  {collection.title}
                </h3>
                <p className="mt-1 text-sm text-white/70">
                  {collection.description}
                </p>
                <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary transition-transform duration-300 group-hover:translate-x-1">
                  Explore
                  <svg
                    className="h-4 w-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17 8l4 4m0 0l-4 4m4-4H3"
                    />
                  </svg>
                </span>
              </div>
            </Link>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-14 text-center">
          <Link href="/shop" className={buttonStyles({ size: 'lg' })}>
            View All Products
          </Link>
        </div>
      </Container>
    </section>
  );
}
