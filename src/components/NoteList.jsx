import React from 'react';
import NoteItem from './NoteItem.jsx';

function NoteList({ notes, onDelete, onArchive, onUnarchive }) {
    if (notes.length === 0) {
        return (
            <div className="notes-list-empty">
                <p>Tidak ada catatan</p>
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