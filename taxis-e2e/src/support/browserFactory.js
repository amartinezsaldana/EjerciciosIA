const { chromium, firefox, webkit } = require('playwright');

/**
 * Browser Factory Pattern - OBLIGATORIO
 * Gestión centralizada de instancias de navegador para prevenir múltiples instancias
 * y asegurar un ciclo de vida consistente del navegador en todas las pruebas
 */
class BrowserFactory {
  
  /**
   * Crea una nueva instancia de navegador
   * @param {string} browserType - Tipo de navegador ('chromium', 'firefox', 'webkit')
   * @param {Object} options - Opciones de configuración del navegador
   * @returns {Promise<Object>} - Objeto con browser, context y page
   */
  static async createBrowser(browserType = 'chromium', options = {}) {
    try {
      console.log(`Iniciando navegador: ${browserType}`);
      
      // Seleccionar el tipo de navegador
      let browser;
      switch (browserType.toLowerCase()) {
        case 'chromium':
          browser = await chromium.launch(options);
          break;
        case 'firefox':
          browser = await firefox.launch(options);
          break;
        case 'webkit':
          browser = await webkit.launch(options);
          break;
        default:
          console.warn(`Navegador no soportado: ${browserType}. Usando chromium por defecto.`);
          browser = await chromium.launch(options);
      }
      
      // Crear contexto del navegador
      const context = await browser.newContext({
        viewport: options.viewport || { width: 1280, height: 720 },
        ignoreHTTPSErrors: true
      });
      
      // Crear página
      const page = await context.newPage();
      
      console.log(`Navegador ${browserType} iniciado correctamente`);
      
      return {
        browser,
        context,
        page
      };
      
    } catch (error) {
      console.error(`Error creando navegador ${browserType}:`, error.message);
      throw error;
    }
  }
  
  /**
   * Cierra la instancia del navegador de forma segura
   * @param {Object} browserInstance - Instancia del navegador a cerrar
   */
  static async closeBrowser(browserInstance) {
    try {
      if (browserInstance) {
        if (browserInstance.page && !browserInstance.page.isClosed()) {
          await browserInstance.page.close();
          console.log('Página cerrada correctamente');
        }
        
        if (browserInstance.context) {
          await browserInstance.context.close();
          console.log('Contexto del navegador cerrado correctamente');
        }
        
        if (browserInstance.browser) {
          await browserInstance.browser.close();
          console.log('Navegador cerrado correctamente');
        }
      }
    } catch (error) {
      console.error('Error cerrando navegador:', error.message);
    }
  }
  
  /**
   * Obtiene la configuración por defecto del navegador
   * @param {Object} config - Configuración del ambiente
   * @returns {Object} - Opciones de configuración del navegador
   */
  static getBrowserOptions(config) {
    return {
      headless: config.HEADLESS || false,
      slowMo: config.SLOW_MO || 0,
      viewport: {
        width: config.VIEWPORT_WIDTH || 1280,
        height: config.VIEWPORT_HEIGHT || 720
      },
      args: [
        '--no-sandbox',
        '--disable-setuid-sandbox',
        '--disable-dev-shm-usage'
      ]
    };
  }
}

module.exports = BrowserFactory;