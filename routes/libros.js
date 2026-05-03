const express = require('express');
const router = express.Router();
const {
  obtenerLibros,
  obtenerLibro,
  crearLibro,
  actualizarLibro,
  eliminarLibro,
  buscarLibros
} = require('../controllers/libroController');

router.get('/buscar', buscarLibros);
router.get('/', obtenerLibros);
router.get('/:id', obtenerLibro);
router.post('/', crearLibro);
router.put('/:id', actualizarLibro);
router.delete('/:id', eliminarLibro);

module.exports = router;