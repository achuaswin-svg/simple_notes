import React, { useEffect, useState } from 'react';
import { fetchNotes, createNote, updateNote, deleteNote } from './api';
import NotesList from './components/NotesList';
import NoteForm from './components/NoteForm';

function App() {
    const [notes, setNotes] = useState([]);
    const [editing, setEditing] = useState(null);

    async function load() {
        try {
            const data = await fetchNotes();
            setNotes(data);
        } catch (err) {
            console.error(err);
            alert('Failed to load notes');
        }
    }

    useEffect(() => { load(); }, []);

    async function handleSave(payload) {
        try {
            if (editing) {
                const updated = await updateNote(editing._id, payload);
                setNotes(prev => prev.map(n => n._id === updated._id ? updated : n));
                setEditing(null);
            } else {
                const created = await createNote(payload);
                setNotes(prev => [created, ...prev]);
            }
        } catch (err) {
            console.error(err);
            alert('Save failed');
        }
    }

    async function handleDelete(id) {
        try {
            await deleteNote(id);
            setNotes(prev => prev.filter(n => n._id !== id));
            if (editing && editing._id === id) setEditing(null);
        } catch (err) {
            console.error(err);
            alert('Delete failed');
        }
    }

    return (
        <div style={{ maxWidth: 720, margin: '40px auto', padding: '0 16px' }}>
            <h1>Simple Notes</h1>
            <NoteForm onSave={handleSave} editing={editing} />
            <NotesList notes={notes} onEdit={setEditing} onDelete={handleDelete} />
        </div>
    );
}

export default App;
