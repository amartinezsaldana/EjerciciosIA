# language: es
Característica: Administración de chóferes y vehículos
  Como administrador del sistema
  Quiero gestionar la información de chóferes y vehículos
  Para mantener actualizada la flota y los conductores

  Antecedentes:
    Dado que estoy autenticado como administrador en la plataforma
    Y estoy en la sección "Administración"

  Escenario: Crear nuevo chófer
    Dado que estoy en la gestión de chóferes
    Cuando presiono el botón "Nuevo chófer"
    Y completo el formulario con los datos del chófer:
      | Campo s         | Valor              |
      | Codigo chofer  | CH001              |
      | Nombre         | Juan               |
      | Apellido 1     | García             |
      | Telefono       | 666123456          |
      | NIF            | 12345678A          |
    Y presiono el botón "Guardar"
    Entonces el chófer debería crearse correctamente
    Y debería aparecer en la lista de chóferes

  Escenario: Actualizar estado de chófer
    Dado que existe un chófer en el sistema
    Cuando accedo a los detalles del chófer
    Y modifico el estado del chófer a:
      | Estado anterior | Estado nuevo  |
      | Disponible      | En servicio   |
      | En servicio     | No disponible |
      | No disponible   | Disponible    |
    Y guardo los cambios
    Entonces el estado del chófer debería actualizarse
    Y debería reflejarse en la vista de gestión

  Escenario: Registrar nuevo vehículo
    Dado que estoy en la gestión de vehículos
    Cuando presiono el botón "Nuevo vehículo"
    Y completo el formulario con los datos del vehículo:
      | Campo           | Valor      |
      | Codigo vehiculo | VH001      |
      | Matricula       | 1234ABC    |
      | Marca           | Toyota     |
      | Modelo          | Prius      |
      | Tipo            | Taxi       |
      | Rotulo          | Taxi-001   |
    Y presiono el botón "Guardar"
    Entonces el vehículo debería registrarse correctamente
    Y debería aparecer en la lista de vehículos

  Escenario: Asignar vehículo a chófer
    Dado que existe un chófer sin vehículo asignado
    Y existe un vehículo disponible
    Cuando accedo a los detalles del chófer
    Y selecciono un vehículo del desplegable
    Y confirmo la asignación
    Entonces el vehículo debería quedar asignado al chófer
    Y el estado del vehículo debería cambiar a "En uso"

  Escenario: Gestionar estados de vehículos
    Dado que existe un vehículo en el sistema
    Cuando accedo a la configuración de estados de vehículos
    Y modifico el estado del vehículo:
      | Estado actual  | Estado nuevo     |
      | Disponible     | En mantenimiento |
      | En uso         | Averiado         |
      | Averiado       | Disponible       |
    Y guardo los cambios
    Entonces el estado del vehículo debería actualizarse
    Y debería afectar a la disponibilidad para asignaciones

  Escenario: Configurar bases de operación
    Dado que estoy en la gestión de bases
    Cuando creo una nueva base con:
      | Campo        | Valor                   |
      | Descripcion  | Base Centro Madrid      |
      | Pais         | España                  |
      | Provincia    | Madrid                  |
      | Localidad    | Madrid                  |
      | Localizacion | Gran Vía 50, Madrid     |
    Y guardo la configuración
    Entonces la base debería crearse correctamente
    Y debería estar disponible para asignaciones