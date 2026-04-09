// src/services/userService.js
const userRepository = require('../repositories/userRepository');

const obtenerUsuarios = () => {
    // El Chef le pide los ingredientes al Almacenista
    const usuarios = userRepository.obtenerTodosLosUsuarios();
    
    // Aquí el Chef podría aplicar lógica (ej. ocultar contraseñas). 
    // Por ahora, solo pasa la lista limpia.
    return usuarios;
};

module.exports = { obtenerUsuarios };