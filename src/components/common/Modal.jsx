import { useEffect } from 'react';

export function Modal({ onClose, children, maxWidth = 440 }) {
  // Close on Escape key
  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [onClose]);

  return (
    <div
      onClick={onClose}
      style={{
        position: 'fixed', inset: 0,
        background: 'rgba(0,0,0,0.5)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        zIndex: 1000, padding: 20,
      }}
    >
      <div
        className="card fade-up"
        onClick={(e) => e.stopPropagation()}
        style={{ padding: 32, width: '100%', maxWidth }}
      >
        {children}
      </div>
    </div>
  );
}
