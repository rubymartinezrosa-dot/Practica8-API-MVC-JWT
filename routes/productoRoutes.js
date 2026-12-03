
const express = require('express')
const router = express.Router()

// aqui importo las funciones del controlador de productos
const {
    obtenerProductos,  obtenerProducto,
    crearProducto, actualizarProducto,
    eliminarProducto
} = require('../controllers/productoController')

// aqui importo el middleware que verifica el token
const verificarToken = require('../middlewares/auth')

// rutas publicas para consultar productos
router.get('/', obtenerProductos)
router.get('/:id', obtenerProducto)

// estas rutas necesitan un token valido para funcionar
router.post('/', verificarToken, crearProducto)
router.put('/:id', verificarToken, actualizarProducto)
router.delete('/:id', verificarToken, eliminarProducto)

module.exports = router
