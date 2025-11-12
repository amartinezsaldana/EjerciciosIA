# language: es
Característica: Gestión de encargos y alarmas
  Como gestor de la plataforma
  Quiero gestionar los encargos pendientes y las alarmas del sistema
  Para mantener un control efectivo de las operaciones

  Antecedentes:
    Dado que estoy autenticado como gestor en la plataforma

  Escenario: Visualizar encargos pendientes de aceptar
    Dado que hay encargos pendientes de las compañías
    Cuando observo la cabecera de la aplicación
    Entonces debería ver el contador de encargos con el número correcto
    Y al presionar el icono de encargos
    Entonces debería abrirse una ventana con los expedientes pendientes
    Y debería poder aceptar o rechazar cada encargo

  Escenario: Aceptar un encargo pendiente
    Dado que hay un encargo pendiente en la lista
    Cuando abro la ventana de encargos
    Y selecciono "Aceptar" en un encargo específico
    Y confirmo la aceptación
    Entonces el encargo debería desaparecer de pendientes
    Y debería aparecer en la lista de servicios para gestionar

  Escenario: Rechazar un encargo con motivo
    Dado que hay un encargo pendiente en la lista
    Cuando abro la ventana de encargos
    Y selecciono "Rechazar" en un encargo específico
    Y especifico el motivo del rechazo
    Y confirmo el rechazo
    Entonces el encargo debería desaparecer de pendientes
    Y debería enviarse notificación de rechazo a la compañía

  Escenario: Monitorizar alarmas en tiempo real
    Dado que hay alarmas activas en el sistema
    Cuando observo la cabecera de la aplicación
    Entonces debería ver el contador de alarmas actualizado
    Y debería mostrar "alarmas en curso / total de alarmas"

  Escenario: Gestionar alarmas de posicionamiento
    Dado que hay una alarma de zona activada
    Cuando presiono el icono de alarmas
    Entonces debería abrirse la ventana de alertas
    Y debería ver los detalles de la alarma de posicionamiento
    Y debería poder marcar la alarma como gestionada

  Escenario: Gestionar alarmas de exceso de velocidad
    Dado que hay una alarma de velocidad activada
    Cuando presiono el icono de alarmas
    Entonces debería abrirse la ventana de alertas
    Y debería ver los detalles de exceso de velocidad
    Y debería ver la velocidad registrada y el límite
    Y debería poder tomar acciones correctivas