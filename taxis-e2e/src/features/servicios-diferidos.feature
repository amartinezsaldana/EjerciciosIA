# language: es
Característica: Gestión de servicios diferidos
  Como gestor de la plataforma TIRE@TAXI
  Quiero gestionar servicios diferidos
  Para programar servicios futuros y controlar su activación

  Antecedentes:
    Dado que estoy autenticado en la plataforma TIRE@TAXI

  Escenario: Crear servicio diferido manual
    Dado que estoy en el formulario de alta de servicio
    Cuando completo los datos básicos del servicio
    Y marco la opción "¿Diferido?" que aparece a la derecha del formulario
    Y configuro la fecha y hora de realización futura
    Y guardo el servicio
    Entonces el servicio debería crearse como diferido
    Y debería aparecer en el apartado "Consultas/Servicios diferidos"
    Y el contador de diferidos en la cabecera debería incrementarse

  Escenario: Activar servicio diferido manualmente
    Dado que estoy en "Consultas/Servicios diferidos"
    Y existe al menos un servicio diferido
    Cuando pulso el botón de activación manual del servicio
    Entonces el servicio debería desaparecer de servicios diferidos
    Y debería aparecer en el apartado de gestión
    Y el contador de diferidos debería decrementarse

  Escenario: Programar salida automática de servicio diferido
    Dado que estoy en "Consultas/Servicios diferidos"
    Y existe un servicio diferido
    Cuando pulso el icono del calendario negro en la columna "Salida"
    Y configuro la fecha deseada de salida
    Y establezco el tiempo de aviso
    Y confirmo la programación
    Entonces el servicio debería quedar programado para salida automática
    Y debería activarse automáticamente en la fecha/hora configurada

  Escenario: Activación automática por tiempo programado
    Dado que existe un servicio diferido con salida programada
    Y ha llegado la fecha y hora programadas
    Entonces el servicio debería activarse automáticamente
    Y debería aparecer en el apartado de gestión
    Y debería desaparecer de servicios diferidos
    Y el contador de diferidos debería decrementarse

  Escenario: Editar servicio diferido
    Dado que estoy en "Consultas/Servicios diferidos"
    Y existe un servicio diferido
    Cuando despliego el servicio para ver detalles
    Y edito cualquier dato del servicio
    Y guardo los cambios
    Entonces los cambios deberían aplicarse
    Y el servicio debería permanecer como diferido hasta su activación

  Escenario: Recibir servicio diferido por envío telemático
    Dado que una compañía de asistencia envía un servicio telemáticamente
    Y el servicio está configurado como diferido
    Entonces el servicio debería crearse automáticamente como diferido
    Y debería aparecer en "Consultas/Servicios diferidos"
    Y el contador de diferidos en la cabecera debería incrementarse
    Y debería quedar programado según los parámetros recibidos

  Escenario: Visualizar detalles de servicio diferido
    Dado que estoy en "Consultas/Servicios diferidos"
    Y existe al menos un servicio diferido
    Cuando despliego el servicio
    Entonces debería ver todos los detalles del servicio
    Y debería ver la fecha/hora programada de activación
    Y debería ver el tiempo de aviso configurado