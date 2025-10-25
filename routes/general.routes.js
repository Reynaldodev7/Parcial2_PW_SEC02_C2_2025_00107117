// routes/general.routes.js

import { Router } from 'express';

// Asumo que tu controlador se llama 'cuentas.controller.js' y usa exportación nombrada.
import { getCuentasBalance } from '../controllers/cuentas.controller.js'; 

const router = Router();

// Este endpoint es accesible en /cuentasbalance porque en app.js lo montaste en la raíz (/)
router.get('/cuentasbalance', getCuentasBalance);

export default router;