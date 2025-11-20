import { Navigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useLanguage } from '../contexts/LanguageContext';
import useNotification from '../hooks/useNotification';
import { useEffect, useRef } from 'react';
import Notification from './Notification';

function UnauthenticatedRoute({ children }) {
    const { authUser, initializing } = useAuth();
    const { t } = useLanguage();
    const [notification, showNotification, hideNotification] = useNotification();
    const hasShownNotification = useRef(false);

    useEffect(() => {
        /**
         * Hanya tampilkan notifikasi jika:
         * 1. User sudah login
         * 2. Tidak sedang initializing
         * 3. Belum pernah menampilkan notifikasi
         */

        if (authUser && !initializing && !hasShownNotification.current) {
            showNotification(t.alreadyLoggedIn, 'info');
            hasShownNotification.current = true;

            // Reset setelah 3 detik (sesuai dengan durasi notifikasi)
            const timer = setTimeout(() => {
                hasShownNotification.current = false;
            }, 3000);

            return () => clearTimeout(timer);
        }
    }, [authUser, initializing, showNotification, t]);

    if (initializing) {
        return null; // Atau loading spinner kecil
    }

    if (authUser) {
        return (
            <>
                <Navigate to="/" replace />
                <Notification
                    notification={notification}
                    onClose={hideNotification}
                />
            </>
        );
    }

    return children;
}

export default UnauthenticatedRoute;