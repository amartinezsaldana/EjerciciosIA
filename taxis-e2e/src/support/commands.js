/**
 * Comandos personalizados y funciones de utilidad para Playwright
 * 
 * Este archivo contiene funciones helper que pueden ser reutilizadas
 * en diferentes Page Objects y step definitions
 */

/**
 * Espera a que un elemento esté presente y visible
 * @param {Page} page - Instancia de página de Playwright
 * @param {string} selector - Selector del elemento
 * @param {number} timeout - Tiempo de espera en milisegundos
 */
async function waitForElementVisible(page, selector, timeout = 10000) {
  try {
    await page.waitForSelector(selector, { 
      state: 'visible', 
      timeout 
    });
    console.log(`Elemento visible: ${selector}`);
  } catch (error) {
    console.error(`Timeout esperando elemento visible: ${selector}`, error.message);
    throw error;
  }
}

/**
 * Espera a que un elemento desaparezca
 * @param {Page} page - Instancia de página de Playwright
 * @param {string} selector - Selector del elemento
 * @param {number} timeout - Tiempo de espera en milisegundos
 */
async function waitForElementHidden(page, selector, timeout = 10000) {
  try {
    await page.waitForSelector(selector, { 
      state: 'hidden', 
      timeout 
    });
    console.log(`Elemento oculto: ${selector}`);
  } catch (error) {
    console.error(`Timeout esperando elemento oculto: ${selector}`, error.message);
    throw error;
  }
}

/**
 * Scroll hacia un elemento específico
 * @param {Page} page - Instancia de página de Playwright
 * @param {string} selector - Selector del elemento
 */
async function scrollToElement(page, selector) {
  try {
    await page.locator(selector).scrollIntoViewIfNeeded();
    console.log(`Scroll realizado hacia: ${selector}`);
  } catch (error) {
    console.error(`Error realizando scroll hacia: ${selector}`, error.message);
    throw error;
  }
}

/**
 * Selecciona una opción de un dropdown por texto visible
 * @param {Page} page - Instancia de página de Playwright
 * @param {string} selectSelector - Selector del elemento select
 * @param {string} optionText - Texto de la opción a seleccionar
 */
async function selectDropdownByText(page, selectSelector, optionText) {
  try {
    await page.selectOption(selectSelector, { label: optionText });
    console.log(`Opción seleccionada en ${selectSelector}: ${optionText}`);
  } catch (error) {
    console.error(`Error seleccionando opción en ${selectSelector}:`, error.message);
    throw error;
  }
}

/**
 * Maneja ventanas emergentes (alerts, confirms, prompts)
 * @param {Page} page - Instancia de página de Playwright
 * @param {string} action - Acción a realizar ('accept', 'dismiss')
 * @param {string} text - Texto para prompts (opcional)
 */
async function handleDialog(page, action = 'accept', text = '') {
  try {
    page.on('dialog', async dialog => {
      console.log(`Diálogo detectado - Tipo: ${dialog.type()}, Mensaje: ${dialog.message()}`);
      
      if (action === 'accept') {
        await dialog.accept(text);
      } else {
        await dialog.dismiss();
      }
    });
    
    console.log(`Handler de diálogo configurado para: ${action}`);
  } catch (error) {
    console.error(`Error configurando handler de diálogo:`, error.message);
    throw error;
  }
}

/**
 * Espera a que una petición de red específica se complete
 * @param {Page} page - Instancia de página de Playwright
 * @param {string} urlPattern - Patrón de URL a esperar
 * @param {number} timeout - Tiempo de espera en milisegundos
 */
async function waitForNetworkResponse(page, urlPattern, timeout = 30000) {
  try {
    const response = await page.waitForResponse(
      response => response.url().includes(urlPattern),
      { timeout }
    );
    
    console.log(`Respuesta de red recibida para: ${urlPattern}`);
    return response;
  } catch (error) {
    console.error(`Timeout esperando respuesta de red: ${urlPattern}`, error.message);
    throw error;
  }
}

/**
 * Limpia y escribe texto en un campo de entrada
 * @param {Page} page - Instancia de página de Playwright
 * @param {string} selector - Selector del campo
 * @param {string} text - Texto a escribir
 */
async function clearAndFill(page, selector, text) {
  try {
    await page.locator(selector).clear();
    await page.locator(selector).fill(text);
    console.log(`Campo limpiado y llenado ${selector}: ${text}`);
  } catch (error) {
    console.error(`Error limpiando y llenando campo ${selector}:`, error.message);
    throw error;
  }
}

/**
 * Genera un timestamp único para nombres de archivo
 * @returns {string} - Timestamp formateado
 */
function getTimestamp() {
  const now = new Date();
  return now.toISOString().replace(/[:.]/g, '-').slice(0, 19);
}

/**
 * Genera un número aleatorio entre min y max
 * @param {number} min - Valor mínimo
 * @param {number} max - Valor máximo
 * @returns {number} - Número aleatorio
 */
function getRandomNumber(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

// Exportar todas las funciones
module.exports = {
  waitForElementVisible,
  waitForElementHidden,
  scrollToElement,
  selectDropdownByText,
  handleDialog,
  waitForNetworkResponse,
  clearAndFill,
  getTimestamp,
  getRandomNumber
};