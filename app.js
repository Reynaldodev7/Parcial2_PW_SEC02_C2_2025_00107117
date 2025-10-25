//Requerimientos e importaciones
import express from 'express'
//const express = require('express');
const app = express();
import generalRoutes from './routes/general.routes.js';
import cuentasRoutes from './routes/cuentas.routes.js';

const PORT = 3130;

// Middleware para parsear JSON (opcional pero buena práctica)
app.use(express.json());

// Usar rutas de cuentas
app.use('/cuentas', cuentasRoutes);
app.use('/cuenta', cuentasRoutes); // Para GET /cuenta/:id
app.use('/', generalRoutes);
// Levantando el servidor
app.listen(PORT, () => {
  console.log(`Servidor backend corriendo en http://localhost:${PORT}`);
});
