  const jwt = require('jsonwebtoken');

  const verificarToken = (req, res, next) => {
    const token = req.headers['authorization']?.split(' ')[1];

    if (!token) {
      return res.status(401).json({ mensaje: 'Acceso denegado. Token requerido.' });
    }

    try {
      const verificado = jwt.verify(token, process.env.JWT_SECRET);
      req.usuario = verificado;
      next();
    } catch (error) {
      res.status(401).json({ mensaje: 'Token inválido o expirado' });
    }
  };

  const soloAdmin = (req, res, next) => {
    if (req.usuario.rol !== 'bibliotecario') {
      return res.status(403).json({ mensaje: 'Acceso solo para bibliotecarios' });
    }
    next();
  };

  module.exports = { verificarToken, soloAdmin };