import { createContext, useState, useContext, useEffect } from 'react';

const LanguageContext = createContext();

const translations = {
    id: {
        appName: 'NotesApp',
        home: 'Beranda',
        archives: 'Arsip',
        addNote: 'Catatan',
        retry: 'Coba Lagi',
        alreadyLoggedIn: 'Anda sudah login!',
        logout: 'Keluar',
        login: 'Masuk',
        register: 'Daftar',
        activeNotes: 'Catatan Aktif',
        archivedNotes: 'Catatan Terarsip',
        noNotes: 'Tidak ada catatan',
        emptyArchive: 'Arsip kosong',
        searchPlaceholder: 'Cari catatan...',
        titlePlaceholder: 'Judul catatan...',
        bodyPlaceholder: 'Tulis isi catatan di sini...',
        save: 'Simpan',
        cancel: 'Batal',
        delete: 'Hapus',
        archive: 'Arsipkan',
        unarchive: 'Batalkan Arsip',
        back: 'Kembali',
        loading: 'Memuat...',
        noteAdded: 'Catatan berhasil ditambahkan!',
        noteArchived: 'Catatan berhasil diarsipkan!',
        noteUnarchived: 'Catatan berhasil dibatalkan arsip!',
        noteDeleted: 'Catatan berhasil dihapus!',
        noteNotFound: 'Catatan tidak ditemukan',
        loginTitle: 'Masuk ke NotesApp',
        registerTitle: 'Daftar ke NotesApp',
        name: 'Nama',
        email: 'Email',
        password: 'Password',
        confirmPassword: 'Konfirmasi Password',
        noAccount: 'Belum punya akun?',
        haveAccount: 'Sudah punya akun?',
        registerHere: 'Daftar di sini',
        loginHere: 'Masuk di sini',
        welcome: 'Selamat Datang',
        darkTheme: 'Tema Gelap',
        lightTheme: 'Tema Terang',
        indonesian: 'Bahasa Indonesia',
        english: 'Bahasa Inggris',
        loginSuccess: 'Login berhasil!',
        loginFailed: 'Login gagal!',
        loginError: 'Terjadi kesalahan saat login',
        registerSuccess: 'Registrasi berhasil!',
        registerFailed: 'Registrasi gagal!',
        registerError: 'Terjadi kesalahan saat registrasi',
        passwordMismatch: 'Password dan konfirmasi password tidak cocok',
        noteAddFailed: 'Gagal menambah catatan',
        noteAddError: 'Terjadi kesalahan saat menambah catatan',
        deleteFailed: 'Gagal menghapus catatan',
        archiveFailed: 'Gagal mengarsipkan catatan',
        unarchiveFailed: 'Gagal membatalkan arsip catatan',
        close: 'Tutup',
        deleteConfirmation: 'Apakah Anda yakin ingin menghapus catatan ini?',
        active: 'Aktif',
        archived: 'Diarsipkan',
        createdAt: 'Dibuat pada',
        status: 'Status',
        pageNotFound: 'Halaman Tidak Ditemukan',
        pageNotFoundDescription: 'Maaf, halaman yang Anda cari tidak ada.'
    },
    en: {
        appName: 'NotesApp',
        home: 'Home',
        archives: 'Archives',
        addNote: 'Add Note',
        alreadyLoggedIn: 'You are already logged in!',
        logout: 'Logout',
        login: 'Login',
        register: 'Register',
        retry: 'Try Again',
        activeNotes: 'Active Notes',
        archivedNotes: 'Archived Notes',
        noNotes: 'No notes',
        emptyArchive: 'Archive is empty',
        searchPlaceholder: 'Search notes...',
        titlePlaceholder: 'Note title...',
        bodyPlaceholder: 'Write note content here...',
        save: 'Save',
        cancel: 'Cancel',
        delete: 'Delete',
        archive: 'Archive',
        unarchive: 'Unarchive',
        back: 'Back',
        loading: 'Loading...',
        noteAdded: 'Note successfully added!',
        noteArchived: 'Note successfully archived!',
        noteUnarchived: 'Note successfully unarchived!',
        noteDeleted: 'Note successfully deleted!',
        noteNotFound: 'Note not found',
        loginTitle: 'Login to NotesApp',
        registerTitle: 'Register to NotesApp',
        name: 'Name',
        email: 'Email',
        password: 'Password',
        confirmPassword: 'Confirm Password',
        noAccount: 'Don\'t have an account?',
        haveAccount: 'Already have an account?',
        registerHere: 'Register here',
        loginHere: 'Login here',
        welcome: 'Welcome',
        darkTheme: 'Dark Theme',
        lightTheme: 'Light Theme',
        indonesian: 'Indonesian',
        english: 'English',
        loginSuccess: 'Login successful!',
        loginFailed: 'Login failed!',
        loginError: 'An error occurred during login',
        registerSuccess: 'Registration successful!',
        registerFailed: 'Registration failed!',
        registerError: 'An error occurred during registration',
        passwordMismatch: 'Password and confirmation do not match',
        noteAddFailed: 'Failed to add note',
        noteAddError: 'An error occurred while adding note',
        deleteFailed: 'Failed to delete note',
        archiveFailed: 'Failed to archive note',
        unarchiveFailed: 'Failed to unarchive note',
        close: 'Close',
        deleteConfirmation: 'Are you sure you want to delete this note?',
        active: 'Active',
        archived: 'Archived',
        createdAt: 'Created at',
        status: 'Status',
        pageNotFound: 'Page Not Found',
        pageNotFoundDescription: 'Sorry, the page you are looking for does not exist.',
    }
};

function LanguageProvider({ children }) {
    const [language, setLanguage] = useState(() => {
        // Load language dari local storage, default 'id'
        const savedLanguage = localStorage.getItem('notesapp-language');
        return savedLanguage || 'id';
    });

    useEffect(() => {
        // Simpan bahasa ke local storage
        localStorage.setItem('notesapp-language', language);
    }, [language]);

    const toggleLanguage = () => {
        setLanguage((prevLang) => (prevLang === 'id' ? 'en' : 'id'));
    };

    const t = translations[language];

    return (
        <LanguageContext.Provider value={{ language, toggleLanguage, t }}>
            {children}
        </LanguageContext.Provider>
    );
}

function useLanguage() {
    const context = useContext(LanguageContext);
    if (!context) {
        throw new Error('useLanguage must be used within a LanguageProvider');
    }
    return context;
}

export { LanguageProvider, useLanguage };