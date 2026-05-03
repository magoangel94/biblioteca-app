const Usuario = require('../models/Usuario');
const jwt = require('jsonwebtoken');

// Registrar usuario
const registro = async (req, res) => {
    try {
       console.log('📦 Datos recibidos:', req.body);
    const { nombre, cedula, email, password, telefono, rol } = req.body;

    const existeEmail = await Usuario.findOne({ email });
    if (existeEmail) {
      return res.status(400).json({ mensaje: 'El email ya está registrado' });
    }

    const existeCedula = await Usuario.findOne({ cedula });
    if (existeCedula) {
      return res.status(400).json({ mensaje: 'La cédula ya está registrada' });
    }

    const usuario = new Usuario({ nombre, cedula, email, password, telefono, rol });
    await usuario.save();

    const token = jwt.sign(
      { id: usuario._id, rol: usuario.rol },
      process.env.JWT_SECRET,
      { expiresIn: '8h' }
    );

    res.status(201).json({
      mensaje: 'Usuario registrado exitosamente',
      token,
      usuario: {
        id: usuario._id,
        nombre: usuario.nombre,
        email: usuario.email,
        rol: usuario.rol
      }
    });
  } catch (error) {
    res.status(400).json({ mensaje: 'Error al registrar', error: error.message });
  }
};

// Iniciar sesión
const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const usuario = await Usuario.findOne({ email });
    if (!usuario) {
      return res.status(401).json({ mensaje: 'Email o contraseña incorrectos' });
    }

    const passwordCorrecta = await usuario.verificarPassword(password);
    if (!passwordCorrecta) {
      return res.status(401).json({ mensaje: 'Email o contraseña incorrectos' });
    }

    const token = jwt.sign(
      { id: usuario._id, rol: usuario.rol },
      process.env.JWT_SECRET,
      { expiresIn: '8h' }
    );

    res.json({
      mensaje: 'Login exitoso',
      token,
      usuario: {
        id: usuario._id,
        nombre: usuario.nombre,
        email: usuario.email,
        rol: usuario.rol
      }
    });
  } catch (error) {
    res.status(500).json({ mensaje: 'Error en login', error: error.message });
  }
};

// Obtener perfil del usuario logueado
const perfil = async (req, res) => {
  try {
    const usuario = await Usuario.findById(req.usuario.id).select('-password');
    res.json(usuario);
  } catch (error) {
    res.status(500).json({ mensaje: 'Error', error: error.message });
  }
};

module.exports = { registro, login, perfil };