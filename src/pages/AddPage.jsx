import React from 'react';
import { useNavigate } from 'react-router-dom';
import { addNote } from '../utils/local-data.js';
import NoteForm from '../components/NoteForm.jsx';

function AddPage() {
    const navigate = useNavigate();

    function handleAddNote({ title, body }) {
        addNote({ title, body });
        navigate('/');
    }

    return (
        <div className="add-page">
            <h2>Tambah Catatan Baru</h2>
            <NoteForm onSubmit={handleAddNote} />
        </div>
    );
}

export default AddPage;