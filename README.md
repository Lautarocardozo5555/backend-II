# Plataforma de Eventos e Inscripciones

## Descripción
Este proyecto es una API REST para una plataforma de eventos e inscripciones desarrollada con Node.js, Express, MongoDB y Mongoose.

Forma parte de la Pre-Entrega 4 del curso Backend II. En esta etapa se refactorizó el sistema de autenticación incorporando Passport.js para centralizar y estandarizar las estrategias de autenticación.

La API continúa utilizando JWT y Cookies HTTP-Only, manteniendo el mismo contrato externo de la entrega anterior, pero ahora toda la autenticación se encuentra organizada mediante estrategias Passport.

Actualmente se implementan las estrategias:

Register
Login
Current
La arquitectura quedó preparada para incorporar futuras estrategias de autenticación externas como:

Google OAuth
GitHub OAuth
Facebook OAuth
sin necesidad de modificar app.js.
## Tecnologías utilizadas
Node.js
Express
MongoDB
Mongoose
Passport.js
passport-local
passport-jwt
JSON Web Token (JWT)
cookie-parser
bcrypt
dotenv
ES Modules

## Instalación
1. Clonar el repositorio:
   ```bash
   git clone https://github.com/usuario/proyecto-eventos.git
   cd proyecto-eventos
2. Instalar dependencias:
npm install 
3. Configurar variables de entorno:
Crear un archivo .env en la raíz del proyecto basándose en .env.example.

## Variables de entorno
Archivo .env.example incluido en el repo:
PORT= (puerto donde corre la aplicacion)
NODE_ENV= (entorno de ejecución)
MONGO_URL= (URL de conexion a MongoDB)
JWT_SECRET= (clave utilizada para firmar jwt) 
JWT_EXPIRES_IN= (tiempo de vida de token)

# Ejecución:
Para iniciar el servidor en modo desarrollo con nodemon:
npm run dev
O en modo produccion: 
node src/server.js

# Estructura de carpetas
src/
├── app.js                 
├── server.js              
├── config/                
│   └── database.js
    └── passport.config.js
├── routes/                
│   ├── events.router.js
│   └── sessions.router.js
├── controllers/          
│   ├── events.controller.js
│   └── sessions.controller.js
├── services/              
│   └── sessions.service.js
├── repositories/         
│   └── users.repository.js
├── dao/                   
│   └── users.dao.js
├── models/                
│   ├── User.js
│   └── Event.js
    └── Session.js
├── middlewares/     
    └── passportAuth.middleware.js   
└── utils/                 
    └── hash.js
    └── jwt.js

## Estrategia passport implementadas
Register:
Responsable del registro de nuevos usuarios.

Validaciones implementadas:

Campos obligatorios.
Normalización de email.
Validación de formato de email.
Contraseña mínima de 8 caracteres.
Verificación de email duplicado.
Hash de contraseña con bcrypt.
Asignación automática del rol user.

Login:
Responsable de autenticar usuarios.

Validaciones implementadas:

Verificación de email.
Verificación de contraseña.
Comparación segura mediante bcrypt.
Importante: la estrategia no genera JWT.

La creación del token y la cookie HTTP-Only se realiza en el controller.

Current:
Responsable de autenticar usuarios mediante JWT.

Funciones:

Leer JWT desde la cookie currentUser.
Validar la firma del token.
Exponer el usuario autenticado en req.user.
Proteger la ruta /api/sessions/current.

## Flujo de autenticación
Register
    ↓
Login
    ↓
Generación de JWT
    ↓
Cookie HTTP-Only currentUser
    ↓
GET /current
    ↓
Passport valida el token
    ↓
Usuario disponible en req.user
    ↓
Logout
    ↓
Cookie eliminada

# Endpoints disponibles:
GET /api/health
Verifica que el servidor esté funcionando.

Response
{
  "status": "ok",
  "message": "Servidor activo"
}

POST /api/sessions/register
Registro de usuarios.

Body
{
  "first_name": "Ana",
  "last_name": "Pérez",
  "email": "ana@mail.com",
  "password": "12345678"
}
Response 201
{
  "status": "success",
  "message": "Usuario registrado exitosamente",
  "payload": {
    "id": "...",
    "first_name": "Ana",
    "last_name": "Pérez",
    "email": "ana@mail.com",
    "role": "user"
  }
}
Response 409
{
  "status": "error",
  "message": "El usuario ya existe"
}

POST /api/sessions/login
Body
{
  "email": "ana@mail.com",
  "password": "12345678"
}
Response 200
Cookie HTTP-Only:

currentUser
{
  "status": "success",
  "message": "Usuario logueado exitosamente"
}
Response 401
{
  "status": "error",
  "message": "Credenciales inválidas"
}

GET /api/sessions/current
Ruta protegida mediante Passport.

Response 200
{
  "status": "success",
  "payload": {
    "id": "...",
    "email": "ana@mail.com",
    "role": "user"
  }
}
Response 401
{
  "status": "error",
  "message": "No autorizado"
}

POST /api/sessions/logout
Elimina la cookie currentUser.

Response 200
{
  "status": "success",
  "message": "Usuario deslogueado exitosamente"
}

## Casos probados
-Registro exitoso

-Registro con email duplicado

-Registro con email inválido

-Registro con contraseña menor a 8 caracteres

-Login exitoso

-Login con credenciales inválidas

-Obtención de usuario actual mediante JWT válido

-Acceso a /current sin token

-Acceso a /current con token manipulado

-Logout exitoso

-Verificación de acceso a /current luego del logout

## Seguridad implementada
Seguridad implementada
Contraseñas almacenadas mediante bcrypt.
JWT firmado mediante clave secreta.
Cookies HTTP-Only.
Verificación de duplicados.
Normalización de emails.
Validación de formato de email.
Validación de longitud mínima de contraseña.
Password nunca expuesta en respuestas.
Estrategias Passport centralizadas.
# Notas
.env se encuentra excluido mediante .gitignore.
node_modules se encuentra excluido del repositorio.
La autenticación fue centralizada utilizando Passport.js.
La generación del JWT se realiza en el controller y no dentro de Passport.
La aplicación queda preparada para futuras integraciones con Google OAuth, GitHub OAuth u otros proveedores externos.
Se mantuvo el contrato externo de la API respecto a la Pre-Entrega 3.