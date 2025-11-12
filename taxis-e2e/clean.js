const fs = require('fs');
const path = require('path');

/**
 * Script de limpieza para el proyecto
 * 
 * Limpia archivos temporales, reportes antiguos y artefactos de pruebas
 * Ejecutar con: npm run clean
 */

/**
 * Elimina un directorio y todo su contenido de forma recursiva
 * @param {string} dirPath - Ruta del directorio a eliminar
 */
function removeDirectory(dirPath) {
  if (fs.existsSync(dirPath)) {
    fs.rmSync(dirPath, { recursive: true, force: true });
    console.log(`🗑️ Directorio eliminado: ${dirPath}`);
  }
}

/**
 * Elimina archivos que coinciden con un patrón
 * @param {string} dirPath - Directorio donde buscar
 * @param {RegExp} pattern - Patrón de archivos a eliminar
 */
function removeFilesByPattern(dirPath, pattern) {
  if (fs.existsSync(dirPath)) {
    const files = fs.readdirSync(dirPath);
    
    files.forEach(file => {
      if (pattern.test(file)) {
        const filePath = path.join(dirPath, file);
        fs.unlinkSync(filePath);
        console.log(`🗑️ Archivo eliminado: ${filePath}`);
      }
    });
  }
}

/**
 * Función principal de limpieza
 */
function clean() {
  console.log('🧹 Iniciando limpieza del proyecto...\n');
  
  try {
    // Limpiar reportes
    console.log('📊 Limpiando reportes...');
    removeFilesByPattern('./reports/json', /\.json$/);
    removeFilesByPattern('./reports/html', /\.html$/);
    
    // Limpiar resultados de pruebas
    console.log('🧪 Limpiando resultados de pruebas...');
    removeDirectory('./test-results');
    removeDirectory('./playwright-report');
    
    // Limpiar capturas de pantalla y videos
    console.log('📸 Limpiando capturas y videos...');
    removeDirectory('./screenshots');
    removeDirectory('./videos');
    removeDirectory('./traces');
    
    // Limpiar archivos temporales
    console.log('🗂️ Limpiando archivos temporales...');
    removeFilesByPattern('./', /\.tmp$/);
    removeFilesByPattern('./', /\.temp$/);
    removeFilesByPattern('./', /\.log$/);
    
    // Limpiar cache de Playwright
    console.log('💾 Limpiando cache...');
    removeDirectory('./playwright/.cache');
    
    // Limpiar archivos de coverage (si existen)
    removeDirectory('./coverage');
    removeDirectory('./.nyc_output');
    
    console.log('\n✅ Limpieza completada exitosamente');
    console.log('💡 El proyecto está listo para una nueva ejecución');
    
  } catch (error) {
    console.error('❌ Error durante la limpieza:', error.message);
    process.exit(1);
  }
}

/**
 * Función de limpieza profunda (incluye node_modules)
 */
function deepClean() {
  console.log('🧹 Iniciando limpieza profunda del proyecto...\n');
  
  // Ejecutar limpieza normal
  clean();
  
  // Limpiar node_modules
  console.log('📦 Limpiando dependencias...');
  removeDirectory('./node_modules');
  
  // Limpiar package-lock.json
  if (fs.existsSync('./package-lock.json')) {
    fs.unlinkSync('./package-lock.json');
    console.log('🗑️ Archivo eliminado: package-lock.json');
  }
  
  console.log('\n🔄 Limpieza profunda completada');
  console.log('💡 Ejecuta "npm install" para restaurar las dependencias');
}

// Determinar tipo de limpieza basado en argumentos
const args = process.argv.slice(2);

if (args.includes('--deep')) {
  deepClean();
} else {
  clean();
}