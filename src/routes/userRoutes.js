// src/routes/userRoutes.js
const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');

// Definimos la ruta: Cuando el cliente mande un GET a "/", atiende el Controller
router.get('/', userController.getUsuarios);

module.exports = router;