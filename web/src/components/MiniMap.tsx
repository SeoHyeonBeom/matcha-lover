export default function MiniMap({ lat, lng, points }: { lat: number, lng: number, points: { lat: number, lng: number, label: string }[] }) {
  return (
    <div style={{ border: '1px solid #e5e7eb', borderRadius: 12, padding: 12, margin: '12px 0' }}>
      <strong>Map (placeholder)</strong>
      <div style={{ fontSize: 12, color: '#6b7280' }}>Center: {lat.toFixed(4)}, {lng.toFixed(4)} · Points: {points.length}</div>
    </div>
  );
}
