// routes/auth.js
// -----------------------------------------------------------------------------
// Rutas de autenticación:
//   POST /auth/register  -> crea un usuario nuevo
//   POST /auth/login     -> valida credenciales y devuelve un JWT
//   GET  /auth/me        -> ruta protegida de ejemplo (requiere token)
//
// Reglas que se respetan en todo el archivo:
//   - Las contraseñas se hashean con bcrypt antes de guardar.
//   - Nunca se devuelve el hash ni la contraseña en las respuestas.
//   - Los códigos de estado reflejan el tipo de error (400/401/409).
// -----------------------------------------------------------------------------

const express = require('express');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

const userStore = require('../store/userStore');
const { validateRegister } = require('../utils/validation');
const authenticate = require('../middleware/auth');
const { bcryptRounds, jwtSecret, jwtExpiresIn } = require('../config');

const router = express.Router();

// Helper: arma la versión "pública" de un usuario, sin datos sensibles.
// Cualquier respuesta que incluya al usuario pasa por acá, así nos aseguramos
// de no filtrar el passwordHash por descuido.
function publicUser(user) {
  return { id: user.id, email: user.email, createdAt: user.createdAt };
}

// --- Registro -----------------------------------------------------------------
router.post('/register', async (req, res, next) => {
  try {
    // 1) Validar formato y presencia de los campos.
    const { valid, errors } = validateRegister(req.body);
    if (!valid) {
      return res.status(400).json({ errors });
    }

    const { email, password } = req.body;

    // 2) Verificar que el email no esté ya registrado -> 409 Conflict.
    if (userStore.findByEmail(email)) {
      return res.status(409).json({ error: 'Ya existe un usuario con ese email.' });
    }

    // 3) Hashear la contraseña. bcrypt.hash ya genera y embebe el salt.
    const passwordHash = await bcrypt.hash(password, bcryptRounds);

    // 4) Guardar y responder 201. Nunca devolvemos el hash.
    const user = userStore.create({ email, passwordHash });
    return res.status(201).json({ user: publicUser(user) });
  } catch (err) {
    // Cualquier error inesperado va al manejador central (app.js).
    next(err);
  }
});

// --- Login --------------------------------------------------------------------
router.post('/login', async (req, res, next) => {
  try {
    const { email, password } = req.body || {};

    // Validación mínima de presencia. No reusamos validateRegister porque acá
    // no nos importa el largo de la pass; solo que vengan los dos campos.
    if (!email || !password) {
      return res.status(400).json({ error: 'Email y password son obligatorios.' });
    }

    const user = userStore.findByEmail(email);

    // Si no existe el usuario O la contraseña no coincide, devolvemos el MISMO
    // mensaje genérico con 401. Distinguir entre "email no existe" y "pass
    // incorrecta" le regalaría a un atacante info para enumerar usuarios.
    const passwordOk = user
      ? await bcrypt.compare(password, user.passwordHash)
      : false;

    if (!user || !passwordOk) {
      return res.status(401).json({ error: 'Credenciales inválidas.' });
    }

    // Credenciales OK: firmamos el token. En el payload va lo justo y necesario
    // para identificar al usuario; nunca metas datos sensibles acá, porque el
    // contenido de un JWT es legible por cualquiera (va firmado, no cifrado).
    const token = jwt.sign(
      { sub: user.id, email: user.email },
      jwtSecret,
      { expiresIn: jwtExpiresIn }
    );

    return res.status(200).json({ token, user: publicUser(user) });
  } catch (err) {
    next(err);
  }
});

// --- Ruta protegida de ejemplo ------------------------------------------------
// Solo se llega acá si el middleware authenticate valida el token. Devuelve los
// datos del usuario logueado a partir de lo que vino en el token.
router.get('/me', authenticate, (req, res) => {
  return res.status(200).json({ user: req.user });
});

module.exports = router;
