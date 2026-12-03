
const jwt = require('jsonwebtoken')

// esta funcion comprueba si el usuario tiene un token valido
const verificarToken = (req, res, next) => {

    const encabezado = req.headers.authorization

    // compruebo que exista y que comience con Bearer
    if (!encabezado || !encabezado.startsWith('Bearer ')) {
        return res.status(401).json({ mensaje: 'Falta el token de autenticacion' })
    }
 
    const token = encabezado.split(' ')[1]

    try {
        // verifico que el token sea valido y que no haya expirado
        const datosUsuario = jwt.verify(token, process.env.JWT_SECRET)

        req.usuario = datosUsuario
 
        next()

    } catch (error) {
        // si el token es incorrecto o ha expirado, rechazo la peticion
        return res.status(401).json({ mensaje: 'Token invalido o expirado' })
    }
}

module.exports = verificarToken
