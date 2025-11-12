# language: es
Característica: Gestión de servicios de taxi
  Como gestor de la plataforma TIRE@TAXI
  Quiero gestionar servicios de taxi
  Para coordinar la asistencia y asignación de vehículos

  Antecedentes:
    Dado que estoy autenticado en la plataforma TIRE@TAXI
    Y estoy en la pantalla de gestión

  Escenario: Crear un nuevo servicio manual
    Cuando pulso el botón "Nuevo servicio"
    Y completo el formulario de alta de servicio con:
      | campo           | valor                    |
      | lugar_recogida  | Calle Mayor 123, Madrid  |
      | lugar_destino   | Aeropuerto Barajas       |
      | fecha_servicio  | 15/10/2024               |
      | hora_servicio   | 14:30                    |
      | observaciones   | Cliente con equipaje     |
    Y presiono el botón "Guardar"
    Entonces el servicio debería crearse exitosamente
    Y debería aparecer en la lista de servicios pendientes

  Escenario: Asignar servicio a chófer
    Dado que existe un servicio pendiente de asignación
    Y hay chóferes activos disponibles
    Cuando pulso encima de la línea del servicio
    Y selecciono un chófer en la zona derecha pulsando el check de selección
    Entonces el servicio debería asignarse al chófer
    Y el chófer debería recibir la notificación en su teléfono configurado
    Y el servicio debería cambiar su estado a "Asignado"
    Y los chóferes deberían ordenarse por tiempo estimado de llegada

  Escenario: Pre-asignar servicio a chófer
    Dado que existe un servicio sin asignar
    Cuando pulso el botón de pre-asignación en la columna correspondiente
    Y selecciono un chófer de la lista
    Entonces el servicio debería quedar pre-asignado
    Y debería poder modificar, borrar o confirmar la asignación

  Escenario: Reasignar servicio a otro chófer
    Dado que existe un servicio asignado a un chófer
    Cuando selecciono el servicio
    Y pulso el botón de reasignación (dos flechas) en la zona de chóferes
    Y selecciono otro chófer activo
    Entonces el servicio debería reasignarse al nuevo chófer
    Y el nuevo chófer debería recibir la notificación
    Y el chófer anterior debería ser liberado del servicio

  Escenario: Quitar asignación de servicio
    Dado que existe un servicio asignado a un chófer
    Cuando selecciono el servicio
    Y pulso el botón "X" para quitar asignación
    Entonces el servicio debería quedar sin asignar
    Y debería volver a la lista de servicios pendientes
    Y el chófer debería ser liberado del servicio