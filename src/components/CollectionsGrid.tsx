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
    <section id="collections" className="scroll-mt-16 bg-background py-16 md:py-24">
      <Container>
        {/* Header */}
        <div className="mb-8 text-center md:mb-14">
          <span className="text-xs font-medium uppercase tracking-[0.3em] text-primary">
            Curated
          </span>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight text-foreground sm:mt-3 sm:text-4xl md:text-6xl">
            Explore Collections
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-muted sm:mt-4 sm:text-base">
            Setiap koleksi adalah perjalanan unik ke masa depan. Pilih kategori
            favorit Anda dan temukan karya yang sempurna.
          </p>
        </div>

        {/* Grid: 2-up on phones, 4-up on desktop */}
        <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4 lg:gap-6">
          {collections.map((collection) => (
            <Link
              key={collection.id}
              href={collection.link}
              className="group relative block aspect-[4/5] overflow-hidden rounded-xl border border-border bg-surface sm:aspect-[3/4] sm:rounded-2xl"
            >
              <Image
                src={collection.image}
                alt={collection.title}
                fill
                sizes="(max-width: 1024px) 50vw, 25vw"
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent opacity-90 transition-opacity duration-500 group-hover:opacity-70" />

              <div className="absolute inset-0 flex flex-col justify-end p-3 sm:p-6">
                <h3 className="text-base font-bold text-white sm:text-2xl">
                  {collection.title}
                </h3>
                <p className="mt-1 line-clamp-2 text-xs text-white/70 sm:text-sm">
                  {collection.description}
                </p>
                <span className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-primary transition-transform duration-300 group-hover:translate-x-1 sm:mt-4 sm:gap-2 sm:text-sm">
                  Explore
                  <svg
                    className="h-3.5 w-3.5 sm:h-4 sm:w-4"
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
        <div className="mt-10 text-center md:mt-14">
          <Link
            href="/shop"
            className={buttonStyles({ size: 'lg', className: 'w-full sm:w-auto' })}
          >
            View All Products
          </Link>
        </div>
      </Container>
    </section>
  );
}
