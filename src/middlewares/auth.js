const jwt = require('jsonwebtoken');
const jwtConfig = require('../config/jwt');
require('dotenv').config();

module.exports = function (req, res, next) {
  const authHeader = req.headers.authorization;
  if (!authHeader) return res.status(401).json({message:'No token provided'});

  const parts = authHeader.split(' ');
  if (parts.length !== 2) return res.status(401).json({message:'Token error'});

  const [scheme, token] = parts;
  if (!/^Bearer$/i.test(scheme)) return res.status(401).json({message:'Token malformado'});

  jwt.verify(token, jwtConfig.secret, (err, decoded) => {
    if (err) return res.status(401).json({message:'Token inválido'});
    req.user = { id: decoded.id, role: decoded.role };
    next();
  });
};
