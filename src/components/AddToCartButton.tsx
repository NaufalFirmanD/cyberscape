// src/components/AddToCartButton.tsx

'use client';

import { useState, useEffect } from 'react';
import { useCartStore } from '@/stores/cartStore';
import { Product } from '@/types';
import { buttonStyles } from '@/components/ui/buttonStyles';

interface AddToCartButtonProps {
  product: Product;
}

export default function AddToCartButton({ product }: AddToCartButtonProps) {
  const addToCart = useCartStore((state) => state.addToCart);
  const [isAdding, setIsAdding] = useState(false);
  const [isAdded, setIsAdded] = useState(false);
  const [showNotification, setShowNotification] = useState(false);

  const handleAddToCart = () => {
    if (isAdding) return;
    setIsAdding(true);
    try {
      addToCart(product);
      setIsAdded(true);
      setShowNotification(true);
    } catch (err) {
      console.error('Failed to add item to cart: ', err);
    } finally {
      setIsAdding(false);
    }
  };

  useEffect(() => {
    if (!showNotification) return;
    const timer = setTimeout(() => setShowNotification(false), 2500);
    return () => clearTimeout(timer);
  }, [showNotification]);

  const variant = isAdded ? 'success' : 'primary';

  return (
    <>
      <button
        type="button"
        onClick={handleAddToCart}
        disabled={isAdding}
        className={buttonStyles({ variant, size: 'lg', className: 'w-full' })}
      >
        {isAdding ? 'Adding...' : isAdded ? 'Added to Cart' : 'Add to Cart'}
      </button>

      {showNotification && (
        <div className="fixed inset-x-4 bottom-4 z-50 rounded-xl border border-border bg-surface-elevated px-4 py-3 text-center text-sm text-foreground shadow-2xl sm:inset-x-auto sm:bottom-6 sm:right-6 sm:px-5 sm:text-left">
          <span className="font-medium">{product.name}</span> added to cart!
        </div>
      )}
    </>
  );
}
