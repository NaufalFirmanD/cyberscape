// src/store/cartStore.ts

import { create, StateCreator } from 'zustand';
import { Product } from '@/types'; // Pastikan file ini ada dan mendefinisikan Product
import { persist } from 'zustand/middleware';

export interface CartItem extends Product {
  quantity: number;
}

interface CartState {
  items: CartItem[];
  addToCart: (product: Product) => void;
  // Ubah tipe productId dari string | number menjadi number
  removeFromCart: (productId: number) => void;
  decreaseQuantity: (productId: number) => void; // Ubah tipe productId dari string | number menjadi number
  clearCart: () => void;
}

const createCartSlice: StateCreator<CartState> = (set, get) => ({
  items: [],

  addToCart: (product: Product) =>
    set((state) => {
      const existingItemIndex = state.items.findIndex((item) => item.id === product.id);
      if (existingItemIndex > -1) {
        const newItems = [...state.items];
        newItems[existingItemIndex] = { ...newItems[existingItemIndex], quantity: newItems[existingItemIndex].quantity + 1 };
        return { items: newItems };
      } else {
        return { items: [...state.items, { ...product, quantity: 1 }] };
      }
    }),

  removeFromCart: (productId) => // Tipe dari parameter ini sekarang number
    set((state) => ({
      items: state.items.filter((item) => item.id !== productId), // item.id (number) === productId (number) -> OK
    })),

  decreaseQuantity: (productId) => // Tipe dari parameter ini sekarang number
    set((state) => {
      const existingItemIndex = state.items.findIndex((item) => item.id === productId); // item.id (number) === productId (number) -> OK
      if (existingItemIndex > -1) {
        const existingItem = state.items[existingItemIndex];
        if (existingItem.quantity > 1) {
          const newItems = [...state.items];
          newItems[existingItemIndex] = { ...existingItem, quantity: existingItem.quantity - 1 };
          return { items: newItems };
        } else {
          // Jika jumlahnya 1, hapus item
          return { items: state.items.filter((item) => item.id !== productId) }; // item.id (number) !== productId (number) -> OK
        }
      }
      // Jika item tidak ditemukan, kembalikan state sebelumnya
      return state;
    }),

  clearCart: () => set({ items: [] }),
});

export const useCartStore = create<CartState>()(
  persist(
    createCartSlice,
    {
      name: 'cart-storage',
    }
  )
);