// src/controllers/userController.js
const userService = require('../services/userService');

const getUsuarios = (req, res) => {
    // 1. El mesero recibe la orden y va con el Chef
    const listaUsuarios = userService.obtenerUsuarios();
    
    // 2. El mesero regresa al cliente y le entrega el código HTTP 200 OK
    // junto con los datos en formato JSON
    res.status(200).json({
        mensaje: "Usuarios obtenidos con éxito",
        datos: listaUsuarios
    });
};

module.exports = { getUsuarios };