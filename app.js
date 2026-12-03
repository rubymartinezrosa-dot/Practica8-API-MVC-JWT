
// aqui cargo las variables del archivo .env
require('dotenv').config()

const express = require('express')
const mongoose = require('mongoose')

const app = express()
const PORT = process.env.PORT || 3000

// esto me permite trabajar con datos json
app.use(express.json())

// aqui conecto las rutas de productos y autenticacion
app.use('/productos', require('./routes/productoRoutes'))
app.use('/auth', require('./routes/authRoutes'))

// esta parte es para conectarme con mongo usando la direccion del .env
mongoose.connect(process.env.MONGODB_URI)
    .then(() => {
        console.log('Conexion exitosa con MongoDB')

        app.listen(PORT, () => {
            console.log(`Servidor corriendo en http://localhost:${PORT}`)
        })
    })
    .catch((error) => {
        console.error('Error al conectar con MongoDB:', error.message)
    })
