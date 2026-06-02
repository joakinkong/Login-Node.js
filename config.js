// config.js
// -----------------------------------------------------------------------------
// Centraliza la lectura de variables de entorno y valida que las críticas
// existan ANTES de que el server arranque. Si falta algo importante (el
// JWT_SECRET), preferimos que la app explote acá y no a mitad de un request.
// -----------------------------------------------------------------------------

require('dotenv').config();

// JWT_SECRET es obligatorio: sin él no podemos firmar ni verificar tokens.
// No le ponemos un valor por defecto a propósito, para no dejar un secret
// débil hardcodeado.
if (!process.env.JWT_SECRET) {
  throw new Error(
    'Falta JWT_SECRET en las variables de entorno. Copiá .env.example a .env y completalo.'
  );
}

const config = {
  port: parseInt(process.env.PORT, 10) || 3000,
  jwtSecret: process.env.JWT_SECRET,
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || '1h',
  bcryptRounds: parseInt(process.env.BCRYPT_ROUNDS, 10) || 12,
  passwordMinLength: parseInt(process.env.PASSWORD_MIN_LENGTH, 10) || 8,
};

module.exports = config;
