//Requerimientos
const cuentas = require('../data/cuentas');

exports.getAllCuentas = (req, res) => {
  res.json({
    count: cuentas.length,
    data: cuentas
  });
};

exports.getCuentaById = (req, res) => {
  const id = req.params.id;
  const cuenta = cuentas.find(c => c._id === id);

  if (cuenta) {
    res.json({ finded: true, account: cuenta });
  } else {
    res.json({ finded: false });
  }
};


exports.getCuentaByQuery = (req, res) => {
  const query = req.query.queryParam;
  const isActiveFilter = req.query.isActive;

  let resultados = cuentas; 

  // Paso 1: filtrar por isActive si viene en la URL
  if (isActiveFilter !== undefined) {
    const isActiveBool = isActiveFilter === 'true'; // convierte string "true"/"false" a booleano
    resultados = resultados.filter(c => c.isActive === isActiveBool);
  }

  // Paso 2: si también viene un queryParam (nombre, género o ID), seguir filtrando
  if (query) {
    resultados = resultados.filter(c =>
      c._id === query ||
      c.client.toLowerCase().includes(query.toLowerCase()) ||
      c.gender.toLowerCase() === query.toLowerCase()
    ); 
  }

  // Obtenemos la cantidad de resultados DESPUÉS de todos los filtros
  const count = resultados.length;

  // Paso 3: construir respuesta según lo que encontró
  if (count === 0) {
    // Caso: No se encontró nada
    res.json({ 
      count: 0, // Agregamos count = 0
      finded: false 
    });
  } else if (count === 1) {
    // Caso: Se encontró una sola cuenta
    res.json({ 
      count: 1, // Agregamos count = 1
      finded: true, 
      account: resultados[0] 
    });
  } else {
    // Caso: Se encontraron múltiples cuentas
    res.json({ 
      count: count, // Agregamos el count
      finded: true, 
      data: resultados 
    });
  }
};

exports.getCuentasBalance = (req, res) => {
  // Usaremos la lista de cuentas activas para el cálculo.
  
  // 1. Filtrar solo las cuentas donde isActive sea true
  const cuentasActivas = cuentas.filter(c => c.isActive === true);

  // 2. Determinar el estado (status)
  // Será 'true' si se encontró al menos una cuenta activa.
  const status = cuentasActivas.length > 0;

  // 3. Calcular la suma total de los balances
  let sumaTotal = 0;
  
  if (status) {
    // a. Iterar sobre las cuentas activas
    sumaTotal = cuentasActivas.reduce((acc, cuenta) => {
      // b. Limpiar y convertir el balance a número (quitar comas o cualquier formato, si existe)
      // Asumiendo que el balance es un string que representa un número entero, como "450000"
      const balanceNumerico = parseInt(cuenta.balance, 10) || 0; 
      
      // c. Sumar al acumulador
      return acc + balanceNumerico;
    }, 0);
  }

  // 4. Devolver la respuesta con la estructura solicitada
  res.json({ 
    status: status,
    accountBalance: sumaTotal 
  });
};