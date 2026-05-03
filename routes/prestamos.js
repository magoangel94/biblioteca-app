const express = require('express');
const router = express.Router();
const {
  obtenerPrestamos,
  crearPrestamo,
  devolverLibro,
  prestamosActivos
} = require('../controllers/prestamoController');

router.get('/', obtenerPrestamos);
router.get('/activos', prestamosActivos);
router.post('/', crearPrestamo);
router.put('/devolver/:id', devolverLibro);

module.exports = router;