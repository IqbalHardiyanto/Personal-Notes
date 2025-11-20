import { Link, useNavigate } from 'react-router-dom';
import { FaHome, FaExclamationTriangle, FaArrowLeft } from 'react-icons/fa';
import { useLanguage } from '../contexts/LanguageContext';

function NotFoundPage() {
    const navigate = useNavigate();
    const { t } = useLanguage();

    return (
        <div className="not-found-page">
            <div className="not-found-content">
                <FaExclamationTriangle className="not-found-icon" />
                <h1>404</h1>
                <h2>{t.pageNotFound || 'Halaman Tidak Ditemukan'}</h2>
                <p>{t.pageNotFoundDescription || 'Maaf, halaman yang Anda cari tidak ada.'}</p>
                <div className="not-found-actions">
                    <button onClick={() => navigate(-1)} className="btn btn-primary">
                        <FaArrowLeft /> {t.back}
                    </button>
                    <Link to="/" className="btn btn-secondary">
                        <FaHome /> {t.home}
                    </Link>
                </div>
            </div>
        </div>
    );
}

export default NotFoundPage;