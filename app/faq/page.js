export const metadata = { title: 'Časté otázky' };

const items = [
  ['Jak dlouho trvá doručení?', 'Do ČR obvykle 1–3 pracovní dny, na Slovensko a do Polska 2–5 pracovních dnů.'],
  ['Mohu zboží vrátit?', 'Ano, máte 14 dnů na vrácení bez udání důvodu. Zboží musí být nepoškozené, v původním balení a se štítky.'],
  ['Jaké platební metody přijímáte?', 'Platební karty, Apple Pay, Google Pay, BLIK, Przelewy24 a dobírku.'],
  ['Jak poznám správnou velikost?', 'U produktů s velikostmi najdete tabulku velikostí. Změřte obvod hlavy nad obočím a ušima.'],
];

export default function Faq() {
  return (
    <section className="wrap max-w-3xl py-14">
      <h1 className="font-serif text-5xl font-semibold">Časté otázky</h1>
      <div className="mt-10 divide-y divide-ink/15 border-y border-ink/15">
        {items.map(([q, a]) => (
          <details key={q} className="group py-5">
            <summary className="cursor-pointer list-none font-serif text-2xl font-semibold">{q}</summary>
            <p className="mt-3 max-w-xl text-soft">{a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
