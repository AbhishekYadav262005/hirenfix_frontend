import { useState, useCallback } from 'react';

/**
 * useToast – lightweight toast notification hook
 *
 * Usage:
 *   const { toasts, toast, removeToast } = useToast();
 *   toast('Saved!', 'success');
 */
export function useToast() {
  const [toasts, setToasts] = useState([]);

  const toast = useCallback((msg, type = 'info') => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, msg, type }]);
    setTimeout(() => setToasts((prev) => prev.filter((t) => t.id !== id)), 4000);
  }, []);

  const removeToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  return { toasts, toast, removeToast };
}
