const Note = require('../models/notes');


const getAllNotes = async (req, res) => {
  try {
    await res.status(200).json({ message: 'all notes here'});
  } catch (error) {
    res.status(500).json({ message: error});
  }
}

const createNote = async (req, res) => {
  try {
    await res.status(200).json({ message: 'create a note'});
  } catch (error) {
    res.status(500).json({ message: error});
  }
}

const getSingleNote = async (req, res) => {
  try {
    await res.status(200).json({ message: 'get a single note'});
  } catch (error) {
    res.status(500).json({ message: error});
  }
}

const updateNote = async (req, res) => {
  try {
    await res.status(200).json({ message: 'update a note with id'});
  } catch (error) {
    res.status(500).json({ message: error});
  }
}

const deleteNote = async (req, res) => {
  try {
    await res.status(200).json({ message: 'delete a note with id'});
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