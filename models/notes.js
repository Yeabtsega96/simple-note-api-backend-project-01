const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const noteSchema = new Schema({
  title: {
    type: String,
    require: true,
    trim: true,
    maxLength: [50, 'title can not be more than 50 characters']
  },
  contents: {
    type: String,
    trim: true,
    default: '',
    maxLength: [500, 'the note can note be more than 500 characters']
  }
}, { timestamps: true});

const Note = mongoose.model('Note', noteSchema);
module.exports = Note;