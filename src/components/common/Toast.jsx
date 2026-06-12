export function Toast({ toasts, removeToast }) {
  return (
    <div style={{
      position: 'fixed', top: 20, right: 20, zIndex: 9999,
      display: 'flex', flexDirection: 'column', gap: 10,
    }}>
      {toasts.map((t) => (
        <div
          key={t.id}
          onClick={() => removeToast(t.id)}
          style={{
            padding: '12px 20px',
            borderRadius: 10,
            cursor: 'pointer',
            maxWidth: 320,
            background:
              t.type === 'error'   ? '#FEF2F2' :
              t.type === 'success' ? '#F0FDF4' : '#EFF6FF',
            border: `1px solid ${
              t.type === 'error'   ? '#FECACA' :
              t.type === 'success' ? '#BBF7D0' : '#BFDBFE'}`,
            color:
              t.type === 'error'   ? '#991B1B' :
              t.type === 'success' ? '#166534' : '#1E40AF',
            fontFamily: "'DM Sans', sans-serif",
            fontSize: 14,
            fontWeight: 500,
            boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
            animation: 'slideIn 0.3s ease',
          }}
        >
          {t.msg}
        </div>
      ))}
    </div>
  );
}
