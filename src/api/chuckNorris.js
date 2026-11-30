const BASE = 'https://api.chucknorris.io/jokes';

export async function fetchCategories() {
  const res = await fetch(`${BASE}/categories`);
  if (!res.ok) throw new Error('No s\'han pogut carregar les categories');
  return res.json();
}

export async function fetchRandomJoke(category = '') {
  const url = category
    ? `${BASE}/random?category=${encodeURIComponent(category)}`
    : `${BASE}/random`;
  const res = await fetch(url);
  if (!res.ok) throw new Error('No s\'ha pogut obtenir el chiste');
  return res.json();
}
