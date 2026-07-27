import { useState, useCallback, useEffect } from 'react';

interface Toast {
  id: number;
  message: string;
  type: 'success' | 'error' | 'info';
}

let toastId = 0;
let listeners: Array<(toast: Toast) => void> = [];

export const showToast = (message: string, type: Toast['type'] = 'info') => {
  const toast: Toast = { id: ++toastId, message, type };
  listeners.forEach(l => l(toast));
};

export const useToastListener = () => {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const addToast = useCallback((toast: Toast) => {
    setToasts(prev => [...prev, toast]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== toast.id));
    }, 4000);
  }, []);

  useEffect(() => {
    listeners.push(addToast);
    return () => {
      listeners = listeners.filter(l => l !== addToast);
    };
  }, [addToast]);

  return toasts;
};
