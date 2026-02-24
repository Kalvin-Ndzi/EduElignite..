import toast from 'react-hot-toast';

export const useNotification = () => {
  const success = (message) => toast.success(message, {
    duration: 4000,
    style: { background: '#f0fdf4', color: '#166534', border: '1px solid #bbf7d0', fontFamily: 'Plus Jakarta Sans, sans-serif' },
  });

  const error = (message) => toast.error(message, {
    duration: 5000,
    style: { background: '#fef2f2', color: '#991b1b', border: '1px solid #fecaca', fontFamily: 'Plus Jakarta Sans, sans-serif' },
  });

  const info = (message) => toast(message, {
    duration: 4000,
    icon: 'ℹ️',
    style: { background: '#eff6ff', color: '#1e40af', border: '1px solid #bfdbfe', fontFamily: 'Plus Jakarta Sans, sans-serif' },
  });

  const loading = (message) => toast.loading(message);
  const dismiss = (id) => toast.dismiss(id);

  return { success, error, info, loading, dismiss };
};

export default useNotification;
