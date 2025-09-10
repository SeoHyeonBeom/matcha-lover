const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:4000/api';

export async function searchDrinks(q: string, lat: number, lng: number, radiusKm = 25) {
  const url = new URL(`${API_BASE}/drinks/search`);
  if (q) url.searchParams.set('q', q);
  url.searchParams.set('lat', String(lat));
  url.searchParams.set('lng', String(lng));
  url.searchParams.set('radius_km', String(radiusKm));
  const res = await fetch(url.toString());
  if (!res.ok) throw new Error('Search failed');
  return res.json();
}
