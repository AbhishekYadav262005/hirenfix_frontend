export function Toggle({ value, onChange, label, description }) {
  return (
    <div
      style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '12px 14px',
        background: 'var(--surface2)',
        borderRadius: 10,
        border: '1.5px solid var(--border)',
      }}
    >
      <div>
        <div style={{ fontWeight: 600, fontSize: 14 }}>{label}</div>
        {description && <div style={{ color: 'var(--text3)', fontSize: 12 }}>{description}</div>}
      </div>
      <div
        onClick={() => onChange(!value)}
        role="switch"
        aria-checked={value}
        style={{
          width: 44, height: 24, borderRadius: 100,
          background: value ? 'var(--accent)' : 'var(--border)',
          position: 'relative', cursor: 'pointer',
          transition: 'background 0.2s', flexShrink: 0,
        }}
      >
        <div
          style={{
            width: 18, height: 18, borderRadius: '50%',
            background: '#fff',
            position: 'absolute', top: 3,
            left: value ? 23 : 3,
            transition: 'left 0.2s',
            boxShadow: '0 1px 4px rgba(0,0,0,0.2)',
          }}
        />
      </div>
    </div>
  );
}
