const API_BASE = '/api'; // proxy will forward to server in development

export async function fetchNotes() {
    const res = await fetch(`${API_BASE}/notes`);
    return await res.json();
}

export async function createNote(payload) {
    const res = await fetch(`${API_BASE}/notes`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
    });
    return await res.json();
}

export async function updateNote(id, payload) {
    const res = await fetch(`${API_BASE}/notes/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
    });
    return await res.json();
}

export async function deleteNote(id) {
    const res = await fetch(`${API_BASE}/notes/${id}`, { method: 'DELETE' });
    return await res.json();
}
