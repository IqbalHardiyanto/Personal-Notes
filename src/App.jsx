import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './contexts/ThemeContext';
import { LanguageProvider } from './contexts/LanguageContext';
import { AuthProvider } from './contexts/AuthContext';
import Navigation from './components/Navigation';
import HomePage from './pages/HomePage';
import DetailPage from './pages/DetailPage';
import AddPage from './pages/AddPage';
import ArchivePage from './pages/ArchivePage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import NotFoundPage from './pages/NotFoundPage';
import ProtectedRoute from './components/ProtectedRoute';
import UnauthenticatedRoute from './components/UnauthenticatedRoute';
import './styles/style.css';

function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <AuthProvider>
          <Router>
            <div className="app">
              <Navigation />
              <main className="main-content">
                <div className="container">
                  <Routes>
                    {/* Public Routes - Hanya bisa diakses jika belum login */}
                    <Route path="/login" element={
                      <UnauthenticatedRoute>
                        <LoginPage />
                      </UnauthenticatedRoute>
                    } />
                    <Route path="/register" element={
                      <UnauthenticatedRoute>
                        <RegisterPage />
                      </UnauthenticatedRoute>
                    } />

                    {/* Protected Routes - Hanya bisa diakses jika sudah login */}
                    <Route path="/" element={
                      <ProtectedRoute>
                        <HomePage />
                      </ProtectedRoute>
                    } />
                    <Route path="/archives" element={
                      <ProtectedRoute>
                        <ArchivePage />
                      </ProtectedRoute>
                    } />
                    <Route path="/notes/new" element={
                      <ProtectedRoute>
                        <AddPage />
                      </ProtectedRoute>
                    } />
                    <Route path="/notes/:id" element={
                      <ProtectedRoute>
                        <DetailPage />
                      </ProtectedRoute>
                    } />

                    {/* 404 Page */}
                    <Route path="*" element={<NotFoundPage />} />
                  </Routes>
                </div>
              </main>
            </div>
          </Router>
        </AuthProvider>
      </LanguageProvider>
    </ThemeProvider>
  );
}

export default App;