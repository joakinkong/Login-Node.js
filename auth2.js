// middleware/auth.js
// -----------------------------------------------------------------------------
// Middleware para proteger rutas. Espera un header:
//     Authorization: Bearer <token>
// Si el token es válido, deja pasar el request y cuelga los datos del usuario
// en req.user. Si falta o es inválido/expiró, corta con 401.
// -----------------------------------------------------------------------------

const jwt = require('jsonwebtoken');
const { jwtSecret } = require('../config');

function authenticate(req, res, next) {
  const header = req.headers.authorization || '';

  // El formato esperado es "Bearer <token>". Separamos y validamos.
  const [scheme, token] = header.split(' ');

  if (scheme !== 'Bearer' || !token) {
    return res.status(401).json({ error: 'Falta el token de autenticación.' });
  }

  try {
    // verify lanza si el token está mal firmado o vencido.
    const payload = jwt.verify(token, jwtSecret);
    // Guardamos lo que pusimos en el payload al firmar (ver routes/auth.js).
    req.user = { id: payload.sub, email: payload.email };
    next();
  } catch (err) {
    return res.status(401).json({ error: 'Token inválido o expirado.' });
  }
}

module.exports = authenticate;
