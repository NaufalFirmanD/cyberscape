'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useTheme } from 'next-themes';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import LiquidChrome from '@/components/LiquidChrome';
import CollectionsGrid from '@/components/CollectionsGrid';
import { buttonStyles } from '@/components/ui/buttonStyles';

gsap.registerPlugin(ScrollTrigger);

const showcaseItems = [
  { label: 'Rings', image: '/images/cincin-eyes.jpg', category: 'Rings' },
  { label: 'Bracelets', image: '/images/gelang-butterfly.jpg', category: 'Bracelets' },
  { label: 'Necklaces', image: '/images/kalung-sun.jpg', category: 'Necklaces' },
  { label: 'Key Chains', image: '/images/keychain-1.jpg', category: 'Keychains' },
];

const HERO_BASE_COLOR_DARK: [number, number, number] = [0.03, 0.02, 0.14];
const HERO_BASE_COLOR_LIGHT: [number, number, number] = [0.62, 0.56, 0.88];

export default function HomePage() {
  const { resolvedTheme } = useTheme();
  const heroBaseColor =
    resolvedTheme === 'light' ? HERO_BASE_COLOR_LIGHT : HERO_BASE_COLOR_DARK;

  const showcaseRef = useRef<HTMLElement>(null);
  const panelRefs = useRef<(HTMLDivElement | null)[]>([]);
  const textRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 768px)', () => {
      if (!showcaseRef.current) return;

      const panels = panelRefs.current.filter(Boolean) as HTMLDivElement[];
      const texts = textRefs.current.filter(Boolean) as HTMLDivElement[];
      if (!panels.length) return;

      gsap.set(panels, { zIndex: (i, _target, targets) => targets.length - i });

      panels.forEach((panel, i) => {
        // Keep the last panel visible so the right side never goes empty.
        if (i === panels.length - 1) return;

        gsap
          .timeline({
            scrollTrigger: {
              trigger: showcaseRef.current,
              start: () => `top+=${i * window.innerHeight} top`,
              end: () => `+=${window.innerHeight}`,
              scrub: true,
              invalidateOnRefresh: true,
            },
          })
          .to(panel, { width: '0%', ease: 'none' });
      });

      texts.forEach((text, i) => {
        gsap
          .timeline({
            scrollTrigger: {
              trigger: showcaseRef.current,
              start: () => `top+=${i * window.innerHeight} top`,
              end: () => `+=${window.innerHeight}`,
              scrub: true,
              invalidateOnRefresh: true,
            },
          })
          .fromTo(
            text,
            { opacity: 0.2, x: -40 },
            { opacity: 1, x: 0, ease: 'none' }
          );
      });

      ScrollTrigger.create({
        trigger: showcaseRef.current,
        start: 'top top',
        end: () => `+=${panels.length * window.innerHeight}`,
        pin: true,
        invalidateOnRefresh: true,
      });
    });

    return () => mm.revert();
  }, []);

  return (
    <div className="bg-background">
      {/* Hero */}
      <section className="relative flex min-h-[100svh] items-center justify-center overflow-hidden bg-background">
        <LiquidChrome
          baseColor={heroBaseColor}
          speed={0.6}
          amplitude={0.7}
          interactive
          className="absolute inset-0"
          aria-hidden="true"
        />

        {/* Contrast scrim so the headline always reads */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-background/70 via-background/45 to-background dark:from-background/60 dark:via-background/30" />

        <div className="relative z-10 flex w-full flex-col items-center px-4 text-center sm:px-6">
          <span className="text-[10px] font-medium uppercase tracking-[0.25em] text-primary sm:text-xs sm:tracking-[0.4em]">
            Digital Art × Craftsmanship
          </span>
          <h1 className="mt-4 bg-gradient-to-b from-foreground to-foreground/50 bg-clip-text text-[12.5vw] font-bold leading-[0.95] tracking-tight text-transparent sm:mt-5 sm:text-7xl md:text-8xl lg:text-9xl">
            CYBERSCAPE
          </h1>
          <p className="mt-4 max-w-md text-sm text-muted sm:mt-5 sm:max-w-xl sm:text-base md:text-lg">
            Where digital art meets handcrafted accessories. Explore pieces
            designed for the future.
          </p>
          <div className="mt-8 flex w-full max-w-xs flex-col gap-3 sm:mt-9 sm:max-w-none sm:flex-row sm:flex-wrap sm:justify-center">
            <Link
              href="/shop"
              className={buttonStyles({ size: 'lg', className: 'w-full sm:w-auto' })}
            >
              Shop Collection
            </Link>
            <Link
              href="#collections"
              className={buttonStyles({
                variant: 'outline',
                size: 'lg',
                className: 'w-full sm:w-auto',
              })}
            >
              Explore
            </Link>
          </div>
        </div>

        <div className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2 whitespace-nowrap text-[10px] uppercase tracking-[0.25em] text-muted sm:bottom-8 sm:text-xs sm:tracking-[0.3em]">
          Scroll to explore ↓
        </div>
      </section>

      {/* Desktop showcase (pinned) */}
      <section
        ref={showcaseRef}
        className="relative hidden h-screen items-center justify-center overflow-hidden border-y border-border bg-background md:flex"
      >
        <div className="grid h-full w-full grid-cols-2">
          <div className="flex flex-col justify-center gap-6 px-12 lg:px-20">
            {showcaseItems.map((item, i) => (
              <div
                key={item.label}
                ref={(el) => {
                  textRefs.current[i] = el;
                }}
                className="text-5xl font-black uppercase tracking-tight text-foreground lg:text-7xl"
              >
                {item.label}
              </div>
            ))}
          </div>

          <div className="relative h-full overflow-hidden">
            {showcaseItems.map((item, i) => (
              <div
                key={item.label}
                ref={(el) => {
                  panelRefs.current[i] = el;
                }}
                className="absolute inset-0 overflow-hidden"
                style={{ zIndex: showcaseItems.length - i, width: '100%' }}
              >
                <Image
                  src={item.image}
                  alt={item.label}
                  fill
                  priority={i === 0}
                  sizes="50vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-background/50 via-transparent to-transparent" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mobile showcase */}
      <section className="border-y border-border bg-background px-4 py-12 sm:px-6 sm:py-16 md:hidden">
        <div className="grid grid-cols-2 gap-3 sm:gap-4">
          {showcaseItems.map((item) => (
            <Link
              key={item.label}
              href={`/shop?category=${encodeURIComponent(item.category)}`}
              className="group relative aspect-[4/5] overflow-hidden rounded-xl border border-border sm:aspect-[3/4] sm:rounded-2xl"
            >
              <Image
                src={item.image}
                alt={item.label}
                fill
                sizes="50vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <span className="absolute bottom-3 left-3 text-base font-bold text-white sm:bottom-4 sm:left-4 sm:text-lg">
                {item.label}
              </span>
            </Link>
          ))}
        </div>
      </section>

      <CollectionsGrid />
    </div>
  );
}
