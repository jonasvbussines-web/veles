export const metadata = { title: 'Kontakt' };

export default function Contact() {
  return (
    <section className="wrap max-w-3xl py-14">
      <h1 className="font-serif text-5xl font-semibold">Kontakt</h1>
      <p className="mt-6 text-lg text-soft">Máte dotaz? Napište nebo zavolejte, rádi pomůžeme.</p>
      <p className="mt-8 font-serif text-3xl"><a href="mailto:jonas.v.bussines@gmail.com" className="underline decoration-berry underline-offset-4">jonas.v.bussines@gmail.com</a></p>
      <p className="mt-3 font-serif text-3xl"><a href="tel:+420730163329">+420 730 163 329</a></p>
    </section>
  );
}
