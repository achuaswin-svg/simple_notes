import React, { useState, useEffect } from 'react';

export default function NoteForm({ onSave, editing }) {
    const [title, setTitle] = useState('');
    const [content, setContent] = useState('');

    useEffect(() => {
        if (editing) {
            setTitle(editing.title || '');
            setContent(editing.content || '');
        } else {
            setTitle('');
            setContent('');
        }
    }, [editing]);

    function submit(e) {
        e.preventDefault();
        if (!title.trim()) return alert('Title required');
        onSave({ title: title.trim(), content });
        setTitle('');
        setContent('');
    }

    return (
        <form onSubmit={submit} style={{ marginBottom: 20 }}>
            <input
                placeholder="Title"
                value={title}
                onChange={e => setTitle(e.target.value)}
                style={{ padding: 8, width: '100%', marginBottom: 8 }}
            />
            <textarea
                placeholder="Content"
                value={content}
                onChange={e => setContent(e.target.value)}
                rows={4}
                style={{ padding: 8, width: '100%', marginBottom: 8 }}
            />
            <button type="submit">{editing ? 'Update' : 'Add'} Note</button>
        </form>
    );
}
