const express = require('express');
const router = express.Router();
const Note = require('../models/Note');

// GET /api/notes  -> list all notes
router.get('/', async (req, res) => {
    try {
        const notes = await Note.find().sort({ createdAt: -1 });
        res.json(notes);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// POST /api/notes -> create a note
router.post('/', async (req, res) => {
    try {
        const { title, content } = req.body;
        if (!title) return res.status(400).json({ error: 'Title required' });
        const newNote = new Note({ title, content });
        const saved = await newNote.save();
        res.status(201).json(saved);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// PUT /api/notes/:id -> update note
router.put('/:id', async (req, res) => {
    try {
        const updated = await Note.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!updated) return res.status(404).json({ error: 'Note not found' });
        res.json(updated);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// DELETE /api/notes/:id -> delete note
router.delete('/:id', async (req, res) => {
    try {
        const removed = await Note.findByIdAndDelete(req.params.id);
        if (!removed) return res.status(404).json({ error: 'Note not found' });
        res.json({ message: 'Deleted' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;
