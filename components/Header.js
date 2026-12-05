'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useCart } from './CartContext';

const nav = [
  { href: '/shop', label: 'Obchod' },
  { href: '/about', label: 'O nás' },
  { href: '/faq', label: 'Časté otázky' },
  { href: '/contact', label: 'Kontakt' },
];

export default function Header() {
  const { count } = useCart();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-ink/10 bg-paper/95 backdrop-blur">
      <div className="wrap flex h-16 items-center justify-between">
        <Link href="/" className="font-serif text-3xl font-semibold leading-none" aria-label="veles, domů">
          veles
        </Link>
        <nav className="hidden items-center gap-8 text-sm md:flex" aria-label="Hlavní navigace">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} className="hover:text-berry">{n.label}</Link>
          ))}
          <Link href="/cart" className="btn !px-4 !py-2">Košík ({count})</Link>
        </nav>
        <button className="md:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="mobile-nav">
          {open ? 'Zavřít' : 'Menu'}
        </button>
      </div>
      {open && (
        <nav id="mobile-nav" className="wrap flex flex-col gap-4 pb-6 pt-2 md:hidden" aria-label="Mobilní navigace">
          {[...nav, { href: '/cart', label: `Košík (${count})` }].map((n) => (
            <Link key={n.href} href={n.href} onClick={() => setOpen(false)} className="py-1 text-lg">{n.label}</Link>
          ))}
        </nav>
      )}
    </header>
  );
}
