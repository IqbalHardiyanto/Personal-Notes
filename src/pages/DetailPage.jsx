import { useParams, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { getNote, deleteNote, archiveNote, unarchiveNote } from '../utils/network-data';
import { useLanguage } from '../contexts/LanguageContext';
import DeleteButton from '../components/DeleteButton';
import ArchiveButton from '../components/ArchiveButton';
import { formatDate } from '../utils/validation';
import LoadingSpinner from '../components/Loading';

function DetailPage() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [note, setNote] = useState(null);
    const [loading, setLoading] = useState(true);
    const { t } = useLanguage();

    useEffect(() => {
        async function fetchNote() {
            const { error, data } = await getNote(id);
            if (!error) {
                setNote(data);
            }
            setLoading(false);
        }

        fetchNote();
    }, [id]);

    if (loading) {
        return <LoadingSpinner />;
    }

    if (!note) {
        return (
            <div className="detail-page">
                <div className="not-found">
                    <h2>{t.noteNotFound || 'Catatan tidak ditemukan'}</h2>
                    <button onClick={() => navigate(-1)} className="btn btn-primary">
                        {t.back}
                    </button>
                </div>
            </div>
        );
    }

    const handleDelete = async (id) => {
        await deleteNote(id);
        navigate(-1); // Kembali ke halaman sebelumnya
    };

    const handleArchive = async (id) => {
        await archiveNote(id);
        navigate(-1); // Kembali ke halaman sebelumnya
    };

    const handleUnarchive = async (id) => {
        await unarchiveNote(id);
        navigate(-1); // Kembali ke halaman sebelumnya
    };

    return (
        <div className="detail-page">
            <article className="note-detail">
                <header className="note-detail__header">
                    <h1 className="note-detail__title">{note.title}</h1>
                    <div className="note-detail__meta">
                        <time className="note-detail__date">
                            {t.createdAt}: {formatDate(note.createdAt)}
                        </time>
                        <span className={`note-detail__status ${note.archived ? 'archived' : 'active'}`}>
                            {t.status}: {note.archived ? t.archived : t.active}
                        </span>
                    </div>
                </header>

                <div
                    className="note-detail__body"
                    dangerouslySetInnerHTML={{ __html: note.body.replace(/\n/g, '<br/>') }}
                />

                <div className="note-detail__actions">
                    <DeleteButton id={note.id} onDelete={handleDelete} />
                    {note.archived ? (
                        <ArchiveButton
                            id={note.id}
                            onUnarchive={handleUnarchive}
                            isArchived={true}
                        />
                    ) : (
                        <ArchiveButton
                            id={note.id}
                            onArchive={handleArchive}
                            isArchived={false}
                        />
                    )}
                    <button
                        onClick={() => navigate(-1)} // Kembali ke halaman sebelumnya
                        className="btn btn-secondary"
                    >
                        {t.back}
                    </button>
                </div>
            </article>
        </div>
    );
}

export default DetailPage;