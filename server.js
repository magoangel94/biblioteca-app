const express = require('express');
const mongoose = require('mongoose');
require('dotenv').config();

const { verificarToken } = require('./middleware/auth');

const app = express();
app.use(express.json());
app.use(express.static('public'));

// Rutas públicas (no requieren login)
app.use('/api/auth', require('./routes/auth'));

// Rutas protegidas (requieren token)
app.use('/api/libros',    verificarToken, require('./routes/libros'));
app.use('/api/usuarios',  verificarToken, require('./routes/usuarios'));
app.use('/api/prestamos', verificarToken, require('./routes/prestamos'));

app.get('/', (req, res) => {
  res.sendFile(__dirname + '/public/login.html');
});

mongoose.connect(process.env.MONGODB_URI)
  .then(() => {
    console.log('✅ Conectado a MongoDB Atlas');
    app.listen(process.env.PORT, () => {
      console.log(`🚀 Servidor corriendo en http://localhost:${process.env.PORT}`);
    });
  })
  .catch((error) => {
    console.error('❌ Error al conectar:', error.message);
  });