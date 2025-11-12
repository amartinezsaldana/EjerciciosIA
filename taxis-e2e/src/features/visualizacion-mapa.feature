# language: es
Característica: Visualización y navegación en mapa
  Como gestor de la plataforma TIRE@TAXI
  Quiero visualizar vehículos y servicios en el mapa
  Para tener control visual de la operación

  Antecedentes:
    Dado que estoy autenticado en la plataforma TIRE@TAXI
    Y estoy en la pantalla de gestión

  Escenario: Ver mapa en ventana principal
    Dado que estoy en la vista de "servicios, mapa y chóferes"
    Entonces debería ver el mapa a la derecha de la pantalla
    Y debería mostrar las posiciones de los vehículos
    Y debería mostrar iconos diferenciados según el estado del servicio

  Escenario: Abrir mapa en nueva ventana
    Cuando pulso el botón "Ver Mapa" en la parte superior derecha
    Entonces debería abrirse una nueva ventana del navegador
    Y debería mostrar todos los vehículos de la empresa en el mapa
    Y debería tener funcionalidad de búsqueda de posición
    Y debería permitir seguimiento en tiempo real

  Escenario: Ver recorrido de servicio en mapa
    Dado que existe un servicio asignado a un chófer
    Cuando selecciono el servicio
    Entonces el mapa debería mostrar:
      | elemento                     | descripción                                    |
      | posición_actual_vehículo     | Donde se encuentra actualmente el vehículo    |
      | punto_recogida_cliente       | Ubicación donde recoger al cliente            |
      | recorrido_recomendado        | Ruta desde vehículo hasta cliente             |

  Escenario: Ver iconos diferenciados de servicios
    Dado que hay servicios en diferentes estados
    Entonces debería ver iconos diferenciados en el mapa según:
      | estado_servicio    | icono_asociado                        |
      | pendiente         | Icono específico para servicios nuevos|
      | asignado          | Icono de servicio asignado             |
      | en_curso          | Icono de servicio en progreso          |
      | finalizado        | Icono de servicio completado           |
      | con_demora        | Icono destacado para demoras           |
    Y cada tipo de servicio debería tener su icono distintivo

  Escenario: Ver información de vehículo en mapa
    Dado que hay vehículos visibles en el mapa
    Cuando pulso sobre un chófer sin seleccionar ningún servicio
    Entonces debería ver la posición del vehículo en el mapa
    Y debería mostrar datos de velocidad
    Y debería mostrar estado de movimiento
    Y debería mostrar fecha de envío de la última coordenada