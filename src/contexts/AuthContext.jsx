import { createContext, useState, useContext, useEffect } from 'react';
import { getAccessToken, getUserLogged } from '../utils/network-data';

const AuthContext = createContext();

function AuthProvider({ children }) {
    const [authUser, setAuthUser] = useState(null);
    const [initializing, setInitializing] = useState(true);

    useEffect(() => {
        async function fetchAuthUser() {
            try {
                const token = getAccessToken();
                if (token) {
                    const { error, data } = await getUserLogged();
                    if (!error && data) {
                        setAuthUser(data);
                    } else {
                        // Jika token invalid, hapus dari localStorage
                        localStorage.removeItem('accessToken');
                    }
                }
            } catch (error) {
                console.error('Error fetching auth user:', error);
                localStorage.removeItem('accessToken');
            } finally {
                setInitializing(false);
            }
        }

        fetchAuthUser();
    }, []);

    async function loginUser(userData) {
        setAuthUser(userData);
    }

    function logoutUser() {
        setAuthUser(null);
        localStorage.removeItem('accessToken');
    }

    return (
        <AuthContext.Provider value={{ authUser, initializing, loginUser, logoutUser }}>
            {children}
        </AuthContext.Provider>
    );
}

function useAuth() {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
}

export { AuthProvider, useAuth };