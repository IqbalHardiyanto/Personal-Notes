import React from 'react';
import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { getActiveNotes, deleteNote, archiveNote } from '../utils/local-data.js';
import NoteList from '../components/NoteList.jsx';
import SearchBar from '../components/SearchBar.jsx';

function HomePage() {
    const [notes, setNotes] = useState([]);
    const [searchParams] = useSearchParams();
    const searchKeyword = searchParams.get('search') || '';

    useEffect(function () {
        const activeNotes = getActiveNotes();
        setNotes(activeNotes);
    }, []);

    const filteredNotes = notes.filter(function (note) {
        return note.title.toLowerCase().includes(searchKeyword.toLowerCase());
    });

    function handleDelete(id) {
        deleteNote(id);
        setNotes(getActiveNotes());
    }

    function handleArchive(id) {
        archiveNote(id);
        setNotes(getActiveNotes());
    }

    return (
        <div className="home-page">
            <h2>Catatan Aktif</h2>
            <SearchBar />
            <NoteList
                notes={filteredNotes}
                onDelete={handleDelete}
                onArchive={handleArchive}
            />
        </div>
    );
}

export default HomePage;