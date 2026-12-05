import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="mt-24 bg-ink text-paper">
      <div className="wrap grid gap-10 py-14 md:grid-cols-3">
        <div>
          <p className="font-serif text-4xl font-semibold">veles</p>
          <p className="mt-2 text-sm text-paper/70">Above the ordinary.</p>
        </div>
        <ul className="space-y-2 text-sm">
          <li><Link href="/shop" className="hover:underline">Obchod</Link></li>
          <li><Link href="/about" className="hover:underline">O nás</Link></li>
          <li><Link href="/faq" className="hover:underline">Časté otázky</Link></li>
          <li><Link href="/contact" className="hover:underline">Kontakt</Link></li>
        </ul>
        <div className="space-y-2 text-sm">
          <p><a href="mailto:jonas.v.bussines@gmail.com" className="hover:underline">jonas.v.bussines@gmail.com</a></p>
          <p><a href="tel:+420730163329" className="hover:underline">+420 730 163 329</a></p>
          <p className="text-paper/70">IČO: [doplnit]</p>
        </div>
      </div>
      <p className="wrap border-t border-paper/15 py-5 text-xs text-paper/70">
        © {new Date().getFullYear()} veles. Všechna práva vyhrazena.
      </p>
    </footer>
  );
}
