// src/repositories/userRepository.js
const pool = require('../config/db');

const obtenerTodosLosUsuarios = async () => {
    // va a sql y saca datos y escribe en el 
    const respuesta = await pool.query('SELECT * FROM usuarios');
    return respuesta.rows; // devuelde datos de la bd
};
const crearNuevoUsuario = async (nombre, correo) => {
    // $1 y $2 por seguridad, evitará que se pueda hacer inyeccion de sql
    // El RETURNING * le dice a Postgres: "guárdalo y devuélveme el registro completo que acabas de crear"
    const respuesta = await pool.query(
        'INSERT INTO usuarios (nombre, correo) VALUES ($1, $2) RETURNING *',
        [nombre, correo]
    );
    return respuesta.rows[0]; 
};

const eliminarUsuarioBd = async (id) => {
    // El RETURNING * nos sirve para saber si realmente borró algo o si el ID no existía
    const respuesta = await pool.query(
        'DELETE FROM usuarios WHERE id_usuario = $1 RETURNING *',
        [id]
    );
    return respuesta.rows[0]; 
};

module.exports = { obtenerTodosLosUsuarios , crearNuevoUsuario , eliminarUsuarioBd};