
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
const Usuario = require('../models/Usuario')

// esta funcion permite registrar un usuario nuevo
const registrarUsuario = async (req, res) => {
    try {
        const { nombre, email, password } = req.body

        // aqui compruebo que no falte ningun campo
        if (!nombre || !email || !password) {
            return res.status(400).json({ mensaje: 'Debes completar todos los campos' })
        }

        // primero reviso si ya existe un usuario con ese correo
        const usuarioExistente = await Usuario.findOne({ email })

        if (usuarioExistente) {
            return res.status(409).json({ mensaje: 'Este correo ya esta registrado' })
        }

        // aqui encripto la contraseña antes de guardarla
        const passwordEncriptada = await bcrypt.hash(password, 10)

        // creo el usuario con los datos recibidos
        const nuevoUsuario = await Usuario.create({
            nombre, email, password: passwordEncriptada
        })

        // devuelvo los datos del usuario sin mostrar su contraseña
        res.status(201).json({
            mensaje: 'Usuario registrado',
            usuario: {_id: nuevoUsuario._id, nombre: nuevoUsuario.nombre, email: nuevoUsuario.email
            }
        })

    } catch (error) {
        // si el correo se repite al mismo tiempo, tambien respondo 409
        if (error.code === 11000) {
            return res.status(409).json({ mensaje: 'Este correo ya esta registrado' })
        }

        res.status(500).json({ mensaje: 'Error al registrar el usuario' })
    }
}

// esta funcion permite iniciar sesion y obtener un token
const iniciarSesion = async (req, res) => {
    try {
        const { email, password } = req.body

        // compruebo que se hayan enviado los dos campos
        if (!email || !password) {
            return res.status(400).json({ mensaje: 'Debes completar el email y la contraseña' })
        }

        const usuario = await Usuario.findOne({ email })

        // si el usuario no existe, devuelvo el mismo mensaje
        if (!usuario) {  return res.status(401).json({ mensaje: 'Credenciales invalidas' }) }

        const passwordCorrecta = await bcrypt.compare(password, usuario.password)

        if (!passwordCorrecta) {
            return res.status(401).json({ mensaje: 'Credenciales invalidas' })
        }

        // genero un token con el id del usuario y una duracion de una hora
        const token = jwt.sign(
            { id: usuario._id }, process.env.JWT_SECRET, { expiresIn: '1h' }
        )

        // devuelvo el token y los datos del usuario sin su contraseña
        res.status(200).json({
            mensaje: 'Login exitoso',
            token, usuario: { _id: usuario._id, nombre: usuario.nombre, email: usuario.email }
        })

    } catch (error) {
        res.status(500).json({ mensaje: 'Error al iniciar sesion' })
    }
}

// aqui exporto las dos funciones para utilizarlas en las rutas
module.exports = {
    registrarUsuario, iniciarSesion
}
