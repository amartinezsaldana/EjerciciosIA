# language: es
Característica: Administración de empresa y configuraciones
  Como administrador de la plataforma TIRE@TAXI
  Quiero gestionar la configuración empresarial
  Para personalizar el sistema según las necesidades del negocio

  Antecedentes:
    Dado que estoy autenticado como administrador en la plataforma TIRE@TAXI

  Escenario: Configurar datos de razón social
    Dado que estoy en "Administración/Razón social"
    Cuando configuro los datos de la empresa:
      | campo         | valor                    |
      | razon_social  | Taxi Express Madrid S.L. |
      | cif_nif       | B12345678                |
      | provincia     | Madrid                   |
      | poblacion     | Madrid                   |
      | codigo_postal | 28001                    |
      | direccion     | Calle Principal 123      |
    Y guardo la configuración
    Entonces los datos deberían actualizarse
    Y deberían reflejarse en todos los documentos y comunicaciones

  Escenario: Gestionar relaciones con compañías aseguradoras
    Dado que estoy en "Administración/Empresa-Compañías"
    Cuando doy de alta una nueva relación con compañía:
      | campo            | valor                |
      | Empresa          | Seguros Generales SA |
      | compañia         | Juan Pérez           |
      | codigo_proveedor | PROV001              |
      | cif              | A12345678            |
    Y configuro los parámetros de integración
    Entonces la relación debería establecerse
    Y debería poder recibir encargos de esta compañía

  Escenario: Configurar visualización de hoja de ruta
    Dado que estoy en "Administración/Empresa-Compañías"
    Cuando configuro los datos de visualización de hoja de ruta
    Y establezco los campos que deben aparecer
    Y defino el formato de presentación
    Y guardo la configuración
    Entonces las hojas de ruta deberían generarse con el formato definido
    Y deberían incluir solo los campos configurados

  Escenario: Gestionar configuración de bases
    Dado que estoy en "Administración/Bases"
    Cuando creo una nueva base:
      | campo       | valor                    |
      | nombre      | Base Central Madrid      |
      | direccion   | Avenida de América 50    |
      | telefono    | 914567890                |
      | responsable | María García             |
    Y configuro los parámetros operativos
    Entonces la base debería crearse exitosamente
    Y debería estar disponible para asignar servicios

  Escenario: Crear y gestionar mensajes predefinidos
    Dado que estoy en "Administración/Mensajes predefinidos"
    Cuando creo un nuevo mensaje predefinido:
      | campo   | valor                                |
      | empresa | Taxi Express Madrid S.L.             |
      | mensaje | Disculpe, llevo 5 min de retraso... |
    Y guardo el mensaje
    Entonces debería estar disponible en la lista de mensajes
    Y los gestores deberían poder usarlo para comunicarse con chóferes

  Escenario: Configurar estados personalizados de servicio
    Dado que estoy en "Administración/Estados de servicio"
    Cuando creo un nuevo estado:
      | campo          | valor               |
      | nombre         | En reparación       |
      | codigo_estado  | REP                 |
      | orden          | 15                  |
      | descripcion    | Vehículo en taller  |
    Y defino el comportamiento del estado
    Entonces el estado debería estar disponible
    Y debería respetar el orden configurado en las listas

  Escenario: Configurar estados de chófer
    Dado que estoy en "Administración/Estados de chófer"
    Cuando creo un nuevo estado con:
      | campo       | valor         |
      | nombre      | En descanso   |
      | activo      | No            |
      | descripcion | Pausa laboral |
    Y guardo el estado
    Entonces el estado debería estar disponible para asignar a chóferes
    Y debería respetar la configuración de activo/inactivo

  Escenario: Configurar estados de vehículos
    Dado que estoy en "Administración/Estados de vehículos"
    Cuando creo un nuevo estado de vehículo:
      | campo       | valor            |
      | nombre      | Mantenimiento    |
      | activo      | No               |
      | descripcion | En revisión      |
    Y guardo el estado
    Entonces el estado debería estar disponible para asignar a vehículos
    Y debería respetar la configuración de activo/inactivo