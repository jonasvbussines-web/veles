// Ceny jsou v korunách. Upravte názvy, ceny a popisy podle skutečné nabídky.
export const FREE_SHIPPING_FROM = 1000;
export const SHIPPING = 79;

export const formatPrice = (n) =>
  new Intl.NumberFormat('cs-CZ', { style: 'currency', currency: 'CZK', maximumFractionDigits: 0 }).format(n);

export const products = [
  { id: 'kiltovka-klasik', slug: 'kiltovka-klasik', name: 'Kšiltovka Klasik', price: 690, color: '#3A0B1F', kind: 'cap', text: 'Šestipanelová kšiltovka z bavlněného twillu.' },
  { id: 'kiltovka-pisek', slug: 'kiltovka-pisek', name: 'Kšiltovka Písek', price: 690, color: '#CBB79A', kind: 'cap', text: 'Světlá varianta se zahnutým kšiltem.' },
  { id: 'cepice-ember', slug: 'cepice-ember', name: 'Čepice Ember', price: 590, color: '#C2305C', kind: 'beanie', text: 'Pletená čepice s širokým lemem.' },
  { id: 'bucket-len', slug: 'bucket-len', name: 'Bucket hat Len', price: 790, color: '#7C8A6B', kind: 'bucket', text: 'Lehký bucket hat ze lnu a bavlny.' },
];
