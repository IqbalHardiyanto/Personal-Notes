import { useSearchParams } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import useNotes from '../hooks/useNotes';
import useNotification from '../hooks/useNotification';
import NoteList from '../components/NoteList';
import SearchBar from '../components/SearchBar';
import LoadingSpinner from '../components/Loading';
import Notification from '../components/Notification';

function ArchivePage() {
    const [searchParams] = useSearchParams();
    const searchKeyword = searchParams.get('search') || '';
    const [notification, showNotification, hideNotification] = useNotification();
    const { t } = useLanguage();

    const {
        archivedNotes,
        loading,
        unarchiveNote,
        deleteNote
    } = useNotes();

    const filteredNotes = archivedNotes.filter((note) =>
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

    const handleUnarchive = async (id) => {
        const result = await unarchiveNote(id);
        if (result.success) {
            showNotification(t.noteUnarchived, 'success');
        } else {
            showNotification(t.unarchiveFailed, 'error');
        }
    };

    if (loading) {
        return <LoadingSpinner />;
    }

    if (filteredNotes.length === 0 && !searchKeyword) {
        return (
            <div className="archive-page">
                <h2>{t.archivedNotes}</h2>
                <SearchBar />
                <div className="notes-list-empty">
                    <p>{t.emptyArchive}</p>
                </div>
            </div>
        );
    }

    return (
        <div className="archive-page">
            <h2>{t.archivedNotes}</h2>
            <SearchBar />
            <NoteList
                notes={filteredNotes}
                onDelete={handleDelete}
                onUnarchive={handleUnarchive}
            />
            <Notification
                notification={notification}
                onClose={hideNotification}
            />
        </div>
    );
}

export default ArchivePage;