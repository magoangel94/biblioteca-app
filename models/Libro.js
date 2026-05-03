const mongoose = require('mongoose');

const libroSchema = new mongoose.Schema({
  titulo: {
    type: String,
    required: true,
    trim: true
  },
  autor: {
    type: String,
    required: true,
    trim: true
  },
  isbn: {
    type: String,
    unique: true,
    sparse: true
  },
  categoria: {
    type: String,
    enum: ['Novela', 'Ciencia', 'Historia', 'Tecnología', 'Infantil', 'Otro'],
    default: 'Otro'
  },
  stock: {
    type: Number,
    default: 1,
    min: 0
  },
  disponible: {
    type: Boolean,
    default: true
  }
}, { timestamps: true });

module.exports = mongoose.model('Libro', libroSchema);