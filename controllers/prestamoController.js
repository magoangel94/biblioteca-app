const Prestamo = require('../models/Prestamo');
const Libro = require('../models/Libro');

const obtenerPrestamos = async (req, res) => {
  try {
    const prestamos = await Prestamo.find()
      .populate('libro', 'titulo autor')
      .populate('usuario', 'nombre cedula');
    res.json(prestamos);
  } catch (error) {
    res.status(500).json({ mensaje: 'Error', error: error.message });
  }
};

const crearPrestamo = async (req, res) => {
  try {
    const libro = await Libro.findById(req.body.libro);
    if (!libro) return res.status(404).json({ mensaje: 'Libro no encontrado' });
    if (!libro.disponible) return res.status(400).json({ mensaje: 'Libro no disponible' });

    const prestamo = new Prestamo(req.body);
    await prestamo.save();

    // Marcar libro como no disponible
    libro.disponible = false;
    await libro.save();

    res.status(201).json({ mensaje: 'Préstamo registrado', prestamo });
  } catch (error) {
    res.status(400).json({ mensaje: 'Error al crear préstamo', error: error.message });
  }
};

const devolverLibro = async (req, res) => {
  try {
    const prestamo = await Prestamo.findById(req.params.id);
    if (!prestamo) return res.status(404).json({ mensaje: 'Préstamo no encontrado' });

    prestamo.estado = 'devuelto';
    prestamo.fechaDevueltaReal = new Date();
    await prestamo.save();

    // Marcar libro como disponible nuevamente
    await Libro.findByIdAndUpdate(prestamo.libro, { disponible: true });

    res.json({ mensaje: 'Libro devuelto exitosamente', prestamo });
  } catch (error) {
    res.status(500).json({ mensaje: 'Error', error: error.message });
  }
};

const prestamosActivos = async (req, res) => {
  try {
    const prestamos = await Prestamo.find({ estado: 'activo' })
      .populate('libro', 'titulo autor')
      .populate('usuario', 'nombre cedula');
    res.json(prestamos);
  } catch (error) {
    res.status(500).json({ mensaje: 'Error', error: error.message });
  }
};

module.exports = {
  obtenerPrestamos,
  crearPrestamo,
  devolverLibro,
  prestamosActivos
};