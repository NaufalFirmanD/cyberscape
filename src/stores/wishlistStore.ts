// src/stores/wishlistStore.ts
'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Product } from '@/types';

interface WishlistState {
  items: Product[];
  toggle: (product: Product) => void;
  remove: (id: string) => void;
  clear: () => void;
}

export const useWishlistStore = create<WishlistState>()(
  persist(
    (set, get) => ({
      items: [],

      toggle: (product) => {
        const exists = get().items.some((item) => item.id === product.id);
        set({
          items: exists
            ? get().items.filter((item) => item.id !== product.id)
            : [...get().items, product],
        });
      },

      remove: (id) =>
        set({ items: get().items.filter((item) => item.id !== id) }),

      clear: () => set({ items: [] }),
    }),
    { name: 'wishlist-storage' }
  )
);
