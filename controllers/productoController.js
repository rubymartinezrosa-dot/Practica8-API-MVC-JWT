
const Producto = require('../models/Producto')

// GET - Listar todos los productos
const obtenerProductos = async (req, res) => {
    try {
        // aqui busco todos los productos que estan guardados en mongo
        const productos = await Producto.find()
        res.json(productos)

    } catch (error) {
        res.status(500).json({ mensaje: 'Error al obtener los productos' })
    }
}

// GET - Obtener un producto por id
const obtenerProducto = async (req, res) => {
    try {
        const producto = await Producto.findById(req.params.id)

        // compruebo si el producto existe
        if (!producto) {
            return res.status(404).json({ mensaje: 'No se encontro el producto que estabas buscando' })
        }

        res.json(producto)

    } catch (error) {
        // si el id tiene un formato incorrecto, respondo con un 400
        res.status(400).json({ mensaje: 'Id no valido' })
    }
}

// POST - Crear nuevo producto
const crearProducto = async (req, res) => {
    try {
        const { nombre, descripcion, precio } = req.body

        // aqui reviso que no falte ningun campo
        if (!nombre || !descripcion || precio === undefined || precio === null || precio === '') {
            return res.status(400).json({ mensaje: 'Debes completar todos los campos del producto' })
        }

        // aqui creo el producto y lo guardo directamente en mongo
        const nuevoProducto = await Producto.create({
            nombre, descripcion, precio: Number(precio)
        })

        res.status(201).json(nuevoProducto)

    } catch (error) {
        res.status(400).json({ mensaje: 'Error al crear el producto' })
    }
}

// PUT - Actualizar producto
const actualizarProducto = async (req, res) => {
    try {
        const id = req.params.id

        // primero busco el producto para comprobar si existe
        const productoExistente = await Producto.findById(id)

        // si no encuentro el producto respondo con un 404
        if (!productoExistente) {
            return res.status(404).json({ mensaje: 'No se encontro el producto que estabas buscando' })
        }

        const { nombre, descripcion, precio } = req.body

        // compruebo que no falte ninguno de los campos obligatorios
        if (!nombre || !descripcion || precio === undefined || precio === null || precio === '') {
            return res.status(400).json({ mensaje: 'Debes completar todos los campos del producto' })
        }

        // aqui actualizo el producto que encontre en MongoDB
        const productoActualizado = await Producto.findByIdAndUpdate(
            id,
            { nombre, descripcion, precio: Number(precio) },
            { new: true, runValidators: true }
        )

        res.status(200).json(productoActualizado)

    } catch (error) {
        res.status(400).json({ mensaje: 'Id no valido o datos incorrectos' })
    }
}

// DELETE - Eliminar producto
const eliminarProducto = async (req, res) => {
    try {
       
        const productoEliminado = await Producto.findByIdAndDelete(req.params.id)

        // si no encuentro el producto, respondo con un 404
        if (!productoEliminado) {
            return res.status(404).json({ mensaje: 'No se encontro el producto que estabas buscando' })
        }

        res.status(200).json({  mensaje: 'El producto fue eliminado', producto: productoEliminado   })

    } catch (error) {
        res.status(400).json({ mensaje: 'El Id no es valido' })
    }
}

// aqui exporto todas las funciones para utilizarlas en las rutas
module.exports = {
    obtenerProductos, obtenerProducto,
    crearProducto, actualizarProducto,
    eliminarProducto
}
