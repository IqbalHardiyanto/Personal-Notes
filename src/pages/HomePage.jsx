import { useSearchParams } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import useNotes from '../hooks/useNotes';
import useNotification from '../hooks/useNotification';
import NoteList from '../components/NoteList';
import SearchBar from '../components/SearchBar';
import LoadingSpinner from '../components/Loading';
import Notification from '../components/Notification';

function HomePage() {
    const [searchParams] = useSearchParams();
    const searchKeyword = searchParams.get('search') || '';
    const [notification, showNotification, hideNotification] = useNotification();
    const { t } = useLanguage();

    const {
        activeNotes,
        loading,
        error,
        archiveNote,
        deleteNote
    } = useNotes();

    const filteredNotes = activeNotes.filter((note) =>
        note.title.toLowerCase().includes(searchKeyword.toLowerCase())
    );

    const handleDelete = async (id) => {
        const result = await deleteNote(id);
        if (result.success) {
            showNotification(t.noteDeleted, 'success');
        } else {
            showNotification(t.deleteFailed, 'error');
        }
    };

    const handleArchive = async (id) => {
        const result = await archiveNote(id);
        if (result.success) {
            showNotification(t.noteArchived, 'success');
        } else {
            showNotification(t.archiveFailed, 'error');
        }
    };

    if (loading) {
        return <LoadingSpinner />;
    }

    if (error) {
        return (
            <div className="home-page">
                <h2>{t.activeNotes}</h2>
                <div className="error-message">
                    <p>{error}</p>
                    <button onClick={() => window.location.reload()} className="btn btn-primary">
                        {t.retry || 'Try Again'}
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="home-page">
            <h2>{t.activeNotes}</h2>
            <SearchBar />
            <NoteList
                notes={filteredNotes}
                onDelete={handleDelete}
                onArchive={handleArchive}
            />
            <Notification
                notification={notification}
                onClose={hideNotification}
            />
        </div>
    );
}

export default HomePage;