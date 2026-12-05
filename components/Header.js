'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useCart } from './CartContext';
import Logo from './Logo';
import Search from './Search';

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
      <div className="wrap flex min-h-[72px] flex-nowrap items-center justify-between min-[640px]:min-h-[88px] lg:min-h-[112px]">
        <Logo variant="header" priority />
        <nav className="hidden shrink-0 flex-nowrap items-center gap-2 text-sm min-[900px]:flex lg:gap-8" aria-label="Hlavní navigace">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} className="whitespace-nowrap hover:text-berry">{n.label}</Link>
          ))}
        </nav>
        <div className="flex shrink-0 flex-nowrap items-center gap-1">
          <Search />
          <Link href="/cart" className="btn hidden shrink-0 whitespace-nowrap !px-4 !py-2 min-[900px]:inline-flex">Košík ({count})</Link>
          <button className="shrink-0 whitespace-nowrap min-[900px]:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="mobile-nav">
            {open ? 'Zavřít' : 'Menu'}
          </button>
        </div>
      </div>
      {open && (
        <nav id="mobile-nav" className="wrap flex flex-col gap-4 pb-6 pt-2 min-[900px]:hidden" aria-label="Mobilní navigace">
          {[...nav, { href: '/cart', label: `Košík (${count})` }].map((n) => (
            <Link key={n.href} href={n.href} onClick={() => setOpen(false)} className="py-1 text-lg">{n.label}</Link>
          ))}
        </nav>
      )}
    </header>
  );
}
