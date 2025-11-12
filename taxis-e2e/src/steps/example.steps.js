const { Given, When, Then } = require('@cucumber/cucumber');
const ExamplePage = require('../pages/ExamplePage');

/**
 * Archivo de ejemplo de definiciones de pasos
 * 
 * IMPORTANTE: Este es un archivo de EJEMPLO únicamente
 * NO crear step definitions específicos como LoginSteps, HomeSteps, etc.
 * 
 * Patrón utilizado:
 * - Usa this.page del contexto compartido (NUNCA crear navegador propio)
 * - Instancia Page Objects pasando this.page como parámetro
 * - NO hooks Before/After (solo en common.steps.js)
 * - Compatible con múltiples navegadores
 */

// Variables globales para este archivo de steps
let examplePage;

/**
 * Given steps - Configuración inicial y precondiciones
 */

Given('que el usuario navega a la página {string}', async function (url) {
  // Usar this.page del contexto compartido - NUNCA crear navegador propio
  examplePage = new ExamplePage(this.page);
  
  // Construir URL completa si es relativa
  const fullUrl = url.startsWith('http') ? url : `${this.baseUrl}${url}`;
  
  await examplePage.navigateTo(fullUrl);
});

Given('que la página está completamente cargada', async function () {
  // Asegurar que examplePage está inicializada
  if (!examplePage) {
    examplePage = new ExamplePage(this.page);
  }
  
  await this.page.waitForLoadState('networkidle');
  console.log('Página completamente cargada');
});

/**
 * When steps - Acciones que el usuario realiza
 */

When('el usuario hace clic en el elemento {string}', async function (elementSelector) {
  // Asegurar que examplePage está inicializada
  if (!examplePage) {
    examplePage = new ExamplePage(this.page);
  }
  
  await examplePage.clickElement(elementSelector);
});

When('el usuario introduce {string} en el campo {string}', async function (text, fieldSelector) {
  // Asegurar que examplePage está inicializada
  if (!examplePage) {
    examplePage = new ExamplePage(this.page);
  }
  
  await examplePage.fillInput(fieldSelector, text);
});

When('el usuario espera {int} segundos', async function (seconds) {
  await this.page.waitForTimeout(seconds * 1000);
  console.log(`Espera de ${seconds} segundos completada`);
});

/**
 * Then steps - Verificaciones y aserciones
 */

Then('el elemento {string} debe ser visible', async function (elementSelector) {
  // Asegurar que examplePage está inicializada
  if (!examplePage) {
    examplePage = new ExamplePage(this.page);
  }
  
  const isVisible = await examplePage.isElementVisible(elementSelector);
  
  if (!isVisible) {
    throw new Error(`El elemento ${elementSelector} no es visible`);
  }
  
  console.log(`Verificación exitosa: ${elementSelector} es visible`);
});

Then('el texto del elemento {string} debe contener {string}', async function (elementSelector, expectedText) {
  // Asegurar que examplePage está inicializada
  if (!examplePage) {
    examplePage = new ExamplePage(this.page);
  }
  
  const actualText = await examplePage.getElementText(elementSelector);
  
  if (!actualText.includes(expectedText)) {
    throw new Error(`El texto "${actualText}" no contiene "${expectedText}"`);
  }
  
  console.log(`Verificación exitosa: el texto contiene "${expectedText}"`);
});

Then('la URL actual debe contener {string}', async function (expectedUrlPart) {
  const currentUrl = await this.page.url();
  
  if (!currentUrl.includes(expectedUrlPart)) {
    throw new Error(`La URL actual "${currentUrl}" no contiene "${expectedUrlPart}"`);
  }
  
  console.log(`Verificación exitosa: URL contiene "${expectedUrlPart}"`);
});

Then('el usuario toma una captura de pantalla con nombre {string}', async function (screenshotName) {
  // Asegurar que examplePage está inicializada
  if (!examplePage) {
    examplePage = new ExamplePage(this.page);
  }
  
  await examplePage.takeScreenshot(screenshotName);
});