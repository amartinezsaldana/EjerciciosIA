/**
 * Generador de datos de prueba
 * 
 * Utilidades para generar datos aleatorios y únicos
 * que pueden ser utilizados en las pruebas
 */

/**
 * Genera una cadena aleatoria
 * @param {number} length - Longitud de la cadena
 * @param {string} charset - Conjunto de caracteres a usar
 * @returns {string} - Cadena aleatoria
 */
function generateRandomString(length = 10, charset = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789') {
  let result = '';
  for (let i = 0; i < length; i++) {
    result += charset.charAt(Math.floor(Math.random() * charset.length));
  }
  return result;
}

/**
 * Genera un email aleatorio
 * @param {string} domain - Dominio del email (opcional)
 * @returns {string} - Email aleatorio
 */
function generateRandomEmail(domain = 'test.com') {
  const username = generateRandomString(8, 'abcdefghijklmnopqrstuvwxyz0123456789');
  return `${username}@${domain}`;
}

/**
 * Genera un número de teléfono aleatorio
 * @param {string} format - Formato del teléfono (opcional)
 * @returns {string} - Número de teléfono aleatorio
 */
function generateRandomPhone(format = '9########') {
  let phone = format;
  phone = phone.replace(/#/g, () => Math.floor(Math.random() * 10));
  return phone;
}

/**
 * Genera una fecha aleatoria dentro de un rango
 * @param {Date} startDate - Fecha de inicio
 * @param {Date} endDate - Fecha de fin
 * @returns {Date} - Fecha aleatoria
 */
function generateRandomDate(startDate = new Date(2020, 0, 1), endDate = new Date()) {
  const startTime = startDate.getTime();
  const endTime = endDate.getTime();
  const randomTime = startTime + Math.random() * (endTime - startTime);
  return new Date(randomTime);
}

/**
 * Genera un nombre aleatorio
 * @returns {string} - Nombre aleatorio
 */
function generateRandomName() {
  const nombres = [
    'Ana', 'Carlos', 'María', 'José', 'Laura', 'David', 'Elena', 'Miguel',
    'Carmen', 'Francisco', 'Isabel', 'Antonio', 'Pilar', 'Manuel', 'Rosa',
    'Juan', 'Dolores', 'Pedro', 'Josefa', 'Jesús'
  ];
  
  return nombres[Math.floor(Math.random() * nombres.length)];
}

/**
 * Genera un apellido aleatorio
 * @returns {string} - Apellido aleatorio
 */
function generateRandomLastName() {
  const apellidos = [
    'García', 'González', 'Rodríguez', 'Fernández', 'López', 'Martínez',
    'Sánchez', 'Pérez', 'Gómez', 'Martín', 'Jiménez', 'Ruiz', 'Hernández',
    'Díaz', 'Moreno', 'Muñoz', 'Álvarez', 'Romero', 'Alonso', 'Gutiérrez'
  ];
  
  return apellidos[Math.floor(Math.random() * apellidos.length)];
}

/**
 * Genera un nombre completo aleatorio
 * @returns {string} - Nombre completo aleatorio
 */
function generateRandomFullName() {
  return `${generateRandomName()} ${generateRandomLastName()} ${generateRandomLastName()}`;
}

/**
 * Genera un DNI aleatorio (formato español)
 * @returns {string} - DNI aleatorio
 */
function generateRandomDNI() {
  const letters = 'TRWAGMYFPDXBNJZSQVHLCKE';
  const numbers = Math.floor(Math.random() * 100000000).toString().padStart(8, '0');
  const letter = letters[parseInt(numbers) % 23];
  return `${numbers}${letter}`;
}

/**
 * Genera una dirección aleatoria
 * @returns {Object} - Objeto con datos de dirección
 */
function generateRandomAddress() {
  const calles = [
    'Calle Mayor', 'Calle Real', 'Calle del Carmen', 'Avenida de la Constitución',
    'Plaza de España', 'Calle de la Paz', 'Avenida del Mar', 'Calle Nueva'
  ];
  
  const ciudades = [
    'Madrid', 'Barcelona', 'Valencia', 'Sevilla', 'Zaragoza', 'Málaga',
    'Murcia', 'Palma', 'Las Palmas', 'Bilbao'
  ];
  
  return {
    calle: `${calles[Math.floor(Math.random() * calles.length)]} ${Math.floor(Math.random() * 200) + 1}`,
    ciudad: ciudades[Math.floor(Math.random() * ciudades.length)],
    codigoPostal: Math.floor(Math.random() * 50000) + 1000
  };
}

/**
 * Genera datos de usuario completos
 * @returns {Object} - Objeto con datos de usuario
 */
function generateRandomUser() {
  const nombre = generateRandomName();
  const apellidos = `${generateRandomLastName()} ${generateRandomLastName()}`;
  
  return {
    nombre: nombre,
    apellidos: apellidos,
    nombreCompleto: `${nombre} ${apellidos}`,
    email: generateRandomEmail(),
    telefono: generateRandomPhone(),
    dni: generateRandomDNI(),
    fechaNacimiento: generateRandomDate(new Date(1950, 0, 1), new Date(2000, 11, 31)),
    direccion: generateRandomAddress()
  };
}

/**
 * Selecciona un elemento aleatorio de un array
 * @param {Array} array - Array de elementos
 * @returns {*} - Elemento aleatorio del array
 */
function getRandomFromArray(array) {
  return array[Math.floor(Math.random() * array.length)];
}

/**
 * Genera una contraseña aleatoria
 * @param {number} length - Longitud de la contraseña
 * @returns {string} - Contraseña aleatoria
 */
function generateRandomPassword(length = 12) {
  const charset = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*';
  return generateRandomString(length, charset);
}

// Exportar todas las funciones
module.exports = {
  generateRandomString,
  generateRandomEmail,
  generateRandomPhone,
  generateRandomDate,
  generateRandomName,
  generateRandomLastName,
  generateRandomFullName,
  generateRandomDNI,
  generateRandomAddress,
  generateRandomUser,
  getRandomFromArray,
  generateRandomPassword
};