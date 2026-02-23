const Note = require('../models/notes');


const getAllNotes = async (req, res) => {
  try { 
    const notes = await Note.find({});
    res.status(200).json({ notes });
    if(notes.length === 0) {
      return res.status(200).json({ message: 'No notes found, create one'});
    }
  } catch (error) {
    res.status(500).json({ message: error});
  }
}

const createNote = async (req, res) => {
  try {
    const { title, content } = req.body;
    if(!title.trim() === "" || !title) {
       return res.status(400).json({
        message: "Title is required"
       });
    }
    const note = await Note.create({ title, content});
    res.status(201).json({ note });
  } catch (error) {
    res.status(400).json({ message: error});
  }
}

const getSingleNote = async (req, res) => {
  try {
    const noteId = req.params.id;
    const note = await Note.findById(noteId);
    if(!note) {
      return res.status(404).json({ message: `Note Found!`});
    }
    res.status(200).json({ note })
  } catch (error) {
    res.status(500).json({ message: error});
  }
}

const updateNote = async (req, res) => {
  try {
    const noteId = req.params.id;
    const { title, content } = req.body;
    if(!title || title.trim() === "") {
      return res.status(400).json({ message: "Title is required"});
    }
    const note = await Note.findOneAndUpdate({ _id: noteId}, {title, content}, {runValidators: true});
    if(!note) {
      return res.status(404).json({ message: `Note Found!`});
    }
    await res.status(200).json({ note, message: "success - updated a note" });
  } catch (error) {
    res.status(500).json({ message: error});
  }
}

const deleteNote = async (req, res) => {
  try {
    const noteId = req.params.id;
    const note = await Note.findOneAndDelete({ _id: noteId });
    if(!note) {
      return res.status(404).json({ message: `Note Found!`});
    }
    res.status(200).json({ note });
  } catch (error) {
    res.status(500).json({ message: error});
  }
}
 
module.exports = {
  getAllNotes,
  createNote,
  getSingleNote,
  updateNote,
  deleteNote
}