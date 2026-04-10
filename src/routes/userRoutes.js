// src/routes/userRoutes.js
const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');

// Definimos la ruta: Cuando el cliente mande un GET a "/", atiende el Controller
router.get('/', userController.getUsuarios);

// Cuando llegue un POST a "/", atiende la nueva función del Controller
router.post('/', userController.crearUsuario);

// el ":id" es como un comodín, sí entra a /api/usuarios/5, el ID es 5.
router.delete('/:id', userController.deleteUsuario);

module.exports = router;