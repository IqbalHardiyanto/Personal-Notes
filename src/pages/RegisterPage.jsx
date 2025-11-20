import { Link, useNavigate } from 'react-router-dom';
import { register } from '../utils/network-data';
import { useLanguage } from '../contexts/LanguageContext';
import useInput from '../hooks/useInput';
import useLoading from '../hooks/useLoading';
import useNotification from '../hooks/useNotification';
import Notification from '../components/Notification';
import { FaUser, FaEnvelope, FaLock, FaUserPlus } from 'react-icons/fa';

function RegisterPage() {
    const [name, onNameChange] = useInput('');
    const [email, onEmailChange] = useInput('');
    const [password, onPasswordChange] = useInput('');
    const [confirmPassword, onConfirmPasswordChange] = useInput('');

    const [loading, startLoading, stopLoading] = useLoading(false);
    const [notification, showNotification, hideNotification] = useNotification();

    const navigate = useNavigate();
    const { t } = useLanguage();

    const handleSubmit = async (event) => {
        event.preventDefault();

        if (password !== confirmPassword) {
            showNotification(t.passwordMismatch, 'error');
            return;
        }

        startLoading();

        try {
            const { error } = await register({ name, email, password });

            if (!error) {
                showNotification(t.registerSuccess, 'success');
                setTimeout(() => {
                    navigate('/login');
                }, 1500);
            } else {
                showNotification(t.registerFailed, 'error');
            }
        } catch (error) {
            showNotification(t.registerError, 'error');
        } finally {
            stopLoading();
        }
    };

    return (
        <div className="auth-page">
            <div className="auth-container">
                <div className="auth-header">
                    <FaUserPlus className="auth-icon" />
                    <h2>{t.registerTitle}</h2>
                </div>

                <form onSubmit={handleSubmit} className="auth-form">
                    <div className="form-group">
                        <div className="input-with-icon">
                            <FaUser className="input-icon" />
                            <input
                                type="text"
                                placeholder={t.name}
                                value={name}
                                onChange={onNameChange}
                                required
                                className="form-input"
                                disabled={loading}
                            />
                        </div>
                    </div>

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

                    <div className="form-group">
                        <div className="input-with-icon">
                            <FaLock className="input-icon" />
                            <input
                                type="password"
                                placeholder={t.confirmPassword}
                                value={confirmPassword}
                                onChange={onConfirmPasswordChange}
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
                        {loading ? t.loading : t.register}
                    </button>
                </form>

                <div className="auth-footer">
                    <p>
                        {t.haveAccount}
                        <Link to="/login" className="auth-link">
                            {t.loginHere}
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

export default RegisterPage;