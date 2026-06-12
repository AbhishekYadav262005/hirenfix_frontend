export function Avatar({ name = 'U', size = 48, fontSize = 20 }) {
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: '50%',
        background: 'var(--accent-light)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontFamily: "'Fraunces', serif",
        fontSize,
        fontWeight: 700,
        color: 'var(--accent)',
        flexShrink: 0,
      }}
    >
      {name[0]?.toUpperCase() ?? 'U'}
    </div>
  );
}
