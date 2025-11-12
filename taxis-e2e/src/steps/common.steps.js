const { Before, After, setWorldConstructor } = require('@cucumber/cucumber');
const BrowserFactory = require('../support/browserFactory');

/**
 * CRITICAL: Este es el ÚNICO archivo que maneja el ciclo de vida del navegador
 * Todos los demás archivos de steps deben usar this.page del contexto compartido
 */

// Constructor del mundo compartido para Cucumber
function CustomWorld(options) {
  this.config = options.parameters.config;
  this.baseUrl = options.parameters.baseUrl;
  this.browser = null;
  this.context = null;
  this.page = null;
  this.browserInstance = null;
}

setWorldConstructor(CustomWorld);

/**
 * Hook Before - Se ejecuta ANTES de cada escenario
 * Inicializa el navegador y establece el contexto compartido
 */
Before(async function() {
  try {
    console.log('Iniciando navegador para el escenario...');
    
    // Obtener configuración del navegador desde los parámetros del mundo
    const browserType = process.env.BROWSER || this.config.BROWSER || 'chromium';
    const browserOptions = BrowserFactory.getBrowserOptions(this.config);
    
    // Crear instancia del navegador usando el Browser Factory
    this.browserInstance = await BrowserFactory.createBrowser(browserType, browserOptions);
    
    // Establecer referencias en el contexto compartido
    this.browser = this.browserInstance.browser;
    this.context = this.browserInstance.context;
    this.page = this.browserInstance.page;
    
    console.log('Navegador iniciado correctamente. Contexto compartido establecido.');
    
  } catch (error) {
    console.error('Error en Before hook:', error.message);
    throw error;
  }
});

/**
 * Hook After - Se ejecuta DESPUÉS de cada escenario
 * Cierra el navegador y limpia el contexto
 */
After(async function(scenario) {
  try {
    console.log(`Finalizando escenario: ${scenario.pickle.name}`);
    
    // Capturar screenshot si el escenario falló
    if (scenario.result.status === 'FAILED' && this.page) {
      try {
        const screenshot = await this.page.screenshot();
        this.attach(screenshot, 'image/png');
        console.log('Screenshot capturado para escenario fallido');
      } catch (screenshotError) {
        console.warn('No se pudo capturar screenshot:', screenshotError.message);
      }
    }
    
    // Cerrar navegador usando el Browser Factory
    await BrowserFactory.closeBrowser(this.browserInstance);
    
    // Limpiar referencias del contexto
    this.browser = null;
    this.context = null;
    this.page = null;
    this.browserInstance = null;
    
    console.log('Navegador cerrado correctamente. Contexto limpiado.');
    
  } catch (error) {
    console.error('Error en After hook:', error.message);
  }
});