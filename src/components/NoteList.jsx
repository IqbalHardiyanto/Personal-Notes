import { useLanguage } from '../contexts/LanguageContext';
import NoteItem from './NoteItem.jsx';

function NoteList({ notes, onDelete, onArchive, onUnarchive }) {
    const { t } = useLanguage();

    if (notes.length === 0) {
        return (
            <div className="notes-list-empty">
                <p>{t.noNotes}</p>
            </div>
        );
    }

    return (
        <div className="notes-list">
            {notes.map(function (note) {
                return (
                    <NoteItem
                        key={note.id}
                        {...note}
                        onDelete={onDelete}
                        onArchive={onArchive}
                        onUnarchive={onUnarchive}
                    />
                );
            })}
        </div>
    );
}

export default NoteList;