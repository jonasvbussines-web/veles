import ProductCard from '../../components/ProductCard';
import { products } from '../../lib/products';
import { filterProducts } from '../../lib/search';
import Link from 'next/link';

export const metadata = { title: 'Obchod' };

export default function Shop({ searchParams }) {
  const query = typeof searchParams?.q === 'string' ? searchParams.q.trim() : '';
  const filtered = query ? filterProducts(products, query) : products;

  return (
    <section className="wrap py-14">
      {query ? (
        <div>
          <h1 className="font-serif text-5xl font-semibold">Výsledky pro: {query}</h1>
          <div className="mt-3 flex items-center justify-between gap-4 text-sm text-soft">
            <p>{filtered.length} {filtered.length === 1 ? 'produkt' : 'produktů'}</p>
            <Link href="/shop" className="underline underline-offset-4">Zrušit vyhledávání</Link>
          </div>
        </div>
      ) : (
        <h1 className="font-serif text-5xl font-semibold">Obchod</h1>
      )}
      {query && filtered.length === 0 && (
        <div className="mt-10">
          <p>Nic jsme nenašli. Zkuste jiný výraz.</p>
          <Link href="/shop" className="mt-4 inline-block underline underline-offset-4">Zobrazit celou kolekci</Link>
        </div>
      )}
      <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {filtered.map((p) => <ProductCard key={p.id} product={p} />)}
      </div>
    </section>
  );
}
