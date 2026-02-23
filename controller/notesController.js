const Note = require("../models/notes");

const getAllNotes = async (req, res) => {
  try {
    const notes = await Note.find({});
    if (notes.length === 0) {
      return res.status(200).json({ message: "No notes found, create one" });
    }
    res.status(200).json({ notes });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const createNote = async (req, res) => {
  try {
    const { title, content } = req.body;
    if (title.trim() === "" || !title) {
      return res.status(400).json({
        message: "Title is required",
      });
    }
    const note = await Note.create({ title, content });
    res.status(201).json({ note });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const getSingleNote = async (req, res) => {
  try {
    const noteId = req.params.id;
    const note = await Note.findById(noteId);
    if (!note) {
      return res.status(404).json({ message: `Note not Found!` });
    }
    res.status(200).json({ note });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateNote = async (req, res) => {
  try {
    const noteId = req.params.id;
    const { title, content } = req.body;
    if (!title || title.trim() === "") {
      return res.status(400).json({ message: "Title is required" });
    }
    const note = await Note.findByIdAndUpdate(
      noteId,
      { title: title.trim(), content },
      { new: true, runValidators: true },
    );
    if (!note) {
      return res.status(404).json({ message: `Note not Found!` });
    }
    await res.status(200).json({ message: "Note updated successfully", note });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const deleteNote = async (req, res) => {
  try {
    const noteId = req.params.id;
    const note = await Note.findByIdAndDelete(noteId);
    if (!note) {
      return res.status(404).json({ message: `Note not Found!` });
    }
    res.status(200).json({ message: 'Note deleted successfully', note });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getAllNotes,
  createNote,
  getSingleNote,
  updateNote,
  deleteNote,
};
