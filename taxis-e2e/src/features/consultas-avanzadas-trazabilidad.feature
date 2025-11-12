# language: es
Característica: Consultas avanzadas y trazabilidad
  Como gestor de la plataforma TIRE@TAXI
  Quiero realizar consultas avanzadas y ver trazabilidad
  Para analizar el desempeño y obtener información detallada

  Antecedentes:
    Dado que estoy autenticado en la plataforma TIRE@TAXI

  Escenario: Consultar trazabilidad desde servicios históricos
    Dado que estoy en "Consultas/Servicios"
    Y existe un servicio en la lista
    Cuando despliego el servicio
    Y selecciono la opción "Trazabilidad"
    Entonces debería abrirse el mapa con el recorrido realizado
    Y debería ver el recorrido completo del vehículo para ese expediente
    Y debería incluir todos los puntos de la ruta recorrida

  Escenario: Consultar trazabilidad de chófer en mapa
    Dado que estoy en "Consultas/Mapa"
    Cuando selecciono un chófer específico
    Y configuro el intervalo de fechas para la consulta
    Y aplico la consulta de trazabilidad
    Entonces debería ver el recorrido completo del chófer en el mapa
    Y debería mostrar todos los estados por los que pasó
    Y debería mostrar los kilómetros recorridos
    Y debería incluir datos significativos del servicio

  Escenario: Consultar trazabilidad de servicio específico
    Dado que estoy en "Consultas/Mapa"
    Cuando selecciono un servicio específico
    Y configuro el período de consulta
    Y solicito la trazabilidad del servicio
    Entonces debería ver el recorrido completo en el mapa
    Y debería mostrar la ruta desde origen hasta destino
    Y debería incluir tiempos de cada etapa del servicio
    Y debería mostrar las paradas y desvíos realizados
