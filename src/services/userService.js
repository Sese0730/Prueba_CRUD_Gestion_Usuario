// src/services/userService.js
const userRepository = require('../repositories/userRepository');

const obtenerUsuarios = async () => {
    // espera respuesta de repository
    const usuarios = await userRepository.obtenerTodosLosUsuarios();
    return usuarios;
};

const agregarUsuario = async (datosUsuario) => {
    const { nombre, correo } = datosUsuario; // Extraemos los datos del paquete
    
    // Lógica del Chef: Validar que no falten datos
    if (!nombre || !correo) {
        throw new Error("Oye, el nombre y el correo son obligatorios");
    }
    
    const nuevoUsuario = await userRepository.crearNuevoUsuario(nombre, correo);
    return nuevoUsuario;
};

const borrarUsuario = async (id) => {
    const usuarioEliminado = await userRepository.eliminarUsuarioBd(id);
    
    // Si el almacenista regresó con las manos vacías, el usuario no existía
    if (!usuarioEliminado) {
        throw new Error("El usuario que intentas borrar no existe en la base de datos.");
    }
    
    return usuarioEliminado;
};

module.exports = { obtenerUsuarios , agregarUsuario , borrarUsuario};