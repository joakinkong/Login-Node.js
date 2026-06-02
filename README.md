# Login API — Node.js + Express + JWT

API REST de autenticación construida con Node.js y Express. Implementa registro de usuarios, login con contraseña hasheada y rutas protegidas con JSON Web Tokens.

## ¿Qué hace?

- Registro de usuarios con validación de email y contraseña
- Login que verifica credenciales y devuelve un JWT firmado
- Ruta protegida de ejemplo (`GET /auth/me`) que requiere token válido
- Contraseñas hasheadas con **bcrypt** (nunca se guardan en texto plano)
- Usuarios en memoria (sin base de datos, ideal para desarrollo y demo)

## Cómo correrlo

### 1. Instalar dependencias

```bash
npm install
```

### 2. Configurar variables de entorno

Copiá el archivo de ejemplo y completá los valores:

```bash
cp env.example .env
```

Editá `.env` y poné un JWT_SECRET largo y aleatorio. Podés generar uno así:

```bash
node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"
```

### 3. Iniciar el servidor

```bash
# Producción
npm start

# Desarrollo (recarga automática con --watch)
npm run dev
```

El server levanta en `http://localhost:3000` por defecto.

## Endpoints

| Método | Ruta             | Acceso     | Descripción                              |
|--------|------------------|------------|------------------------------------------|
| GET    | `/health`        | Público    | Chequea que el server esté arriba        |
| POST   | `/auth/register` | Público    | Crea un usuario nuevo                    |
| POST   | `/auth/login`    | Público    | Devuelve un JWT si las credenciales son válidas |
| GET    | `/auth/me`       | Protegido  | Devuelve los datos del usuario autenticado |

### Registro

```http
POST /auth/register
Content-Type: application/json

{
  "email": "usuario@ejemplo.com",
  "password": "mipassword123"
}
```

Respuesta exitosa (`201`):
```json
{
  "user": { "id": 1, "email": "usuario@ejemplo.com", "createdAt": "..." }
}
```

### Login

```http
POST /auth/login
Content-Type: application/json

{
  "email": "usuario@ejemplo.com",
  "password": "mipassword123"
}
```

Respuesta exitosa (`200`):
```json
{
  "token": "<jwt>",
  "user": { "id": 1, "email": "usuario@ejemplo.com", "createdAt": "..." }
}
```

### Ruta protegida

```http
GET /auth/me
Authorization: Bearer <token>
```

## Estructura de archivos

```
app 2/
├── server.js      # entrada: arranca el servidor
├── app.js         # configura Express, middlewares y rutas
├── auth.js        # rutas de autenticación (register, login, me)
├── auth2.js       # middleware JWT para proteger rutas
├── config.js      # lee y valida las variables de entorno
├── userStore.js   # capa de datos de usuarios (en memoria)
├── validation.js  # validaciones de email y contraseña
├── index.html     # página de prueba manual desde el navegador
├── env.example    # plantilla de variables de entorno
└── package.json
```

## Tecnologías

- [Node.js](https://nodejs.org/)
- [Express](https://expressjs.com/) — framework web
- [bcrypt](https://www.npmjs.com/package/bcrypt) — hashing de contraseñas
- [jsonwebtoken](https://www.npmjs.com/package/jsonwebtoken) — firma y verificación de JWT
- [dotenv](https://www.npmjs.com/package/dotenv) — carga de variables de entorno

## Notas

- Los usuarios se guardan **en memoria**: se pierden al reiniciar el servidor. Para producción, reemplazá `userStore.js` con una base de datos real.
- El `.env` está en el `.gitignore` y nunca debe subirse al repositorio.
