// src/repositories/userRepository.js

// Simulación de tablas de la Bd
const baseDeDatosUsuarios = [
    { id: 1, nombre: "Juan Perez", rol: "Admin" },
    { id: 2, nombre: "Ana Gomez", rol: "User" }
];

const obtenerTodosLosUsuarios = () => {
    // Ingresa a la Bd y devuelve datos sacados
    return baseDeDatosUsuarios; 
};

// Exportamos la función
module.exports = { obtenerTodosLosUsuarios };