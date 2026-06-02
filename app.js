// app.js
// -----------------------------------------------------------------------------
// Arma la aplicación Express: middlewares globales, rutas, y los manejadores
// de 404 y de errores. Se exporta la app (sin levantar el server) para que sea
// fácil de testear; el listen vive aparte en server.js.
// -----------------------------------------------------------------------------

const path = require('path');
const express = require('express');
const authRoutes = require('./routes/auth');

const app = express();

// Parsea automáticamente los bodies JSON entrantes a req.body.
app.use(express.json());

// Sirve la página de prueba (public/index.html) desde el mismo origin que la
// API. Al compartir origin con /auth, el navegador no dispara CORS. Si no
// querés la página de prueba en producción, borrá esta línea y la carpeta public/.
app.use(express.static(path.join(__dirname, '..', 'public')));

// Healthcheck simple, útil para chequear que el server está arriba.
app.get('/health', (req, res) => res.json({ status: 'ok' }));

// Todas las rutas de auth cuelgan de /auth.
app.use('/auth', authRoutes);

// 404: si ningún handler matcheó, caemos acá.
app.use((req, res) => {
  res.status(404).json({ error: 'Ruta no encontrada.' });
});

// Manejador de errores central. Cualquier next(err) de las rutas termina acá.
// Logueamos el detalle del lado del server, pero al cliente le devolvemos un
// mensaje genérico para no filtrar internals.
// eslint-disable-next-line no-unused-vars
app.use((err, req, res, next) => {
  console.error('Error no manejado:', err);
  res.status(500).json({ error: 'Error interno del servidor.' });
});

module.exports = app;
