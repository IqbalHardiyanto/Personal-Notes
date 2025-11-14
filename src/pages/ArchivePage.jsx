import React from 'react';
import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { getArchivedNotes, deleteNote, unarchiveNote } from '../utils/local-data.js';
import NoteList from '../components/NoteList.jsx';
import SearchBar from '../components/SearchBar.jsx';

function ArchivePage() {
    const [notes, setNotes] = useState([]);
    const [searchParams] = useSearchParams();
    const searchKeyword = searchParams.get('search') || '';

    useEffect(function () {
        const archivedNotes = getArchivedNotes();
        setNotes(archivedNotes);
    }, []);

    const filteredNotes = notes.filter(function (note) {
        return note.title.toLowerCase().includes(searchKeyword.toLowerCase());
    });

    function handleDelete(id) {
        deleteNote(id);
        setNotes(getArchivedNotes());
    }

    function handleUnarchive(id) {
        unarchiveNote(id);
        setNotes(getArchivedNotes());
    }

    if (filteredNotes.length === 0 && !searchKeyword) {
        return (
            <div className="archive-page">
                <h2>Arsip Catatan</h2>
                <SearchBar />
                <div className="notes-list-empty">
                    <p>Tidak Ada Arsip</p>
                </div>
            </div>
        );
    }

    return (
        <div className="archive-page">
            <h2>Arsip Catatan</h2>
            <SearchBar />
            <NoteList
                notes={filteredNotes}
                onDelete={handleDelete}
                onUnarchive={handleUnarchive}
            />
        </div>
    );
}

export default ArchivePage;