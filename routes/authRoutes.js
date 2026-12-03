
const express = require('express')
const router = express.Router()

// aqui importo las funciones del controlador de autenticacion
const { registrarUsuario, iniciarSesion } = require('../controllers/authController')

// ruta para registrar un usuario
router.post('/registro', registrarUsuario)

// ruta para iniciar sesion
router.post('/login', iniciarSesion)

module.exports = router
