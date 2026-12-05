import ProductCard from '../../components/ProductCard';
import { products } from '../../lib/products';

export const metadata = { title: 'Obchod' };

export default function Shop() {
  return (
    <section className="wrap py-14">
      <h1 className="font-serif text-5xl font-semibold">Obchod</h1>
      <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {products.map((p) => <ProductCard key={p.id} product={p} />)}
      </div>
    </section>
  );
}
