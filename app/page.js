import Link from 'next/link';
import Hat from '../components/Hat';
import ProductCard from '../components/ProductCard';
import { products, FREE_SHIPPING_FROM, formatPrice } from '../lib/products';

export default function Home() {
  return (
    <>
      <section className="wrap grid items-center gap-10 py-16 md:grid-cols-2 md:py-24">
        <div>
          <h1 className="font-serif text-5xl font-semibold leading-[1.05] sm:text-7xl">Výjimečnost je v detailech.</h1>
          <p className="mt-6 max-w-md text-lg text-soft">Kšiltovky, čepice a bucket haty z malých sérií. Promyšlené detaily, výjimečné každý den.</p>
          <Link href="/shop" className="btn mt-8">Zobrazit kolekci</Link>
        </div>
        <div className="flex aspect-[4/3] items-center justify-center bg-berry p-10">
          <Hat kind="cap" color="#F8F5EF" className="w-full" />
        </div>
      </section>

      <section className="wrap py-12">
        <h2 className="font-serif text-4xl font-semibold">Naše kolekce</h2>
        <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      </section>

      <section className="wrap grid gap-8 py-16 md:grid-cols-[1fr_2fr]">
        <h2 className="font-serif text-4xl font-semibold">Náš příběh</h2>
        <p className="max-w-xl font-serif text-2xl leading-relaxed">
          Veles se rodí z lásky k detailům. Každá kšiltovka, čepice i bucket hat projde několika páry rukou, než se dostane k vám.
          Používáme materiály, které respektují pokožku i planetu. Není to rychlé. Je to správné.
        </p>
      </section>

      <section className="wrap">
        <ul className="grid gap-6 border-t border-ink/15 pt-8 text-sm md:grid-cols-3">
          <li><strong className="block text-base">Bezpečná platba</strong>Šifrované platební brány a ověření partneři.</li>
          <li><strong className="block text-base">14 dnů na vrácení</strong>Zboží můžete vrátit bez udání důvodu.</li>
          <li><strong className="block text-base">Doprava zdarma</strong>Při nákupu nad {formatPrice(FREE_SHIPPING_FROM)}.</li>
        </ul>
      </section>
    </>
  );
}
