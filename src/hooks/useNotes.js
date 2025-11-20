import { useState, useEffect } from 'react';
import {
    getActiveNotes,
    getArchivedNotes,
    addNote,
    archiveNote,
    unarchiveNote,
    deleteNote
} from '../utils/network-data';

function useNotes() {
    const [activeNotes, setActiveNotes] = useState([]);
    const [archivedNotes, setArchivedNotes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const fetchNotes = async () => {
        setLoading(true);
        setError(null);
        try {
            const [activeResult, archivedResult] = await Promise.all([
                getActiveNotes(),
                getArchivedNotes()
            ]);

            if (!activeResult.error) {
                setActiveNotes(activeResult.data || []);
            } else {
                setError('Failed to fetch active notes');
            }

            if (!archivedResult.error) {
                setArchivedNotes(archivedResult.data || []);
            } else {
                setError('Failed to fetch archived notes');
            }
        } catch (error) {
            console.error('Error fetching notes:', error);
            setError('An error occurred while fetching notes');
        } finally {
            setLoading(false);
        }
    };

    const handleAddNote = async (noteData) => {
        try {
            const result = await addNote(noteData);
            if (!result.error) {
                await fetchNotes();
                return { success: true };
            }
            return { success: false, error: result.error };
        } catch (error) {
            console.error('Error adding note:', error);
            return { success: false, error: error.message };
        }
    };

    const handleArchiveNote = async (id) => {
        try {
            const result = await archiveNote(id);
            if (!result.error) {
                await fetchNotes();
                return { success: true };
            }
            return { success: false, error: result.error };
        } catch (error) {
            console.error('Error archiving note:', error);
            return { success: false, error: error.message };
        }
    };

    const handleUnarchiveNote = async (id) => {
        try {
            const result = await unarchiveNote(id);
            if (!result.error) {
                await fetchNotes();
                return { success: true };
            }
            return { success: false, error: result.error };
        } catch (error) {
            console.error('Error unarchiving note:', error);
            return { success: false, error: error.message };
        }
    };

    const handleDeleteNote = async (id) => {
        try {
            const result = await deleteNote(id);
            if (!result.error) {
                await fetchNotes();
                return { success: true };
            }
            return { success: false, error: result.error };
        } catch (error) {
            console.error('Error deleting note:', error);
            return { success: false, error: error.message };
        }
    };

    useEffect(() => {
        fetchNotes();
    }, []);

    return {
        activeNotes,
        archivedNotes,
        loading,
        error,
        refreshNotes: fetchNotes,
        addNote: handleAddNote,
        archiveNote: handleArchiveNote,
        unarchiveNote: handleUnarchiveNote,
        deleteNote: handleDeleteNote
    };
}

export default useNotes;