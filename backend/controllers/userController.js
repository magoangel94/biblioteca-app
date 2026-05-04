const User    = require('../models/User');
const bcrypt  = require('bcryptjs');

exports.getUsers    = async (req, res) => {
  const users = await User.find().select('-password');
  res.json(users);
};

exports.updateUser  = async (req, res) => {
  try {
    const { nombre, email, rol, activo, password } = req.body;
    const update = { nombre, email, rol, activo };
    if (password) update.password = await bcrypt.hash(password, 10);
    const user = await User.findByIdAndUpdate(req.params.id, update, { new: true }).select('-password');
    res.json(user);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

exports.deleteUser  = async (req, res) => {
  await User.findByIdAndDelete(req.params.id);
  res.json({ message: 'Usuario eliminado' });
};