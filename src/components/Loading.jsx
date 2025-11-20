import { useLanguage } from '../contexts/LanguageContext';

function LoadingSpinner({ size = 'medium', text }) {
    const { t } = useLanguage();

    const sizes = {
        small: 'loading-spinner--small',
        medium: 'loading-spinner--medium',
        large: 'loading-spinner--large'
    };

    return (
        <div className={`loading-container ${sizes[size]}`}>
            <div className="loading-spinner"></div>
            <p>{text || t.loading}</p>
        </div>
    );
}

export default LoadingSpinner;