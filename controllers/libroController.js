const Libro = require('../models/Libro');

// Obtener todos los libros
const obtenerLibros = async (req, res) => {
  try {
    const libros = await Libro.find();
    res.json(libros);
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al obtener libros', error: error.message });
  }
};

// Obtener un libro por ID
const obtenerLibro = async (req, res) => {
  try {
    const libro = await Libro.findById(req.params.id);
    if (!libro) return res.status(404).json({ mensaje: 'Libro no encontrado' });
    res.json(libro);
  } catch (error) {
    res.status(500).json({ mensaje: 'Error', error: error.message });
  }
};

// Crear un libro
const crearLibro = async (req, res) => {
  try {
    const libro = new Libro(req.body);
    await libro.save();
    res.status(201).json({ mensaje: 'Libro creado', libro });
  } catch (error) {
    res.status(400).json({ mensaje: 'Error al crear libro', error: error.message });
  }
};

// Actualizar un libro
const actualizarLibro = async (req, res) => {
  try {
    const libro = await Libro.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!libro) return res.status(404).json({ mensaje: 'Libro no encontrado' });
    res.json({ mensaje: 'Libro actualizado', libro });
  } catch (error) {
    res.status(400).json({ mensaje: 'Error al actualizar', error: error.message });
  }
};

// Eliminar un libro
const eliminarLibro = async (req, res) => {
  try {
    const libro = await Libro.findByIdAndDelete(req.params.id);
    if (!libro) return res.status(404).json({ mensaje: 'Libro no encontrado' });
    res.json({ mensaje: 'Libro eliminado' });
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al eliminar', error: error.message });
  }
};

// Buscar libros por título o autor
const buscarLibros = async (req, res) => {
  try {
    const { q } = req.query;
    const libros = await Libro.find({
      $or: [
        { titulo: { $regex: q, $options: 'i' } },
        { autor: { $regex: q, $options: 'i' } }
      ]
    });
    res.json(libros);
  } catch (error) {
    res.status(500).json({ mensaje: 'Error en búsqueda', error: error.message });
  }
};

module.exports = {
  obtenerLibros,
  obtenerLibro,
  crearLibro,
  actualizarLibro,
  eliminarLibro,
  buscarLibros
};