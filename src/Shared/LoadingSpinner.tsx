import React from 'react';
import 'bootstrap-icons/font/bootstrap-icons.css';

interface LoadingSpinnerProps {
    size?: 'sm' | 'md' | 'lg';
    variant?: 'primary' | 'secondary' | 'success' | 'danger' | 'warning' | 'info' | 'light' | 'dark';
    text?: string;
    fullScreen?: boolean;
    overlay?: boolean;
}

const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({
    size = 'md',
    variant = 'primary',
    text,
    fullScreen = false,
    overlay = false
}) => {
    const getSizeClass = () => {
        switch (size) {
            case 'sm':
                return 'spinner-border-sm';
            case 'lg':
                return 'spinner-border-lg';
            default:
                return '';
        }
    };

    const getVariantClass = () => {
        return `text-${variant}`;
    };

    if (fullScreen) {
        return (
            <div className="position-fixed top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center bg-white" style={{ zIndex: 9999 }}>
                <div className="text-center">
                    <div className={`spinner-border ${getSizeClass()} ${getVariantClass()}`} role="status">
                        <span className="visually-hidden">Chargement...</span>
                    </div>
                    {text && <p className="mt-3 text-muted">{text}</p>}
                </div>
            </div>
        );
    }

    if (overlay) {
        return (
            <div className="position-absolute top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center bg-white bg-opacity-75" style={{ zIndex: 100 }}>
                <div className="text-center">
                    <div className={`spinner-border ${getSizeClass()} ${getVariantClass()}`} role="status">
                        <span className="visually-hidden">Chargement...</span>
                    </div>
                    {text && <p className="mt-3 text-muted small">{text}</p>}
                </div>
            </div>
        );
    }

    return (
        <div className="text-center">
            <div className={`spinner-border ${getSizeClass()} ${getVariantClass()}`} role="status">
                <span className="visually-hidden">Chargement...</span>
            </div>
            {text && <p className="mt-2 text-muted small">{text}</p>}
        </div>
    );
};

// Composant de chargement avec animation personnalisée
export const CustomLoadingSpinner: React.FC<{ text?: string; size?: number }> = ({ text, size = 40 }) => {
    return (
        <div className="text-center">
            <div className="custom-spinner" style={{ width: size, height: size }}>
                <div className="spinner-ring"></div>
                <div className="spinner-ring"></div>
                <div className="spinner-ring"></div>
            </div>
            {text && <p className="mt-3 text-muted">{text}</p>}
        </div>
    );
};

// Composant de chargement pour les boutons
export const ButtonSpinner: React.FC<{ size?: 'sm' | 'md' }> = ({ size = 'sm' }) => {
    return (
        <span className={`spinner-border spinner-border-${size} me-2`} role="status" aria-hidden="true"></span>
    );
};

// Composant de chargement pour les cartes
export const CardLoadingSkeleton: React.FC<{ lines?: number }> = ({ lines = 3 }) => {
    return (
        <div className="card">
            <div className="card-body">
                <div className="placeholder-glow">
                    <div className="placeholder col-8 mb-3"></div>
                    {Array.from({ length: lines }).map((_, index) => (
                        <div key={index} className="placeholder col-12 mb-2"></div>
                    ))}
                </div>
            </div>
        </div>
    );
};

// Composant de chargement pour les listes
export const ListLoadingSkeleton: React.FC<{ items?: number }> = ({ items = 5 }) => {
    return (
        <div className="list-group">
            {Array.from({ length: items }).map((_, index) => (
                <div key={index} className="list-group-item">
                    <div className="placeholder-glow">
                        <div className="placeholder col-8 mb-2"></div>
                        <div className="placeholder col-6"></div>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default LoadingSpinner;
