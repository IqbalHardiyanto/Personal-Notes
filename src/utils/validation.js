import { useLanguage } from '../contexts/LanguageContext';

export function formatDate(dateString) {
    const options = {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    };

    return new Date(dateString).toLocaleDateString('id-ID', options);
}

export function validateNote({ title, body }) {
    const errors = {};

    if (!title.trim()) {
        errors.title = 'Judul tidak boleh kosong';
    }

    if (!body.trim()) {
        errors.body = 'Isi catatan tidak boleh kosong';
    }

    return errors;
}