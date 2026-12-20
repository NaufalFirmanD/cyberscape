'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Heart, Search, ShoppingBag } from 'lucide-react';
import { FormEvent, useEffect, useState } from 'react';
import { useCartStore } from '@/stores/cartStore';
import { useWishlistStore } from '@/stores/wishlistStore';
import ThemeToggle from '@/components/ThemeToggle';

export default function Navbar() {
  const router = useRouter();
  const { items } = useCartStore();
  const wishlistItems = useWishlistStore((state) => state.items);

  const [isMounted, setIsMounted] = useState(false);
  const [searchValue, setSearchValue] = useState('');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  // Hide on scroll down, reveal on scroll up. Threshold avoids jitter.
  useEffect(() => {
    let lastY = window.scrollY;

    const handleScroll = () => {
      const currentY = window.scrollY;

      if (currentY < 16) {
        setIsVisible(true);
      } else if (Math.abs(currentY - lastY) > 8) {
        setIsVisible(currentY < lastY);
      }

      lastY = currentY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const totalItems = items.reduce((total, item) => total + item.quantity, 0);
  const wishlistCount = wishlistItems.length;

  const navLinks = [
    { href: '/shop', label: 'Shop' },
    { href: '/shop?category=Rings', label: 'Rings' },
    { href: '/shop?category=Bracelets', label: 'Bracelets' },
    { href: '/shop?category=Necklaces', label: 'Necklaces' },
    { href: '/shop?category=Keychains', label: 'Key Chains' },
  ];

  const handleSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const query = searchValue.trim();
    router.push(query ? `/shop?q=${encodeURIComponent(query)}` : '/shop');
    setIsSearchOpen(false);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b border-border/80 bg-background/80 backdrop-blur-xl transition-transform duration-300 ease-in-out ${
        isVisible ? 'translate-y-0' : '-translate-y-full'
      }`}
    >
      <div className="mx-auto flex h-16 w-full max-w-7xl items-center gap-4 px-4 sm:px-6">
        <Link
          href="/"
          className="shrink-0 text-lg font-bold tracking-[0.2em] text-foreground transition-colors hover:text-primary"
        >
          CYBER<span className="text-primary">SCAPE</span>
        </Link>

        <nav className="hidden flex-1 items-center justify-center gap-1 lg:flex">
          {navLinks.map(({ href, label }) => (
            <Link
              key={label}
              href={href}
              className="rounded-full px-3 py-2 text-sm font-medium text-muted transition-colors hover:bg-surface hover:text-foreground"
            >
              {label}
            </Link>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-1 sm:gap-2">
          <form onSubmit={handleSearch} className="relative hidden sm:block">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
            <input
              type="search"
              aria-label="Search products"
              placeholder="Search"
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
              className="w-40 rounded-full border border-border bg-surface py-2 pl-9 pr-4 text-sm text-foreground placeholder:text-muted transition-all focus:w-56 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30 md:w-48"
              autoComplete="off"
              autoCorrect="off"
              spellCheck="false"
            />
          </form>

          <button
            type="button"
            aria-label="Search"
            onClick={() => setIsSearchOpen((open) => !open)}
            className="rounded-full p-2 text-muted transition-colors hover:bg-surface hover:text-foreground sm:hidden"
          >
            <Search className="h-5 w-5" />
          </button>

          <ThemeToggle />

          <Link
            href="/wishlist"
            aria-label="Wishlist"
            className="relative rounded-full p-2 text-muted transition-colors hover:bg-surface hover:text-foreground"
          >
            <Heart className="h-5 w-5" />
            {isMounted && wishlistCount > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1 text-xs font-semibold text-primary-foreground">
                {wishlistCount > 9 ? '9+' : wishlistCount}
              </span>
            )}
          </Link>

          <Link
            href="/cart"
            aria-label="Cart"
            className="relative rounded-full p-2 text-muted transition-colors hover:bg-surface hover:text-foreground"
          >
            <ShoppingBag className="h-5 w-5" />
            {isMounted && totalItems > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1 text-xs font-semibold text-primary-foreground">
                {totalItems > 9 ? '9+' : totalItems}
              </span>
            )}
          </Link>
        </div>
      </div>

      {/* Mobile search row */}
      {isSearchOpen && (
        <form
          onSubmit={handleSearch}
          className="border-t border-border px-6 py-3 sm:hidden"
        >
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
            <input
              type="search"
              aria-label="Search products"
              placeholder="Search products"
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
              autoFocus
              className="w-full rounded-full border border-border bg-surface py-2 pl-9 pr-4 text-sm text-foreground placeholder:text-muted focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30"
              autoComplete="off"
              spellCheck="false"
            />
          </div>
        </form>
      )}
    </header>
  );
}
