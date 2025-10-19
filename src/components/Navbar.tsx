'use client';

import Link from 'next/link';
import { Search, Heart, MapPin, User, ShoppingBag } from 'lucide-react';
import { useEffect, useState, useRef } from 'react';

// ❌ Hapus atau ganti ini jika Anda tidak menggunakan store
// const useCartStore = () => {
//   return {
//     items: [
//       { id: 1, name: 'Item 1', quantity: 2 },
//       { id: 2, name: 'Item 2', quantity: 1 },
//     ],
//   };
// };

// ✅ Import store Anda di sini (contoh jika menggunakan zustand)
// import useCartStore from '@/store/cart';

// ⚠️ Jika Anda belum membuat store, gunakan state sementara
const useCartStore = () => ({
  items: [
    { id: 1, name: 'Item 1', quantity: 2 },
    { id: 2, name: 'Item 2', quantity: 1 },
  ],
});

export default function Navbar() {
  // ✅ Ambil store secara keseluruhan
  const store = useCartStore();
  const [isMounted, setIsMounted] = useState(false);
  const [searchValue, setSearchValue] = useState('');

  // State untuk scroll behavior
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const navbarRef = useRef<HTMLHeadElement>(null);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  // Effect untuk handle scroll
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      // Navbar akan hilang jika scroll ke bawah lebih dari 100px
      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setIsVisible(false); // Sembunyikan navbar
      } 
      // Navbar akan muncul kembali saat scroll ke atas
      else if (currentScrollY < lastScrollY) {
        setIsVisible(true); // Tampilkan navbar
      }

      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [lastScrollY]);

  // ✅ Gunakan store.items
  const totalItems = store.items.reduce((total, item) => total + item.quantity, 0);

  return (
    <header 
      ref={navbarRef}
      className={`fixed top-0 left-0 right-0 bg-transparent z-50 transition-transform duration-300 ease-in-out ${isVisible ? 'translate-y-0' : '-translate-y-full'}`}
    >
      {/* Top section dengan logo, search, dan icons */}
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        {/* Logo */}
        <Link 
          href="/" 
          className="text-2xl font-bold text-white tracking-wide hover:text-pink-300 transition-colors duration-200"
        >
          CYBER-SCAPE
        </Link>

        {/* Search Bar */}
        <div className="flex-1 max-w-md mx-8">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-white/70" />
            <input
              type="text"
              placeholder="Search"
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
              className="w-full pl-10 pr-4 py-2 rounded-full bg-transparent text-white placeholder-white/60 focus:outline-none focus:ring-1 focus:ring-white/30 transition-all duration-200"
              autoComplete="off"
              autoCorrect="off"
              spellCheck="false"
            />
          </div>
        </div>

        {/* Right Icons */}
        <div className="flex items-center space-x-4">
          {[ 
            { href: "/wishlist", icon: Heart },
            { href: "/stores", icon: MapPin },
            { href: "/account", icon: User },
          ].map(({ href, icon: Icon }) => (
            <Link 
              key={href}
              href={href}
              className="p-2 hover:bg-white/10 rounded-full transition-colors duration-200"
            >
              <Icon className="h-6 w-6 text-white hover:text-blue-500" />
            </Link>
          ))}

          {/* Shopping Cart Badge */}
          <Link 
            href="/cart" 
            className="relative p-2 hover:bg-white/10 rounded-full transition-colors duration-200"
          >
            <ShoppingBag className="h-6 w-6 text-white hover:text-blue-400" />
            {isMounted && totalItems > 0 && (
              <span 
                className="absolute -top-1 -right-1 bg-pink-500 text-white text-xs font-medium rounded-full h-5 w-5 flex items-center justify-center"
              >
                {totalItems > 9 ? '9+' : totalItems}
              </span>
            )}
          </Link>
        </div>
      </div>

      {/* Navigation Menu */}
      <nav className="border-t border-white/10">
        <div className="container mx-auto px-6">
          <ul className="flex items-center justify-center space-x-8 py-3 overflow-x-auto">
            {[ 
              "/new-featured", "/shop", "/charms", "/bracelets", "/rings",
              "/necklaces", "/earrings", "/gifts", "/collections"
            ].map((href) => (
              <li key={href}>
                <Link 
                  href={href}
                  className="text-sm font-medium text-white/90 hover:text-blue-400 whitespace-nowrap py-2 border-b-2 border-transparent hover:border-pink-300 transition-all duration-200"
                >
                  {href.split("/")[1].replace("-", " ")}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </header>
  );
}