# Práctica 8 - API REST de productos con MVC y autenticación JWT

## Descripción

En esta práctica adapté la API REST de productos que había realizado anteriormente para organizar el proyecto utilizando la arquitectura MVC (Modelo, Vista y Controlador). También agregué un sistema de autenticación con JWT para proteger algunas rutas de la API.

Utilicé Mongoose para conectar el proyecto con MongoDB Atlas, bcryptjs para proteger las contraseñas de los usuarios y jsonwebtoken para generar y verificar los tokens de autenticación.

## Todo lo que utilicé:

- Node.js
- Express
- MongoDB Atlas
- Mongoose
- dotenv
- bcryptjs
- jsonwebtoken

## Cómo ejecutar

Primero, instalar las dependencias:

```bash
npm install
```

Luego, configurar el archivo `.env` con la conexión a MongoDB, el puerto y la clave secreta para JWT.

Finalmente, iniciar el servidor:

```bash
node app.js
```

El servidor corre en http://localhost:3000

## Endpoints

| Método | Ruta | Acceso |
|--------|------|--------|
| POST | /auth/registro | Público |
| POST | /auth/login | Público |
| GET | /productos | Público |
| GET | /productos/:id | Público |
| POST | /productos | Requiere token |
| PUT | /productos/:id | Requiere token |
| DELETE | /productos/:id | Requiere token |

## Funcionalidades que implementé

Registro: permite registrar usuarios nuevos, comprobando que se completen los campos obligatorios y que el correo no esté registrado anteriormente. Las contraseñas se guardan mediante un hash utilizando bcryptjs.

Login: permite iniciar sesión utilizando el correo y la contraseña. Si los datos son correctos, genera un token JWT con una duración de una hora.

GET: me permite consultar todos los productos guardados en MongoDB o buscar uno específico utilizando su id. Estas rutas son públicas.

POST: me permite registrar productos nuevos, comprobando que se completen todos los campos obligatorios. Para realizar esta operación es necesario tener un token válido.

PUT: me permite actualizar la información de un producto que ya existe en la base de datos. También requiere autenticación.

DELETE: me permite eliminar un producto utilizando su id y devuelve los datos del producto eliminado. Para realizar esta operación también se necesita un token válido.

## Organización del proyecto

Organicé el proyecto utilizando la arquitectura MVC, separando las responsabilidades en diferentes carpetas:

- models: contiene los modelos de Producto y Usuario.

- controllers: contiene las funciones para manejar las operaciones de productos y autenticación.

- routes: contiene las rutas de la API.

- middlewares: contiene el middleware encargado de verificar los tokens JWT.

- app.js:configura Express, conecta MongoDB y registra las rutas.