// src/types.ts

export interface Product {
  id: string; // Firestore document IDs are strings
  name: string;
  description: string;
  category: string;
  image: string;
  price: number;
}

export interface CartItem extends Product {
  quantity: number;
}
