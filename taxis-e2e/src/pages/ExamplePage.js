/**
 * Ejemplo de Page Object Model (POM)
 * 
 * IMPORTANTE: Este es un archivo de EJEMPLO únicamente
 * NO crear page objects específicos como LoginPage, HomePage, etc.
 * 
 * Patrón utilizado:
 * - Recibe this.page del contexto compartido (NUNCA crear navegador propio)
 * - Encapsula localizadores y acciones de la página
 * - NO herencia ni clases base
 * - Compatible con múltiples navegadores
 */

class ExamplePage {
  
  /**
   * Constructor - Recibe la instancia de página del contexto compartido
   * @param {Page} page - Instancia de página de Playwright del contexto compartido
   */
  constructor(page) {
    this.page = page;
    
    // Definición de localizadores
    this.locators = {
      // Ejemplo de localizadores genéricos
      titleElement: 'h1',
      navigationMenu: '[data-testid="nav-menu"]',
      searchInput: '[data-testid="search-input"]',
      submitButton: '[data-testid="submit-btn"]',
      loadingSpinner: '[data-testid="loading"]',
      errorMessage: '[data-testid="error-msg"]',
      successMessage: '[data-testid="success-msg"]'
    };
  }
  
  /**
   * Navega a una URL específica
   * @param {string} url - URL de destino
   */
  async navigateTo(url) {
    try {
      await this.page.goto(url);
      await this.page.waitForLoadState('networkidle');
      console.log(`Navegación exitosa a: ${url}`);
    } catch (error) {
      console.error(`Error navegando a ${url}:`, error.message);
      throw error;
    }
  }
  
  /**
   * Espera a que un elemento sea visible
   * @param {string} locator - Selector del elemento
   * @param {number} timeout - Timeout en milisegundos (opcional)
   */
  async waitForElement(locator, timeout = 10000) {
    try {
      await this.page.waitForSelector(locator, { 
        state: 'visible', 
        timeout 
      });
      console.log(`Elemento encontrado: ${locator}`);
    } catch (error) {
      console.error(`Elemento no encontrado: ${locator}`, error.message);
      throw error;
    }
  }
  
  /**
   * Hace clic en un elemento
   * @param {string} locator - Selector del elemento
   */
  async clickElement(locator) {
    try {
      await this.waitForElement(locator);
      await this.page.click(locator);
      console.log(`Clic realizado en: ${locator}`);
    } catch (error) {
      console.error(`Error haciendo clic en ${locator}:`, error.message);
      throw error;
    }
  }
  
  /**
   * Introduce texto en un campo de entrada
   * @param {string} locator - Selector del campo
   * @param {string} text - Texto a introducir
   */
  async fillInput(locator, text) {
    try {
      await this.waitForElement(locator);
      await this.page.fill(locator, text);
      console.log(`Texto introducido en ${locator}: ${text}`);
    } catch (error) {
      console.error(`Error introduciendo texto en ${locator}:`, error.message);
      throw error;
    }
  }
  
  /**
   * Obtiene el texto de un elemento
   * @param {string} locator - Selector del elemento
   * @returns {Promise<string>} - Texto del elemento
   */
  async getElementText(locator) {
    try {
      await this.waitForElement(locator);
      const text = await this.page.textContent(locator);
      console.log(`Texto obtenido de ${locator}: ${text}`);
      return text;
    } catch (error) {
      console.error(`Error obteniendo texto de ${locator}:`, error.message);
      throw error;
    }
  }
  
  /**
   * Verifica si un elemento está visible
   * @param {string} locator - Selector del elemento
   * @returns {Promise<boolean>} - True si está visible, false en caso contrario
   */
  async isElementVisible(locator) {
    try {
      return await this.page.isVisible(locator);
    } catch (error) {
      console.error(`Error verificando visibilidad de ${locator}:`, error.message);
      return false;
    }
  }
  
  /**
   * Toma una captura de pantalla
   * @param {string} name - Nombre del archivo (opcional)
   */
  async takeScreenshot(name = 'screenshot') {
    try {
      const screenshot = await this.page.screenshot({
        path: `reports/${name}-${Date.now()}.png`,
        fullPage: true
      });
      console.log(`Captura de pantalla guardada: ${name}`);
      return screenshot;
    } catch (error) {
      console.error(`Error tomando captura de pantalla:`, error.message);
      throw error;
    }
  }
}

module.exports = ExamplePage;