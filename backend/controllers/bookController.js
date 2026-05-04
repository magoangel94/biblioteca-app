const Book = require('../models/Book');

exports.getBooks    = async (req, res) => {
  const books = await Book.find();
  res.json(books);
};

exports.getBook     = async (req, res) => {
  const book = await Book.findById(req.params.id);
  if (!book) return res.status(404).json({ message: 'Libro no encontrado' });
  res.json(book);
};

exports.createBook  = async (req, res) => {
  try {
    const book = await Book.create(req.body);
    res.status(201).json(book);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

exports.updateBook  = async (req, res) => {
  try {
    const book = await Book.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(book);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

exports.deleteBook  = async (req, res) => {
  await Book.findByIdAndDelete(req.params.id);
  res.json({ message: 'Libro eliminado' });
};

exports.toggleDisponibilidad = async (req, res) => {
  const book = await Book.findById(req.params.id);
  if (!book) return res.status(404).json({ message: 'No encontrado' });
  book.disponible = !book.disponible;
  await book.save();
  res.json(book);
};