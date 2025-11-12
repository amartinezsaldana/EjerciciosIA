# language: es
Característica: Consulta de servicios históricos
  Como gestor de la plataforma
  Quiero consultar el historial de servicios realizados
  Para analizar el rendimiento y generar informes

  Antecedentes:
    Dado que estoy autenticado como gestor en la plataforma
    Y estoy en la sección "Consultas"

  Escenario: Buscar servicios por rango de fechas
    Dado que estoy en la consulta de servicios
    Cuando establezco el filtro de fechas:
      | Fecha inicio | Fecha fin  |
      | 01/09/2025   | 15/09/2025 |
    Y presiono el botón "Buscar"
    Entonces debería ver todos los servicios del período seleccionado
    Y los servicios deberían estar ordenados por fecha

  Escenario: Filtrar servicios por estado
    Dado que estoy consultando servicios históricos
    Cuando selecciono el filtro de estado "Finalizados"
    Y aplico el filtro
    Entonces debería ver solo los servicios finalizados
    Y cada servicio debería mostrar:
      | Campo              |
      | Fecha finalización |
      | Chófer asignado    |
      | Tiempo total       |
      | Cliente            |
      | Origen y destino   |

  Escenario: Buscar servicios por chófer específico
    Dado que estoy en la consulta de servicios
    Cuando ingreso el nombre del chófer "Juan García"
    Y presiono el botón "Buscar"
    Entonces debería ver todos los servicios realizados por ese chófer
    Y debería poder ver estadísticas del rendimiento del chófer

  Escenario: Visualizar detalles completos de un servicio histórico
    Dado que tengo una lista de servicios históricos
    Cuando selecciono un servicio específico
    Y presiono "Ver detalles"
    Entonces debería ver toda la información del servicio:
      | Información        |
      | Datos del cliente  |
      | Chófer asignado    |
      | Vehículo utilizado |
      | Tiempos de gestión |
      | Ruta realizada     |
      | Observaciones      |

  Escenario: Exportar datos de servicios
    Dado que tengo una consulta de servicios realizada
    Cuando selecciono la opción "Exportar"
    Y elijo el formato "Excel"
    Y confirmo la exportación
    Entonces debería descargarse un archivo con todos los datos
    Y el archivo debería contener las columnas configuradas