import { useState } from 'react';

function useNotification() {
    const [notification, setNotification] = useState(null);

    const showNotification = (message, type = 'success') => {
        setNotification({ message, type });

        // Auto hide notification after 3 seconds
        const timer = setTimeout(() => {
            setNotification(null);
        }, 3000);

        // Cleanup timer jika component unmount
        return () => clearTimeout(timer);
    };

    const hideNotification = () => {
        setNotification(null);
    };

    return [notification, showNotification, hideNotification];
}

export default useNotification;