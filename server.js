// server.js
// -----------------------------------------------------------------------------
// Punto de entrada. Importa la app ya configurada y la pone a escuchar.
// Separarlo de app.js permite importar la app en tests sin abrir un puerto.
// -----------------------------------------------------------------------------

const app = require('./app');
const { port } = require('./config');

app.listen(port, () => {
  console.log(`Server escuchando en http://localhost:${port}`);
});
