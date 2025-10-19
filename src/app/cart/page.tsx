'use client';

import { useCartStore } from '@/stores/cartStore';
import Link from 'next/link';
import { Trash2 } from 'lucide-react';
import Image from 'next/image';
import { Product } from '@/types'; // Make sure you import the base Product type

// Definisikan tipe 'CartItem' di sini
interface CartItem extends Product {
  quantity: number;
}

export default function CartPage() {
  const { items, removeFromCart } = useCartStore();

  const totalPrice = items.reduce((total: number, item: CartItem) => total + item.price * item.quantity, 0);

  if (items.length === 0) {
    return (
      <div className="container mx-auto p-8 text-center pt-36">
        <h1 className="text-3xl font-bold mb-4">Keranjang Kosong</h1>
        <p className="text-gray-500 mb-8">Sepertinya Anda belum menambahkan apa pun ke keranjang.</p>
        <Link href="/" className="bg-pink-500 text-white font-bold py-2 px-6 rounded hover:bg-pink-600">
          Kembali Berbelanja
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-8 pt-36">
      <h1 className="text-3xl font-bold mb-8">Keranjang Belanja Anda</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-2 space-y-4">
          {items.map((item) => (
            <div key={item.id} className="flex items-center bg-white p-4 rounded-lg shadow-sm">
              <div className="relative w-24 h-24 mr-4">
                <Image 
                  src={item.image} 
                  alt={item.name} 
                  fill
                  style={{objectFit: 'cover'}}
                  className="rounded-md"
                />
              </div>
              <div className="flex-grow">
                <h2 className="font-bold text-lg">{item.name}</h2>
                <p className="text-sm text-gray-600">Rp {item.price.toLocaleString('id-ID')}</p>
                <p className="text-sm text-gray-500 mt-1">Jumlah: {item.quantity}</p>
              </div>
              <button onClick={() => removeFromCart(item.id)} className="text-red-500 hover:text-red-700 p-2">
                <Trash2 size={20} />
              </button>
            </div>
          ))}
        </div>
        <div className="md:col-span-1">
          <div className="bg-white p-6 rounded-lg shadow-sm sticky top-28">
            <h2 className="text-xl font-bold mb-4 border-b pb-4">Ringkasan Pesanan</h2>
            <div className="flex justify-between text-lg font-bold mb-6">
              <span>Total</span>
              <span>Rp {totalPrice.toLocaleString('id-ID')}</span>
            </div>
            <button className="w-full bg-green-500 text-white font-bold py-3 rounded-lg hover:bg-green-600 transition-colors">
              Lanjutkan ke Pembayaran
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}