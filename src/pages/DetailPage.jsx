import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getNote, deleteNote, archiveNote, unarchiveNote } from '../utils/local-data.js';
import DeleteButton from '../components/DeleteButton.jsx';
import ArchiveButton from '../components/ArchiveButton.jsx';
import { formatDate } from '../utils/validation.js';

function DetailPage() {
    const { id } = useParams();
    const navigate = useNavigate();
    const note = getNote(id);

    if (!note) {
        return (
            <div className="detail-page">
                <div className="not-found">
                    <h2>Catatan tidak ditemukan</h2>
                    <button onClick={function () { navigate('/'); }} className="btn btn-primary">
                        Kembali ke Beranda
                    </button>
                </div>
            </div>
        );
    }

    function handleDelete(id) {
        deleteNote(id);
        navigate('/');
    }

    function handleArchive(id) {
        archiveNote(id);
        navigate('/');
    }

    function handleUnarchive(id) {
        unarchiveNote(id);
        navigate('/');
    }

    return (
        <div className="detail-page">
            <article className="note-detail">
                <header className="note-detail__header">
                    <h1 className="note-detail__title">{note.title}</h1>
                    <div className="note-detail__meta">
                        <time className="note-detail__date">
                            {formatDate(note.createdAt)}
                        </time>
                        <span className={`note-detail__status ${note.archived ? 'archived' : 'active'}`}>
                            {note.archived ? 'Diarsipkan' : 'Aktif'}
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
                        onClick={function () { navigate('/'); }}
                        className="btn btn-secondary"
                    >
                        Kembali
                    </button>
                </div>
            </article>
        </div>
    );
}

export default DetailPage;