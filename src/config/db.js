// src/config/db.js
const { Pool } = require('pg');

const pool = new Pool({
    user: 'postgres', // Mi usuario
    host: 'localhost',
    database: 'empresa_db', // nombre db de postgreSQL
    password: 'cbas0730', //contraseña del pg
    port: 5432, // puerto por defecto de PostgreSQL
});

module.exports = pool;