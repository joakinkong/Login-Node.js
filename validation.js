// utils/validation.js
// -----------------------------------------------------------------------------
// Validaciones de entrada. Las dejamos como funciones puras y sin dependencias
// para que sean fáciles de testear y de reutilizar. Si más adelante querés algo
// más robusto, acá es donde enchufarías zod o express-validator.
// -----------------------------------------------------------------------------

const { passwordMinLength } = require('../config');

// Regex de email "lo suficientemente buena": exige algo@algo.algo sin espacios.
// No intenta cumplir el RFC entero (eso es un pozo sin fondo); valida el formato
// típico que cubre el 99% de los casos reales.
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function isValidEmail(email) {
  return typeof email === 'string' && EMAIL_REGEX.test(email.trim());
}

function isValidPassword(password) {
  return typeof password === 'string' && password.length >= passwordMinLength;
}

// Valida el cuerpo de un registro completo. Devuelve { valid, errors }, donde
// errors es un array de mensajes legibles. Reunir todos los errores de una en
// vez de cortar en el primero le ahorra idas y vueltas a quien consume la API.
function validateRegister(body) {
  const errors = [];
  const { email, password } = body || {};

  if (!email) {
    errors.push('El campo email es obligatorio.');
  } else if (!isValidEmail(email)) {
    errors.push('El email no tiene un formato válido.');
  }

  if (!password) {
    errors.push('El campo password es obligatorio.');
  } else if (!isValidPassword(password)) {
    errors.push(`La contraseña debe tener al menos ${passwordMinLength} caracteres.`);
  }

  return { valid: errors.length === 0, errors };
}

module.exports = { isValidEmail, isValidPassword, validateRegister };
