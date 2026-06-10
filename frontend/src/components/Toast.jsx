import React, { useState, useEffect } from 'react';

let toastFn = null;

export function showToast(msg, type = 'success') {
  if (toastFn) toastFn(msg, type);
}

export function ToastProvider() {
  const [toast, setToast] = useState(null);

  useEffect(() => {
    toastFn = (msg, type) => {
      setToast({ msg, type });
      setTimeout(() => setToast(null), 3000);
    };
    return () => { toastFn = null; };
  }, []);

  if (!toast) return null;

  const bg = toast.type === 'error' ? '#EF4444' : toast.type === 'warning' ? '#F59E0B' : 'var(--navy)';

  return (
    <div className="toast" style={{ background: bg }}>
      {toast.msg}
    </div>
  );
}
