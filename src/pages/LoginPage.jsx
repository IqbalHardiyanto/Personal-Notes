import { Link, useNavigate } from 'react-router-dom';
import { login, putAccessToken } from '../utils/network-data';
import { useAuth } from '../contexts/AuthContext';
import { useLanguage } from '../contexts/LanguageContext';
import useInput from '../hooks/useInput';
import useLoading from '../hooks/useLoading';
import useNotification from '../hooks/useNotification';
import Notification from '../components/Notification';
import { FaEnvelope, FaLock, FaSignInAlt } from 'react-icons/fa';

function LoginPage() {
    const [email, onEmailChange] = useInput('');
    const [password, onPasswordChange] = useInput('');
    const [loading, startLoading, stopLoading] = useLoading(false);
    const [notification, showNotification, hideNotification] = useNotification();

    const navigate = useNavigate();
    const { loginUser } = useAuth();
    const { t } = useLanguage();

    const handleSubmit = async (event) => {
        event.preventDefault();
        startLoading();

        try {
            const { error, data } = await login({ email, password });

            if (!error) {
                putAccessToken(data.accessToken);
                const userData = { name: data.name, email: data.email };
                loginUser(userData);
                showNotification(t.loginSuccess, 'success');
                setTimeout(() => navigate('/'), 1000);
            } else {
                showNotification(t.loginFailed, 'error');
            }
        } catch (error) {
            showNotification(t.loginError, 'error');
        } finally {
            stopLoading();
        }
    };

    return (
        <div className="auth-page">
            <div className="auth-container">
                <div className="auth-header">
                    <FaSignInAlt className="auth-icon" />
                    <h2>{t.loginTitle}</h2>
                </div>

                <form onSubmit={handleSubmit} className="auth-form">
                    <div className="form-group">
                        <div className="input-with-icon">
                            <FaEnvelope className="input-icon" />
                            <input
                                type="email"
                                placeholder={t.email}
                                value={email}
                                onChange={onEmailChange}
                                required
                                className="form-input"
                                disabled={loading}
                            />
                        </div>
                    </div>

                    <div className="form-group">
                        <div className="input-with-icon">
                            <FaLock className="input-icon" />
                            <input
                                type="password"
                                placeholder={t.password}
                                value={password}
                                onChange={onPasswordChange}
                                required
                                className="form-input"
                                disabled={loading}
                            />
                        </div>
                    </div>

                    <button
                        type="submit"
                        className="btn btn-primary btn-auth"
                        disabled={loading}
                    >
                        {loading ? t.loading : t.login}
                    </button>
                </form>

                <div className="auth-footer">
                    <p>
                        {t.noAccount}
                        <Link to="/register" className="auth-link">
                            {t.registerHere}
                        </Link>
                    </p>
                </div>
            </div>

            <Notification
                notification={notification}
                onClose={hideNotification}
            />
        </div>
    );
}

export default LoginPage;