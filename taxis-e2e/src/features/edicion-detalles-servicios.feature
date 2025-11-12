# language: es
Característica: Edición y detalles de servicios
  Como gestor de la plataforma TIRE@TAXI
  Quiero editar y consultar detalles de servicios
  Para mantener información actualizada y completa

  Antecedentes:
    Dado que estoy autenticado en la plataforma TIRE@TAXI

  Escenario: Ver detalles completos de un servicio
    Dado que estoy en la pantalla de gestión
    Y existe al menos un servicio
    Cuando pulso el icono "+" del servicio
    Y hago doble click sobre la línea del servicio
    Entonces debería ver todos los datos detallados del servicio
    Y debería ver las opciones disponibles para ese servicio

  Escenario: Editar servicio desde detalles
    Dado que he desplegado los detalles de un servicio
    Cuando pulso "Editar ficha"
    Y modifico los datos del servicio
    Y guardo los cambios
    Entonces el servicio debería actualizarse
    Y los cambios deberían reflejarse en la lista

  Escenario: Edición rápida de lugar de recogida
    Dado que estoy en la pantalla de gestión
    Y existe un servicio
    Cuando pulso sobre el campo "Lugar recogida" sombreado
    Y modifico la dirección
    Y guardo los cambios
    Entonces la dirección debería actualizarse
    Y debería reflejarse inmediatamente en la lista

  Escenario: Duplicar servicio existente
    Dado que existe un servicio en el sistema
    Cuando accedo a las opciones del servicio
    Y selecciono "Duplicar servicio"
    Entonces debería abrirse el formulario de alta
    Y debería contener todos los datos del servicio original
    Y debería poder modificar los datos antes de crear el nuevo servicio

  Escenario: Anular servicio no asignado
    Dado que existe un servicio sin asignar a chófer
    Cuando accedo a las opciones del servicio
    Y selecciono "Anular"
    Entonces el servicio debería marcarse como anulado
    Y debería desaparecer de la lista de servicios activos

  Escenario: Confirmar finalización de servicio
    Dado que existe un servicio finalizado
    Cuando accedo a las opciones del servicio
    Y selecciono "Confirmar finalización/anulación"
    Entonces el servicio debería desaparecer del apartado gestión
    Y debería quedar registrado en el histórico

  Escenario: Ver hoja de ruta de servicio
    Dado que existe un servicio
    Cuando accedo a las opciones del servicio
    Y selecciono "Hoja de ruta"
    Entonces debería ver los datos completos de la hoja de ruta
    Y debería incluir toda la información del recorrido