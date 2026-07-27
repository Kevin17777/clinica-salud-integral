import { useToastListener } from '../../utils/toast';

export const ToastContainer = () => {
  const toasts = useToastListener();

  return (
    <div className="fixed top-4 right-4 z-50 flex flex-col gap-2">
      {toasts.map(t => (
        <div
          key={t.id}
          className={`px-4 py-3 rounded-lg shadow-lg text-white text-sm font-medium transition-all duration-300 animate-slide-in ${
            t.type === 'success' ? 'bg-green-600' :
            t.type === 'error' ? 'bg-red-600' :
            'bg-clinic-700'
          }`}
        >
          <div className="flex items-center gap-2">
            <span>{t.message}</span>
          </div>
        </div>
      ))}
    </div>
  );
};
