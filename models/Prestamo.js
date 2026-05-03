const mongoose = require('mongoose');

const prestamoSchema = new mongoose.Schema({
  libro: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Libro',
    required: true
  },
  usuario: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Usuario',
    required: true
  },
  fechaPrestamo: {
    type: Date,
    default: Date.now
  },
  fechaDevolucion: {
    type: Date,
    required: true
  },
  fechaDevueltaReal: {
    type: Date
  },
  estado: {
    type: String,
    enum: ['activo', 'devuelto', 'vencido'],
    default: 'activo'
  },
  observaciones: {
    type: String
  }
}, { timestamps: true });

module.exports = mongoose.model('Prestamo', prestamoSchema);