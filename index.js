// 1. Importación de librería express previamente instalada
const express = require('express'); 

// 2. Creamos app
const app = express(); 

// 3. Que puerta usaremos para el servidor
const PORT = 3000; 

// 4. El servidor entenderá datos en fomato JSON
//    (Para los futuros datos por POST)
app.use(express.json());

// 5. Importacion de menu de rutas usuario
const userRoutes = require('./src/routes/userRoutes');

// 6. Le decimos al servidor que use esas rutas bajo la URL '/api/usuarios'
app.use('/api/usuarios', userRoutes);

// 7. la carpeta "public" será de acceso público (para la web)
const path = require('path');
app.use(express.static(path.join(__dirname, 'public')));

// 8. Encendemos
app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
