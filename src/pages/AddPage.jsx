import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import useNotes from '../hooks/useNotes';
import useNotification from '../hooks/useNotification';
import NoteForm from '../components/NoteForm';
import Notification from '../components/Notification';

function AddPage() {
    const navigate = useNavigate();
    const { t } = useLanguage();
    const [notification, showNotification, hideNotification] = useNotification();
    const { addNote } = useNotes();

    const handleAddNote = async (noteData) => {
        const result = await addNote(noteData);

        if (result.success) {
            showNotification(t.noteAdded, 'success');
            setTimeout(() => {
                navigate('/');
            }, 1500);
        } else {
            showNotification(t.noteAddFailed || 'Failed to add note', 'error');
        }
    };

    return (
        <div className="add-page">
            <h2>{t.addNote}</h2>
            <NoteForm onSubmit={handleAddNote} />
            <Notification
                notification={notification}
                onClose={hideNotification}
            />
        </div>
    );
}

export default AddPage;