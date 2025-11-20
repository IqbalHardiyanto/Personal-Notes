import { Link, useLocation, useNavigate } from 'react-router-dom';
import { FaHome, FaArchive, FaPlus, FaBars, FaTimes, FaSun, FaMoon, FaGlobe, FaUser, FaSignOutAlt } from 'react-icons/fa';
import { useState, useEffect } from 'react';
import { useTheme } from '../contexts/ThemeContext';
import { useLanguage } from '../contexts/LanguageContext';
import { useAuth } from '../contexts/AuthContext';

function Navigation() {
    const location = useLocation();
    const navigate = useNavigate();
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const { theme, toggleTheme } = useTheme();
    const { language, toggleLanguage, t } = useLanguage();
    const { authUser, logoutUser } = useAuth();

    function toggleMenu() {
        setIsMenuOpen(!isMenuOpen);
    }

    function closeMenu() {
        setIsMenuOpen(false);
    }

    function handleLogout() {
        logoutUser();
        navigate('/login');
        closeMenu();
    }

    function handleThemeToggle() {
        toggleTheme();
    }

    function handleLanguageToggle() {
        toggleLanguage();
    }

    useEffect(function () {
        if (isMenuOpen) {
            document.body.classList.add('menu-open');
        } else {
            document.body.classList.remove('menu-open');
        }

        return function () {
            document.body.classList.remove('menu-open');
        };
    }, [isMenuOpen]);

    useEffect(function () {
        closeMenu();
    }, [location]);

    return (
        <nav className="navigation">
            <div className="nav-container">
                <div className="nav-brand">
                    {/* Tambahkan Link ke beranda pada brand */}
                    <Link to="/" style={{ textDecoration: 'none', color: 'inherit' }}>
                        <h1>{t.appName}</h1>
                    </Link>
                    {authUser && (
                        <span className="user-greeting">
                            {t.welcome}, {authUser.name}
                        </span>
                    )}
                </div>

                {/* Navigation Links - Untuk Desktop */}
                <div className="nav-links">
                    {authUser ? (
                        // Menu untuk user yang sudah login
                        <>
                            <Link
                                to="/"
                                className={location.pathname === '/' ? 'nav-link active' : 'nav-link'}
                                onClick={closeMenu}
                            >
                                <FaHome className="nav-icon" />
                                <span>{t.home}</span>
                            </Link>
                            <Link
                                to="/archives"
                                className={location.pathname === '/archives' ? 'nav-link active' : 'nav-link'}
                                onClick={closeMenu}
                            >
                                <FaArchive className="nav-icon" />
                                <span>{t.archives}</span>
                            </Link>
                            <Link
                                to="/notes/new"
                                className={location.pathname === '/notes/new' ? 'nav-link active' : 'nav-link'}
                                onClick={closeMenu}
                            >
                                <FaPlus className="nav-icon" />
                                <span>{t.addNote}</span>
                            </Link>
                        </>
                    ) : (
                        // Menu untuk guest (belum login)
                        <>
                            <Link
                                to="/login"
                                className={location.pathname === '/login' ? 'nav-link active' : 'nav-link'}
                                onClick={closeMenu}
                            >
                                <FaUser className="nav-icon" />
                                <span>{t.login}</span>
                            </Link>
                            <Link
                                to="/register"
                                className={location.pathname === '/register' ? 'nav-link active' : 'nav-link'}
                                onClick={closeMenu}
                            >
                                <FaUser className="nav-icon" />
                                <span>{t.register}</span>
                            </Link>
                        </>
                    )}
                </div>

                {/* Controls Section - Theme, Language, Logout untuk Desktop */}
                <div className="nav-controls">
                    {/* Theme Toggle */}
                    <button
                        className="nav-control-btn"
                        onClick={handleThemeToggle}
                        title={theme === 'light' ? t.darkTheme : t.lightTheme}
                    >
                        {theme === 'light' ? <FaMoon /> : <FaSun />}
                    </button>

                    {/* Language Toggle */}
                    <button
                        className="nav-control-btn"
                        onClick={handleLanguageToggle}
                        title={language === 'id' ? t.english : t.indonesian}
                    >
                        <FaGlobe />
                        <span className="language-code">{language === 'id' ? 'ID' : 'EN'}</span>
                    </button>

                    {/* Logout Button - Hanya untuk desktop dan jika user login */}
                    {authUser && (
                        <button
                            className="nav-control-btn nav-control-btn--logout"
                            onClick={handleLogout}
                            title={t.logout}
                        >
                            <FaSignOutAlt />
                        </button>
                    )}

                    {/* Hamburger Button - Untuk Mobile */}
                    <button
                        className="hamburger-btn"
                        onClick={toggleMenu}
                        aria-label="Toggle menu"
                        aria-expanded={isMenuOpen}
                    >
                        {isMenuOpen ? <FaTimes /> : <FaBars />}
                    </button>
                </div>

                {/* Mobile Menu - Navigation Links untuk Mobile */}
                <div className={`nav-links-mobile ${isMenuOpen ? 'nav-links-mobile--open' : ''}`}>
                    {authUser ? (
                        // Mobile menu untuk user yang sudah login
                        <>
                            <Link
                                to="/"
                                className={location.pathname === '/' ? 'nav-link active' : 'nav-link'}
                                onClick={closeMenu}
                            >
                                <FaHome className="nav-icon" />
                                <span>{t.home}</span>
                            </Link>
                            <Link
                                to="/archives"
                                className={location.pathname === '/archives' ? 'nav-link active' : 'nav-link'}
                                onClick={closeMenu}
                            >
                                <FaArchive className="nav-icon" />
                                <span>{t.archives}</span>
                            </Link>
                            <Link
                                to="/notes/new"
                                className={location.pathname === '/notes/new' ? 'nav-link active' : 'nav-link'}
                                onClick={closeMenu}
                            >
                                <FaPlus className="nav-icon" />
                                <span>{t.addNote}</span>
                            </Link>

                            {/* Mobile Controls dalam menu */}
                            <div className="nav-controls-mobile">
                                <button
                                    className="nav-control-btn"
                                    onClick={handleThemeToggle}
                                >
                                    {theme === 'light' ? <FaMoon /> : <FaSun />}
                                    <span>{theme === 'light' ? t.darkTheme : t.lightTheme}</span>
                                </button>
                                <button
                                    className="nav-control-btn"
                                    onClick={handleLanguageToggle}
                                >
                                    <FaGlobe />
                                    <span>{language === 'id' ? t.english : t.indonesian}</span>
                                </button>
                                <button
                                    className="nav-control-btn nav-control-btn--logout"
                                    onClick={handleLogout}
                                >
                                    <FaSignOutAlt />
                                    <span>{t.logout}</span>
                                </button>
                            </div>
                        </>
                    ) : (
                        // Mobile menu untuk guest (belum login)
                        <>
                            <Link
                                to="/login"
                                className={location.pathname === '/login' ? 'nav-link active' : 'nav-link'}
                                onClick={closeMenu}
                            >
                                <FaUser className="nav-icon" />
                                <span>{t.login}</span>
                            </Link>
                            <Link
                                to="/register"
                                className={location.pathname === '/register' ? 'nav-link active' : 'nav-link'}
                                onClick={closeMenu}
                            >
                                <FaUser className="nav-icon" />
                                <span>{t.register}</span>
                            </Link>
                        </>
                    )}
                </div>

                {/* Overlay untuk menutup menu ketika klik di luar */}
                {isMenuOpen && (
                    <div className="nav-overlay" onClick={closeMenu}></div>
                )}
            </div>
        </nav>
    );
}

export default Navigation;