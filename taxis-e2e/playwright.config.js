// Configuración de Playwright para uso interno del framework
// NUNCA ejecutar directamente - solo usar a través de Cucumber

// Función para cargar configuración de ambiente dinámicamente
function loadEnvironmentConfig() {
  try {
    const env = process.env.ENV || 'local';
    const envConfig = require(`./env.${env}.js`);
    console.log(`Configuración Playwright cargada para ambiente: ${env}`);
    return envConfig;
  } catch (error) {
    console.error(`Error cargando configuración de ambiente: ${error.message}`);
    console.log('Usando configuración local por defecto');
    return require('./env.local.js');
  }
}

const config = loadEnvironmentConfig();

module.exports = {
  // Configuración de timeouts
  timeout: config.TIMEOUT,
  
  // Configuración de navegadores
  use: {
    // URL base
    baseURL: config.BASE_URL,
    
    // Configuración de navegador
    headless: config.HEADLESS,
    
    // Configuración de viewport
    viewport: {
      width: config.VIEWPORT_WIDTH,
      height: config.VIEWPORT_HEIGHT
    },
    
    // Configuración de capturas de pantalla
    screenshot: config.SCREENSHOT_ON_FAILURE ? 'only-on-failure' : 'off',
    
    // Configuración de video
    video: config.VIDEO_ON_FAILURE ? 'retain-on-failure' : 'off',
    
    // Configuración de trazas
    trace: 'retain-on-failure',
    
    // Configuración de slow motion
    launchOptions: {
      slowMo: config.SLOW_MO
    }
  },
  
  // Configuración de proyectos para múltiples navegadores
  // Los navegadores se gestionan a través del Browser Factory en browserFactory.js
  projects: undefined,
  
  // Configuración de workers
  workers: config.WORKERS,
  
  // Configuración de reintentos
  retries: config.RETRIES,
  
  // Configuración de reportes (NO USAR - usar reportes de Cucumber)
  reporter: [
    ['html', { outputFolder: 'playwright-report' }]
  ],
  
  // Configuración de directorios
  outputDir: 'test-results/',
  
  // Configuración de servidor web (si es necesario)
  webServer: undefined
};