'use client';
import { useState } from 'react';
import Hat from './Hat';
import { useCart } from './CartContext';
import { formatPrice } from '../lib/products';

export default function ProductCard({ product }) {
  const { add } = useCart();
  const [added, setAdded] = useState(false);

  const onAdd = () => {
    add(product.id);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <article className="flex flex-col">
      <div className="flex aspect-square items-center justify-center bg-blush p-8">
        <Hat kind={product.kind} color={product.color} className="w-full" />
      </div>
      <h3 className="mt-4 font-serif text-2xl font-semibold">{product.name}</h3>
      <p className="mt-1 text-sm text-soft">{product.text}</p>
      <div className="mt-4 flex items-center justify-between gap-3">
        <span className="font-medium">{formatPrice(product.price)}</span>
        <button onClick={onAdd} className="btn-line !px-4 !py-2" aria-live="polite">
          {added ? 'Přidáno do košíku' : 'Do košíku'}
        </button>
      </div>
    </article>
  );
}
