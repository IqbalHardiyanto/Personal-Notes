import { Link } from 'react-router-dom';
import DeleteButton from './DeleteButton';
import ArchiveButton from './ArchiveButton';
import { formatDate } from '../utils/validation';
import { useLanguage } from '../contexts/LanguageContext';

function NoteItem({ id, title, body, createdAt, archived, onDelete, onArchive, onUnarchive }) {
    const { t } = useLanguage();
    const formattedDate = formatDate(createdAt);
    const truncatedBody = body.length > 100 ? `${body.substring(0, 100)}...` : body;

    return (
        <div className="note-item">
            <div className="note-item__content">
                <Link to={`/notes/${id}`} className="note-item__link">
                    <h3 className="note-item__title">{title}</h3>
                    <p className="note-item__date">{formattedDate}</p>
                    <div
                        className="note-item__body"
                        dangerouslySetInnerHTML={{ __html: truncatedBody.replace(/\n/g, '<br/>') }}
                    />
                </Link>
                <div className="note-item__action">
                    <DeleteButton id={id} onDelete={onDelete} />
                    {archived ? (
                        <ArchiveButton
                            id={id}
                            onUnarchive={onUnarchive}
                            isArchived={true}
                        />
                    ) : (
                        <ArchiveButton
                            id={id}
                            onArchive={onArchive}
                            isArchived={false}
                        />
                    )}
                </div>
            </div>
        </div>
    );
}

export default NoteItem;