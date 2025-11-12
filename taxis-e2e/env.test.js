// Configuración de ambiente de test
// Todas las configuraciones sensibles deben usar variables de entorno
module.exports = {
  BASE_URL: process.env.BASE_URL || "http://pendiente",
  USERNAME: process.env.USERNAME || "usuario",
  PASSWORD: process.env.PASSWORD || "clave",
  ROLE: process.env.ROLE || "",
  HEADLESS: process.env.HEADLESS === "true" || true,
  BROWSER: process.env.BROWSER || "chromium",
  TIMEOUT: parseInt(process.env.TIMEOUT) || 30000,

  // Configuración de navegador
  SUPPORTED_BROWSERS: ["chromium", "firefox", "webkit"],
  
  // Configuración de viewport
  VIEWPORT_WIDTH: 1280,
  VIEWPORT_HEIGHT: 720,
  
  // Configuración de reportes
  SCREENSHOT_ON_FAILURE: true,
  VIDEO_ON_FAILURE: true,
  
  // Configuración de paralelismo
  WORKERS: 2,
  RETRIES: 1,
  SLOW_MO: parseInt(process.env.SLOW_MO) || 0
};