import { Navigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import LoadingSpinner from '../components/Loading';

function ProtectedRoute({ children }) {
    const { authUser, initializing } = useAuth();

    if (initializing) {
        return <LoadingSpinner size="small" />;
    }

    if (!authUser) {
        return <Navigate to="/login" replace />;
    }

    return children;
}

export default ProtectedRoute;