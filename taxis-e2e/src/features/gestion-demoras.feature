# language: es
Característica: Gestión de demoras en servicios
  Como gestor de la plataforma
  Quiero gestionar y monitorizar las demoras en los servicios
  Para garantizar la calidad del servicio y tomar acciones correctivas

  Antecedentes:
    Dado que estoy autenticado como gestor en la plataforma

  Escenario: Detectar servicio con demora
    Dado que hay un servicio asignado con tiempo de demora excedido
    Cuando observo la cabecera de la aplicación
    Entonces debería ver el contador de demoras en rojo
    Y debería escuchar el aviso sonoro de demora
    Y el número mostrado debería corresponder a los servicios con demora

  Escenario: Silenciar alarma sonora de demoras
    Dado que hay servicios con demora y suena la alarma
    Cuando presiono el icono del altavoz en el icono de demoras
    Entonces la alarma sonora debería silenciarse
    Y el indicador visual de demoras debería mantenerse activo

  Escenario: Acceder a gestión de servicios con demora
    Dado que hay servicios con demora
    Cuando presiono el icono de demoras en la cabecera
    Entonces debería dirigirme a la pantalla de gestión de servicios
    Y debería ver filtrados solo los servicios con demora
    Y cada servicio con demora debería estar marcado visualmente

  Escenario: Configurar tiempo límite de demora
    Dado que estoy en la configuración del sistema
    Cuando presiono el botón de configuración en la cabecera
    Y accedo a la configuración de tiempos
    Y modifico el tiempo límite para considerar demora
    Y guardo la configuración
    Entonces el nuevo tiempo límite debería aplicarse
    Y los servicios deberían evaluarse con el nuevo criterio

  Escenario: Gestionar servicio específico con demora
    Dado que hay un servicio específico con demora
    Cuando accedo a los detalles del servicio
    Y reviso la causa de la demora
    Y contacto con el chófer asignado
    Y tomo las acciones correctivas necesarias
    Entonces debería poder marcar la demora como gestionada
    Y el servicio debería salir de la lista de demoras