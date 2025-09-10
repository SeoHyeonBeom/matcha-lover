import { useEffect, useState } from 'react';
import { searchDrinks } from './api';
import SearchBar from './components/SearchBar';
import Results from './components/Results';
import MiniMap from './components/MiniMap';

export default function App() {
  const [lat, setLat] = useState(30.612);
  const [lng, setLng] = useState(-96.341);
  const [query, setQuery] = useState('');
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          setLat(pos.coords.latitude);
          setLng(pos.coords.longitude);
        },
        () => {}
      );
    }
  }, []);

  const onSearch = async () => {
    try {
      setLoading(true); setError(null);
      const data = await searchDrinks(query, lat, lng, 30);
      setItems(data);
    } catch (e: any) {
      setError(e.message || 'Failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: 960, margin: '0 auto', padding: 16 }}>
      <h1>Matcha Finder</h1>
      <p>Search matcha-only drinks by ingredient. Example: <em>strawberry</em></p>
      <SearchBar value={query} onChange={setQuery} onSubmit={onSearch} />
      <MiniMap lat={lat} lng={lng} points={items.map(d => ({ lat: d.lat, lng: d.lng, label: d.cafe_name }))} />
      {loading && <p>Loading…</p>}
      {error && <p style={{ color: 'red' }}>{error}</p>}
      <Results items={items} />
    </div>
  );
}
