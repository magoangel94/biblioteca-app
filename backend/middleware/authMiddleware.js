const jwt = require('jsonwebtoken');
const User = require('../models/User');

// Verifica que el token sea válido
const protect = async (req, res, next) => {
  let token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ message: 'No autorizado, sin token' });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = await User.findById(decoded.id).select('-password');
    next();
  } catch {
    res.status(401).json({ message: 'Token inválido' });
  }
};

// Verifica que sea bibliotecario
const soloBibliotecario = (req, res, next) => {
  if (req.user?.rol === 'bibliotecario') return next();
  res.status(403).json({ message: 'Acceso solo para bibliotecarios' });
};

module.exports = { protect, soloBibliotecario };