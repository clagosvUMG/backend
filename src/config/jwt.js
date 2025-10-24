require('dotenv').config();
module.exports = {
  secret: process.env.JWT_SECRET,
  expiresIn: process.env.JWT_EXP || '15m',
  refreshSecret: process.env.JWT_REFRESH_SECRET,
  refreshExpiresIn: process.env.JWT_REFRESH_EXP || '7d'
};
