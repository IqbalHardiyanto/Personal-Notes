import React from 'react';
import { Link } from 'react-router-dom';
import { FaHome, FaExclamationTriangle } from 'react-icons/fa';

function NotFoundPage() {
    return (
        <div className="not-found-page">
            <div className="not-found-content">
                <FaExclamationTriangle className="not-found-icon" />
                <h1>404</h1>
                <h2>Halaman Tidak Ditemukan</h2>
                <p>Maaf, halaman yang Anda cari tidak ada.</p>
                <Link to="/" className="btn btn-primary">
                    <FaHome /> Kembali ke Beranda
                </Link>
            </div>
        </div>
    );
}

export default NotFoundPage;