import { createContext, useState, useContext, useEffect } from 'react';

const ThemeContext = createContext();

function ThemeProvider({ children }) {
    const [theme, setTheme] = useState(() => {
        // Load theme dari local storage, default 'light'
        const savedTheme = localStorage.getItem('notesapp-theme');
        return savedTheme || 'light';
    });

    useEffect(() => {
        // Simpan tema ke local storage
        localStorage.setItem('notesapp-theme', theme);
        // Terapkan tema ke root element
        document.documentElement.setAttribute('data-theme', theme);
    }, [theme]);

    const toggleTheme = () => {
        setTheme((prevTheme) => (prevTheme === 'light' ? 'dark' : 'light'));
    };

    return (
        <ThemeContext.Provider value={{ theme, toggleTheme }}>
            {children}
        </ThemeContext.Provider>
    );
}

function useTheme() {
    const context = useContext(ThemeContext);
    if (!context) {
        throw new Error('useTheme must be used within a ThemeProvider');
    }
    return context;
}

export { ThemeProvider, useTheme };