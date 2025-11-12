const path = require('path');

// Función para cargar configuración de ambiente dinámicamente
function loadEnvironmentConfig() {
  try {
    const env = process.env.ENV || 'local';
    const envConfig = require(`./env.${env}.js`);
    console.log(`Configuración cargada para ambiente: ${env}`);
    return envConfig;
  } catch (error) {
    console.error(`Error cargando configuración de ambiente: ${error.message}`);
    console.log('Usando configuración local por defecto');
    return require('./env.local.js');
  }
}

const config = loadEnvironmentConfig();

module.exports = {
  default: {
    // Rutas de archivos .feature
    paths: ['src/features/**/*.feature'],
    
    // Rutas de definiciones de pasos
    require: ['src/steps/**/*.js'],
    
    // Configuración de formato y reportes
    format: [
      'progress-bar',
      'json:reports/json/cucumber_report.json',
      'html:reports/html/cucumber_report.html'
    ],
    
    // Configuración de publicación
    publish: false,
    
    // Configuración de paralelismo
    parallel: config.WORKERS || 1,
    
    // Configuración de reintentos
    retry: config.RETRIES || 0,
    
    // Configuración de timeouts
    timeout: config.TIMEOUT || 30000,
    
    // Configuración de tags
    tags: process.env.TAGS || '',
    
    // Configuración de world parameters
    worldParameters: {
      config: config,
      baseUrl: config.BASE_URL,
      browser: config.BROWSER,
      headless: config.HEADLESS,
      viewport: {
        width: config.VIEWPORT_WIDTH,
        height: config.VIEWPORT_HEIGHT
      }
    },
    
    // Configuración de hooks
    requireModule: [],
    
    // Configuración de dry run
    dryRun: false,
    
    // Configuración de fail fast
    failFast: false,
    
    // Configuración de snippets
    snippets: true,
    
    // Configuración de source
    source: true,
    
    // Configuración de profiles
    profiles: {
      smoke: {
        tags: '@smoke'
      },
      regression: {
        tags: '@regression'
      },
      chrome: {
        worldParameters: {
          ...this.worldParameters,
          browser: 'chromium'
        }
      },
      firefox: {
        worldParameters: {
          ...this.worldParameters,
          browser: 'firefox'
        }
      },
      webkit: {
        worldParameters: {
          ...this.worldParameters,
          browser: 'webkit'
        }
      }
    }
  }
};