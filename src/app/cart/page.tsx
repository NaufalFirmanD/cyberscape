'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Plus, Minus, Trash2, ShoppingBag } from 'lucide-react';
import { useCartStore, type CartItem } from '@/stores/cartStore';
import Container from '@/components/ui/Container';
import PageHeader from '@/components/ui/PageHeader';
import { buttonStyles } from '@/components/ui/buttonStyles';

export default function CartPage() {
  const { items, removeFromCart, decreaseQuantity, addToCart } = useCartStore();

  const totalPrice = items.reduce(
    (total: number, item: CartItem) => total + item.price * item.quantity,
    0
  );
  const tax = totalPrice * 0.1;

  if (items.length === 0) {
    return (
      <section className="flex min-h-screen items-center justify-center bg-background px-4 pb-16 pt-28 sm:px-6">
        <div className="text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-border bg-surface">
            <ShoppingBag className="h-7 w-7 text-muted" />
          </div>
          <h1 className="mt-6 text-2xl font-semibold text-foreground sm:text-3xl">
            Keranjang Kosong
          </h1>
          <p className="mt-2 text-sm text-muted sm:text-base">
            Sepertinya Anda belum menambahkan apa pun ke keranjang.
          </p>
          <Link
            href="/shop"
            className={buttonStyles({ size: 'lg', className: 'mt-8' })}
          >
            Mulai Belanja
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="min-h-screen bg-background pb-16 pt-28 md:pb-24 md:pt-32">
      <Container>
        <PageHeader
          eyebrow="Cart"
          title="Keranjang Belanja"
          description="Tinjau pesanan Anda sebelum melanjutkan ke pembayaran."
          className="mb-8 md:mb-10"
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          {/* Cart items */}
          <div className="space-y-4 lg:col-span-2">
            {items.map((item) => {
              const subtotal = item.price * item.quantity;
              return (
                <article
                  key={item.id}
                  className="flex flex-col gap-4 rounded-xl border border-border bg-surface p-4 sm:flex-row sm:items-center sm:rounded-2xl sm:p-5"
                >
                  <div className="relative aspect-[4/3] w-full shrink-0 overflow-hidden rounded-xl bg-surface-elevated sm:aspect-auto sm:h-28 sm:w-28">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      sizes="(max-width: 640px) 90vw, 112px"
                      className="object-cover"
                    />
                  </div>

                  <div className="flex flex-1 flex-col gap-3">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h2 className="font-semibold text-foreground">{item.name}</h2>
                        <p className="mt-1 text-xs uppercase tracking-wider text-muted">
                          {item.category}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeFromCart(item.id)}
                        className="rounded-full p-2 text-muted transition-colors hover:bg-danger/10 hover:text-danger"
                        aria-label={`Hapus ${item.name} dari keranjang`}
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3 sm:gap-4">
                      <div className="inline-flex items-center rounded-full border border-border">
                        <button
                          type="button"
                          onClick={() => decreaseQuantity(item.id)}
                          className="rounded-l-full p-2.5 text-muted transition-colors hover:bg-surface-elevated hover:text-foreground"
                          aria-label={`Kurangi jumlah ${item.name}`}
                        >
                          <Minus size={16} />
                        </button>
                        <span className="min-w-10 text-center text-sm font-medium text-foreground">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => addToCart(item)}
                          className="rounded-r-full p-2.5 text-muted transition-colors hover:bg-surface-elevated hover:text-foreground"
                          aria-label={`Tambah jumlah ${item.name}`}
                        >
                          <Plus size={16} />
                        </button>
                      </div>

                      <div className="text-right">
                        <p className="text-xs text-muted">
                          Rp {item.price.toLocaleString('id-ID')} / item
                        </p>
                        <p className="font-semibold text-foreground">
                          Rp {subtotal.toLocaleString('id-ID')}
                        </p>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Order summary */}
          <div className="lg:col-span-1">
            <div className="rounded-2xl border border-border bg-surface p-5 sm:p-6 lg:sticky lg:top-24">
              <h2 className="border-b border-border pb-4 text-lg font-semibold text-foreground">
                Ringkasan Pesanan
              </h2>

              <div className="my-6 space-y-3 text-sm">
                <div className="flex justify-between text-muted">
                  <span>Subtotal</span>
                  <span className="text-foreground">
                    Rp {totalPrice.toLocaleString('id-ID')}
                  </span>
                </div>
                <div className="flex justify-between text-muted">
                  <span>Biaya Pengiriman</span>
                  <span className="font-medium text-success">Gratis</span>
                </div>
                <div className="flex justify-between text-muted">
                  <span>Pajak (10%)</span>
                  <span className="text-foreground">
                    Rp{' '}
                    {tax.toLocaleString('id-ID', { maximumFractionDigits: 0 })}
                  </span>
                </div>
              </div>

              <div className="flex justify-between border-t border-border pt-4 text-lg font-semibold">
                <span className="text-foreground">Total</span>
                <span className="text-primary">
                  Rp{' '}
                  {(totalPrice + tax).toLocaleString('id-ID', {
                    maximumFractionDigits: 0,
                  })}
                </span>
              </div>

              <button
                type="button"
                className={buttonStyles({ size: 'lg', className: 'mt-6 w-full' })}
              >
                Lanjutkan ke Pembayaran
              </button>

              <Link
                href="/shop"
                className="mt-4 block text-center text-sm font-medium text-muted transition-colors hover:text-foreground"
              >
                &larr; Lanjutkan Belanja
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
