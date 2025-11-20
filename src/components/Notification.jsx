import { useLanguage } from '../contexts/LanguageContext';
import { FaCheckCircle, FaExclamationTriangle, FaInfoCircle, FaTimes } from 'react-icons/fa';

function Notification({ notification, onClose }) {
    const { t } = useLanguage();

    if (!notification) return null;

    const { message, type } = notification;

    const icons = {
        success: <FaCheckCircle />,
        error: <FaExclamationTriangle />,
        warning: <FaExclamationTriangle />,
        info: <FaInfoCircle />
    };

    const styles = {
        success: 'notification success',
        error: 'notification error',
        warning: 'notification warning',
        info: 'notification info'
    };

    return (
        <div className={styles[type]}>
            <div className="notification-content">
                <span className="notification-icon">
                    {icons[type]}
                </span>
                <span className="notification-message">
                    {message}
                </span>
                <button
                    className="notification-close"
                    onClick={onClose}
                    aria-label={t.close}
                >
                    <FaTimes />
                </button>
            </div>
        </div>
    );
}

export default Notification;