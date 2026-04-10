// src/controllers/userController.js
const userService = require('../services/userService');

const getUsuarios = async (req, res) => {
    try {
        const listaUsuarios = await userService.obtenerUsuarios();
        res.status(200).json({
            mensaje: "Usuarios obtenidos de PostgreSQL",
            datos: listaUsuarios
        });
    } catch (error) {
        // si la bd falla, error 500
        console.error(error);
        res.status(500).json({ mensaje: "El servidor explotó", error: error.message });
    }
};

const crearUsuario = async (req, res) => {
    try {
        // req.body es donde el navegador empacó los datos del formulario
        const nuevoUsuario = await userService.agregarUsuario(req.body);
        
        // 201 es el código HTTP que significa "Creado con éxito"
        res.status(201).json({
            mensaje: "¡Usuario creado exitosamente!",
            datos: nuevoUsuario
        });
    } catch (error) {
        // 400 Bad Request: El usuario mandó algo mal (ej. olvidó el correo)
        res.status(400).json({ mensaje: error.message }); 
    }
};

const deleteUsuario = async (req, res) => {
    try {
        const id = req.params.id; // Atrapamos el ID que viene en la URL
        await userService.borrarUsuario(id);
        
        res.status(200).json({ mensaje: "¡Usuario eliminado con éxito!" });
    } catch (error) {
        // 404 Not Found porque no lo encontró
        res.status(404).json({ mensaje: error.message }); 
    }
};


module.exports = { getUsuarios , crearUsuario , deleteUsuario};