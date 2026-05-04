const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const generarToken = (id) =>
  jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '7d' });

// POST /api/auth/register
exports.register = async (req, res) => {
  try {
    const { nombre, email, password, rol } = req.body;
    const existe = await User.findOne({ email });
    if (existe) return res.status(400).json({ message: 'Email ya registrado' });

    const hash = await bcrypt.hash(password, 10);
    const user = await User.create({ nombre, email, password: hash, rol: rol || 'lector' });

    res.status(201).json({
      _id: user._id, nombre: user.nombre,
      email: user.email, rol: user.rol,
      token: generarToken(user._id)
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// POST /api/auth/login
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(401).json({ message: 'Credenciales inválidas' });

    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(401).json({ message: 'Credenciales inválidas' });

    res.json({
      _id: user._id, nombre: user.nombre,
      email: user.email, rol: user.rol,
      token: generarToken(user._id)
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};