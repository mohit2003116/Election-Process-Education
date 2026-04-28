import { useState, useEffect } from 'react';
import { CheckCircle, AlertCircle, Info, X } from 'lucide-react';
import './Toast.css';

const Toast = ({ message, type = 'info', onClose, duration = 3000 }) => {
  const [isHiding, setIsHiding] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      handleClose();
    }, duration);

    return () => clearTimeout(timer);
  }, [duration]);

  const handleClose = () => {
    setIsHiding(true);
    setTimeout(onClose, 300); // Match animation duration
  };

  const getIcon = () => {
    switch (type) {
      case 'success': return <CheckCircle className="toast-icon" size={20} />;
      case 'error': return <AlertCircle className="toast-icon" size={20} />;
      default: return <Info className="toast-icon" size={20} />;
    }
  };

  return (
    <div className={`toast ${type} ${isHiding ? 'hiding' : ''}`}>
      {getIcon()}
      <span className="toast-message">{message}</span>
      <X className="toast-close" size={16} onClick={handleClose} />
    </div>
  );
};

export const ToastContainer = ({ toasts, removeToast }) => {
  return (
    <div className="toast-container">
      {toasts.map(toast => (
        <Toast 
          key={toast.id} 
          {...toast} 
          onClose={() => removeToast(toast.id)} 
        />
      ))}
    </div>
  );
};

export default Toast;
