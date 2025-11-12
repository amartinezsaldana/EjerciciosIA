const reporter = require('cucumber-html-reporter');
const path = require('path');
const fs = require('fs');

/**
 * Generador de reportes HTML a partir de reportes JSON de Cucumber
 * 
 * Este script convierte los reportes JSON generados por Cucumber
 * en reportes HTML más legibles y navegables
 */

const options = {
  // Configuración de archivos
  jsonFile: path.join(__dirname, '../../reports/json/cucumber_report.json'),
  output: path.join(__dirname, '../../reports/html/cucumber_report.html'),
  
  // Configuración del reporte
  reportSuiteAsScenarios: true,
  scenarioTimestamp: true,
  launchReport: false,
  
  // Configuración de metadatos
  metadata: {
    "Aplicación": "Sistema de Asistencia de Taxis",
    "Plataforma": process.platform,
    "Navegador": process.env.BROWSER || 'chromium',
    "Entorno": process.env.ENV || 'local',
    "Ejecutado": new Date().toLocaleString('es-ES')
  },
  
  // Configuración de tema
  theme: 'bootstrap',
  
  // Configuración de logos y títulos
  brandTitle: 'Reporte de Pruebas E2E - Asistencia Taxis',
  name: 'Asistencia Taxis - Automatización E2E'
};

/**
 * Genera el reporte HTML
 */
function generateReport() {
  try {
    // Verificar que existe el archivo JSON
    if (!fs.existsSync(options.jsonFile)) {
      console.error(`❌ Archivo JSON no encontrado: ${options.jsonFile}`);
      console.log('💡 Asegúrate de ejecutar las pruebas primero para generar el reporte JSON');
      return;
    }
    
    // Crear directorio de salida si no existe
    const outputDir = path.dirname(options.output);
    if (!fs.existsSync(outputDir)) {
      fs.mkdirSync(outputDir, { recursive: true });
      console.log(`📁 Directorio creado: ${outputDir}`);
    }
    
    // Generar reporte HTML
    reporter.generate(options);
    
    console.log('✅ Reporte HTML generado exitosamente');
    console.log(`📄 Ubicación: ${options.output}`);
    console.log(`🌐 Para abrir el reporte ejecuta: npm run report:open`);
    
  } catch (error) {
    console.error('❌ Error generando reporte HTML:', error.message);
    process.exit(1);
  }
}

/**
 * Función para limpiar reportes antiguos
 */
function cleanOldReports() {
  try {
    const reportsDir = path.join(__dirname, '../../reports');
    const jsonDir = path.join(reportsDir, 'json');
    const htmlDir = path.join(reportsDir, 'html');
    
    // Limpiar archivos JSON antiguos
    if (fs.existsSync(jsonDir)) {
      const jsonFiles = fs.readdirSync(jsonDir);
      jsonFiles.forEach(file => {
        if (file.endsWith('.json')) {
          fs.unlinkSync(path.join(jsonDir, file));
          console.log(`🗑️ Reporte JSON eliminado: ${file}`);
        }
      });
    }
    
    // Limpiar archivos HTML antiguos
    if (fs.existsSync(htmlDir)) {
      const htmlFiles = fs.readdirSync(htmlDir);
      htmlFiles.forEach(file => {
        if (file.endsWith('.html')) {
          fs.unlinkSync(path.join(htmlDir, file));
          console.log(`🗑️ Reporte HTML eliminado: ${file}`);
        }
      });
    }
    
    console.log('🧹 Limpieza de reportes antiguos completada');
    
  } catch (error) {
    console.error('❌ Error limpiando reportes antiguos:', error.message);
  }
}

/**
 * Función principal
 */
function main() {
  const args = process.argv.slice(2);
  
  if (args.includes('--clean')) {
    cleanOldReports();
  } else {
    generateReport();
  }
}

// Ejecutar si es llamado directamente
if (require.main === module) {
  main();
}

module.exports = {
  generateReport,
  cleanOldReports,
  options
};