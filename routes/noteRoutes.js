const express = require('express');
const { getAllNotes, getSingleNote, createNote, updateNote, deleteNote } = require('../controller/notesController');
const router = express.Router();



router.route('/').get(getAllNotes).post(createNote);
router.route('/:id').get(getSingleNote).patch(updateNote).delete(deleteNote);

module.exports = router;

// get   api/notes         -- get all notes
// post  api/notes         -- create a note
// get   api/notes/:id     -- get a single note
// put/patch api/notes/:id -- update a note
// delete api/notes/:id    -- delete a note