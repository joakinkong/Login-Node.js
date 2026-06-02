// store/userStore.js
// -----------------------------------------------------------------------------
// Capa de datos de usuarios. Hoy guarda todo en memoria (un array), así la app
// corre sin necesidad de levantar una base de datos.
//
// PARA PRODUCCIÓN: reemplazá la implementación de estas dos funciones por
// consultas a tu DB real (Postgres, Mongo, lo que uses). El resto del código
// (rutas, middleware) no necesita enterarse del cambio mientras respetes la
// misma interfaz: findByEmail(email) y create({ email, passwordHash }).
//
// Ojo: al ser en memoria, los usuarios se pierden cada vez que reiniciás el
// proceso. Es a propósito; es solo para desarrollo/demo.
// -----------------------------------------------------------------------------

// "Tabla" de usuarios en memoria.
const users = [];

// Contador simple para simular IDs autoincrementales.
let nextId = 1;

// Busca un usuario por email. Devuelve el objeto completo (incluye el hash)
// o undefined si no existe. El email se compara siempre en minúsculas para
// que "Juan@x.com" y "juan@x.com" sean el mismo usuario.
function findByEmail(email) {
  const normalized = email.trim().toLowerCase();
  return users.find((u) => u.email === normalized);
}

// Crea y guarda un usuario nuevo. Recibe el email y el hash ya calculado
// (este store nunca ve la contraseña en texto plano). Devuelve el usuario
// creado.
function create({ email, passwordHash }) {
  const user = {
    id: nextId++,
    email: email.trim().toLowerCase(),
    passwordHash,
    createdAt: new Date().toISOString(),
  };
  users.push(user);
  return user;
}

module.exports = { findByEmail, create };
