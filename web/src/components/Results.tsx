export default function Results({ items }: { items: any[] }) {
  if (!items.length) return <p>No results yet. Try a keyword like <strong>strawberry</strong>.</p>;
  return (
    <div style={{ display: 'grid', gap: 12 }}>
      {items.map((d) => (
        <div key={d.id} style={{ border: '1px solid #e5e7eb', borderRadius: 12, padding: 12 }}>
          <div style={{ display: 'flex', gap: 12 }}>
            {d.photo_url ? (
              <img src={d.photo_url} alt={d.name} width={96} height={96} style={{ objectFit: 'cover', borderRadius: 8 }} />
            ) : (
              <div style={{ width: 96, height: 96, background: '#f3f4f6', borderRadius: 8 }} />
            )}
            <div style={{ flex: 1 }}>
              <h3 style={{ margin: 0 }}>{d.name} <small>· {d.avg_rating ?? '—'}★</small></h3>
              <p style={{ margin: '4px 0 8px' }}>{d.description || '—'}</p>
              <p style={{ margin: 0 }}>
                <strong>{d.cafe_name}</strong> · {d.distance_km?.toFixed(1)} km away
              </p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
