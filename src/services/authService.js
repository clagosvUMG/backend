const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const userModel = require('../models/userModel');
const jwtConfig = require('../config/jwt');

async function registerUser({ name, email, password, role = 'cliente' }) {
  const existing = await userModel.findByEmail(email);
  if (existing) throw new Error('El correo ya está registrado');

  const hash = await bcrypt.hash(password, 10);
  const user = await userModel.createUser({ name, email, password_hash: hash, role });
  return { id: user.id, message: 'Usuario registrado con éxito' };
}

async function loginUser({ email, password }) {
  const user = await userModel.findByEmail(email);
  if (!user) throw new Error('Credenciales incorrectas');

  const valid = await bcrypt.compare(password, user.password_hash);
  if (!valid) throw new Error('Credenciales incorrectas');

  const payload = { id: user.id, role: user.role };
  const token = jwt.sign(payload, jwtConfig.secret, { expiresIn: jwtConfig.expiresIn });
  const refreshToken = jwt.sign({ id: user.id }, jwtConfig.refreshSecret, { expiresIn: jwtConfig.refreshExpiresIn });

  return {
    token,
    refreshToken,
    user: { id: user.id, name: user.name, email: user.email, role: user.role }
  };
}

module.exports = { registerUser, loginUser };
