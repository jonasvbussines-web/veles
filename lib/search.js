export function normalizeSearchText(value) {
  return String(value ?? '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();
}

export function filterProducts(products, query) {
  const words = normalizeSearchText(query).trim().split(/\s+/).filter(Boolean);
  if (!words.length) return products;

  return products.filter((product) => {
    const haystack = normalizeSearchText(`${product.name ?? ''} ${product.text ?? product.description ?? ''}`);
    return words.every((word) => haystack.includes(word));
  });
}
