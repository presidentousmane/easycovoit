import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import 'bootstrap-icons/font/bootstrap-icons.css';

export interface ToastProps {
    id: string;
    type: 'success' | 'error' | 'warning' | 'info';
    title: string;
    message: string;
    duration?: number;
    onClose: (id: string) => void;
}

const Toast: React.FC<ToastProps> = ({ id, type, title, message, duration = 5000, onClose }) => {
    const [isVisible, setIsVisible] = useState(false);
    const [isLeaving, setIsLeaving] = useState(false);

    useEffect(() => {
        // Animation d'entrée
        const timer = setTimeout(() => setIsVisible(true), 100);
        
        // Auto-fermeture
        const autoCloseTimer = setTimeout(() => {
            handleClose();
        }, duration);

        return () => {
            clearTimeout(timer);
            clearTimeout(autoCloseTimer);
        };
    }, [duration]);

    const handleClose = () => {
        setIsLeaving(true);
        setTimeout(() => {
            onClose(id);
        }, 300);
    };

    const getIcon = () => {
        switch (type) {
            case 'success':
                return 'bi-check-circle-fill';
            case 'error':
                return 'bi-x-circle-fill';
            case 'warning':
                return 'bi-exclamation-triangle-fill';
            case 'info':
                return 'bi-info-circle-fill';
            default:
                return 'bi-info-circle-fill';
        }
    };

    const getColorClass = () => {
        switch (type) {
            case 'success':
                return 'border-success text-success bg-success-subtle';
            case 'error':
                return 'border-danger text-danger bg-danger-subtle';
            case 'warning':
                return 'border-warning text-warning bg-warning-subtle';
            case 'info':
                return 'border-info text-info bg-info-subtle';
            default:
                return 'border-info text-info bg-info-subtle';
        }
    };

    return (
        <div
            className={`toast-item ${isVisible ? 'show' : ''} ${isLeaving ? 'leaving' : ''}`}
            style={{
                transform: isVisible ? 'translateX(0)' : 'translateX(100%)',
                opacity: isVisible ? 1 : 0,
                transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)'
            }}
        >
            <div className={`toast-content border-start border-4 ${getColorClass()} bg-white shadow-lg rounded p-3`}>
                <div className="d-flex align-items-start">
                    <div className="flex-shrink-0 me-3">
                        <i className={`bi ${getIcon()} fs-4`}></i>
                    </div>
                    <div className="flex-grow-1">
                        <h6 className="mb-1 fw-semibold">{title}</h6>
                        <p className="mb-2 text-muted small">{message}</p>
                    </div>
                    <div className="flex-shrink-0">
                        <button
                            type="button"
                            className="btn-close btn-close-sm"
                            onClick={handleClose}
                            aria-label="Fermer"
                        ></button>
                    </div>
                </div>
                
                {/* Barre de progression */}
                <div className="progress mt-2" style={{ height: '2px' }}>
                    <div
                        className={`progress-bar bg-${type === 'success' ? 'success' : type === 'error' ? 'danger' : type === 'warning' ? 'warning' : 'info'}`}
                        style={{
                            width: '100%',
                            transition: `width ${duration}ms linear`
                        }}
                    ></div>
                </div>
            </div>
        </div>
    );
};

export interface ToastContainerProps {
    toasts: ToastProps[];
    onClose: (id: string) => void;
}

export const ToastContainer: React.FC<ToastContainerProps> = ({ toasts, onClose }) => {
    if (toasts.length === 0) return null;

    return createPortal(
        <div className="toast-container position-fixed top-0 end-0 p-3" style={{ zIndex: 9999 }}>
            {toasts.map((toast) => (
                <Toast key={toast.id} {...toast} onClose={onClose} />
            ))}
        </div>,
        document.body
    );
};

// Hook personnalisé pour gérer les toasts
export const useToast = () => {
    const [toasts, setToasts] = useState<ToastProps[]>([]);

    const showToast = (type: ToastProps['type'], title: string, message: string, duration?: number) => {
        const id = Date.now().toString();
        const newToast: ToastProps = {
            id,
            type,
            title,
            message,
            duration,
            onClose: (id: string) => removeToast(id)
        };

        setToasts(prev => [...prev, newToast]);
    };

    const removeToast = (id: string) => {
        setToasts(prev => prev.filter(toast => toast.id !== id));
    };

    const success = (title: string, message: string, duration?: number) => 
        showToast('success', title, message, duration);
    
    const error = (title: string, message: string, duration?: number) => 
        showToast('error', title, message, duration);
    
    const warning = (title: string, message: string, duration?: number) => 
        showToast('warning', title, message, duration);
    
    const info = (title: string, message: string, duration?: number) => 
        showToast('info', title, message, duration);

    return {
        toasts,
        showToast,
        removeToast,
        success,
        error,
        warning,
        info
    };
};

export default Toast;
