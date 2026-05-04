const mongoose = require('mongoose');

const bookSchema = new mongoose.Schema({
  titulo:       { type: String, required: true, trim: true },
  autor:        { type: String, required: true },
  isbn:         { type: String, unique: true, sparse: true },
  categoria:    { type: String },
  descripcion:  { type: String },
  cantidad:     { type: Number, default: 1 },
  disponible:   { type: Boolean, default: true },
  imagen:       { type: String, default: '' }
}, { timestamps: true });

module.exports = mongoose.model('Book', bookSchema);