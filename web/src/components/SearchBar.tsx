export default function SearchBar({ value, onChange, onSubmit }: { value: string, onChange: (v: string) => void, onSubmit: () => void }) {
  return (
    <div style={{ display: 'flex', gap: 8, margin: '16px 0' }}>
      <input
        aria-label="Search ingredient"
        placeholder="e.g. strawberry, coconut"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        style={{ flex: 1, padding: 10, fontSize: 16 }}
      />
      <button onClick={onSubmit} style={{ padding: '10px 16px', fontSize: 16 }}>Search</button>
    </div>
  );
}
