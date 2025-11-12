# language: es
Característica: Comunicación con chóferes
  Como gestor de la plataforma TIRE@TAXI
  Quiero comunicarme con los chóferes
  Para coordinar los servicios y mantener información actualizada

  Antecedentes:
    Dado que estoy autenticado en la plataforma TIRE@TAXI
    Y estoy en la pantalla de gestión

  Escenario: Enviar mensaje individual a chófer
    Dado que hay al menos un chófer en la lista
    Cuando pulso el icono del sobre junto al chófer deseado
    Y escribo un mensaje en la ventana emergente
    Y envío el mensaje
    Entonces el mensaje debería enviarse al chófer
    Y debería confirmarse el envío exitoso

  Escenario: Enviar mensaje masivo a todos los chóferes
    Cuando pulso el icono del sobre de mensaje masivo
    Y escribo un mensaje en la ventana emergente
    Y envío el mensaje
    Entonces el mensaje debería enviarse a todos los chóferes de la empresa
    Y debería confirmarse el envío masivo exitoso

  Escenario: Recibir mensaje de chófer
    Dado que un chófer ha enviado un mensaje
    Entonces el icono de mensajes junto al chófer debería aparecer en rojo
    Y el contador de mensajes en la cabecera debería incrementarse
    Cuando pulso sobre el icono de mensajes rojo del chófer
    Entonces debería poder leer el mensaje recibido
    Y debería tener la opción de responder

  Escenario: Leer mensajes pendientes desde la cabecera
    Dado que hay mensajes pendientes de chóferes
    Y el contador de mensajes en la cabecera muestra mensajes sin leer
    Cuando pulso sobre el icono de mensajes en la cabecera
    Entonces debería abrirse una ventana con todos los mensajes pendientes
    Y debería ver el chófer remitente y el contenido de cada mensaje
    Y debería poder responder a cada mensaje

  Escenario: Usar mensajes predefinidos
    Dado que existen mensajes predefinidos configurados
    Cuando inicio el envío de un mensaje a un chófer
    Y selecciono un mensaje predefinido de la lista
    Entonces el contenido predefinido debería aparecer en el campo de mensaje
    Y debería poder editarlo antes de enviarlo