'use client';
import Link from 'next/link';
import Hat from '../../components/Hat';
import { useCart } from '../../components/CartContext';
import { formatPrice, FREE_SHIPPING_FROM, SHIPPING } from '../../lib/products';

export default function Cart() {
  const { lines, subtotal, setQty } = useCart();
  const shipping = subtotal === 0 || subtotal >= FREE_SHIPPING_FROM ? 0 : SHIPPING;
  const missing = FREE_SHIPPING_FROM - subtotal;

  return (
    <section className="wrap py-14">
      <h1 className="font-serif text-5xl font-semibold">Košík</h1>
      {lines.length === 0 ? (
        <div className="mt-10">
          <p className="text-soft">Košík je prázdný. Vyberte si něco z kolekce.</p>
          <Link href="/shop" className="btn mt-6">Do obchodu</Link>
        </div>
      ) : (
        <div className="mt-10 grid gap-12 lg:grid-cols-[2fr_1fr]">
          <ul className="divide-y divide-ink/15">
            {lines.map(({ product, qty }) => (
              <li key={product.id} className="flex gap-5 py-5">
                <div className="flex h-24 w-24 shrink-0 items-center justify-center bg-blush p-3">
                  <Hat kind={product.kind} color={product.color} className="w-full" />
                </div>
                <div className="flex-1">
                  <p className="font-serif text-2xl font-semibold">{product.name}</p>
                  <p className="text-sm text-soft">{formatPrice(product.price)}</p>
                  <div className="mt-3 flex items-center gap-3">
                    <button className="btn-line !px-3 !py-1" onClick={() => setQty(product.id, qty - 1)} aria-label="Ubrat kus">−</button>
                    <span aria-live="polite">{qty}</span>
                    <button className="btn-line !px-3 !py-1" onClick={() => setQty(product.id, qty + 1)} aria-label="Přidat kus">+</button>
                    <button className="ml-4 text-sm underline" onClick={() => setQty(product.id, 0)}>Odebrat</button>
                  </div>
                </div>
                <p className="font-medium">{formatPrice(product.price * qty)}</p>
              </li>
            ))}
          </ul>
          <aside className="space-y-3 bg-blush p-6 text-sm">
            <p aria-live="polite">{missing > 0 ? `Do dopravy zdarma chybí ${formatPrice(missing)}.` : 'Máte dopravu zdarma.'}</p>
            <div className="flex justify-between"><span>Mezisoučet</span><span>{formatPrice(subtotal)}</span></div>
            <div className="flex justify-between"><span>Doprava</span><span>{shipping === 0 ? 'Zdarma' : formatPrice(shipping)}</span></div>
            <div className="flex justify-between border-t border-ink/20 pt-3 text-lg font-semibold"><span>Celkem</span><span>{formatPrice(subtotal + shipping)}</span></div>
            <button className="btn w-full" disabled>Objednat (platba bude brzy)</button>
          </aside>
        </div>
      )}
    </section>
  );
}
