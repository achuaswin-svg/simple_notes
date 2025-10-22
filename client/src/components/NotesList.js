import React from 'react';

export default function NotesList({ notes, onEdit, onDelete }) {
    if (!notes || notes.length === 0) return <p>No notes yet.</p>;

    return (
        <div>
            {notes.map(note => (
                <div key={note._id} style={{
                    border: '1px solid #ddd', padding: 12, marginBottom: 10, borderRadius: 6
                }}>
                    <h3 style={{ margin: '0 0 6px 0' }}>{note.title}</h3>
                    <p style={{ margin: '0 0 8px 0' }}>{note.content}</p>
                    <small>{new Date(note.createdAt).toLocaleString()}</small>
                    <div style={{ marginTop: 8 }}>
                        <button onClick={() => onEdit(note)} style={{ marginRight: 8 }}>Edit</button>
                        <button onClick={() => {
                            if (window.confirm('Delete this note?')) onDelete(note._id);
                        }}>Delete</button>
                    </div>
                </div>
            ))}
        </div>
    );
}
