import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FaHome, FaArchive, FaPlus, FaBars, FaTimes } from 'react-icons/fa';
import { useState, useEffect } from 'react';

function Navigation() {
    const location = useLocation();
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    function toggleMenu() {
        setIsMenuOpen(!isMenuOpen);
    }

    function closeMenu() {
        setIsMenuOpen(false);
    }

    // Effect untuk mengontrol scroll body ketika menu terbuka
    useEffect(() => {
        if (isMenuOpen) {
            document.body.classList.add('menu-open');
        } else {
            document.body.classList.remove('menu-open');
        }

        return () => {
            document.body.classList.remove('menu-open');
        };
    }, [isMenuOpen]);

    // Close menu ketika route berubah
    useEffect(() => {
        closeMenu();
    }, [location]);

    return (
        <nav className="navigation">
            <div className="nav-container">
                <div className="nav-brand">
                    <h1>NotesApp</h1>
                </div>

                {/* Hamburger Menu Button */}
                <button
                    className="hamburger-btn"
                    onClick={toggleMenu}
                    aria-label="Toggle menu"
                    aria-expanded={isMenuOpen}
                >
                    {isMenuOpen ? <FaTimes /> : <FaBars />}
                </button>

                {/* Navigation Links */}
                <div className={`nav-links ${isMenuOpen ? 'nav-links--open' : ''}`}>
                    <Link
                        to="/"
                        className={location.pathname === '/' ? 'nav-link active' : 'nav-link'}
                        onClick={closeMenu}
                    >
                        <FaHome className="nav-icon" />
                        <span>Home</span>
                    </Link>
                    <Link
                        to="/archives"
                        className={location.pathname === '/archives' ? 'nav-link active' : 'nav-link'}
                        onClick={closeMenu}
                    >
                        <FaArchive className="nav-icon" />
                        <span>Archives</span>
                    </Link>
                    <Link
                        to="/notes/new"
                        className={location.pathname === '/notes/new' ? 'nav-link active' : 'nav-link'}
                        onClick={closeMenu}
                    >
                        <FaPlus className="nav-icon" />
                        <span>Add Note</span>
                    </Link>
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