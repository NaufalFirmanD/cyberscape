// src/types.ts

export interface Product {
  id: number; // Sesuaikan jika Anda menyimpan ID sebagai string
  name: string;
  description: string;
  category: string;
  image: string;
  price: number;
}

export interface CartItem extends Product {
  quantity: number;
}