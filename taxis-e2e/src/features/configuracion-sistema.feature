# language: es
Característica: Configuración del sistema
  Como administrador del sistema
  Quiero configurar los parámetros operativos del sistema
  Para optimizar el funcionamiento según las necesidades

  Antecedentes:
    Dado que estoy autenticado como administrador en la plataforma

  Escenario: Configurar tiempo límite de demora
    Dado que estoy en la configuración del sistema
    Cuando accedo a la configuración de tiempos
    Y establezco el tiempo límite de demora en "15 minutos"
    Y guardo la configuración
    Entonces el sistema debería aplicar el nuevo límite
    Y los servicios que excedan este tiempo deberían marcarse con demora

  Escenario: Configurar guardado automático de servicios finalizados
    Dado que estoy en la pantalla de configuración
    Cuando accedo a la configuración de guardado
    Y establezco el tiempo de guardado de finalizados en "24 horas"
    Y activo el guardado automático
    Y guardo la configuración
    Entonces los servicios finalizados deberían archivarse automáticamente
    Y deberían desaparecer de la vista activa tras el tiempo configurado

  Escenario: Configurar filtros de pantalla por defecto
    Dado que estoy en la pantalla de gestión
    Cuando configuro los filtros deseados:
      | Filtro              | Valor        |
      | Estado servicios    | Todos        |
      | Vista por defecto   | Completa     |
      | Columnas visibles   | Personalizadas |
    Y presiono el botón de configuración
    Y selecciono "Guardar filtros pantalla actual"
    Y confirmo el guardado
    Entonces la configuración debería guardarse para futuras sesiones
    Y al iniciar sesión debería aplicarse automáticamente

  Escenario: Gestionar mensajes predefinidos
    Dado que estoy en la administración del sistema
    Cuando accedo a "Mensajes predefinidos"
    Y creo un nuevo mensaje predefinido:
      | Campo    | Valor                           |
      | Título   | Confirmación llegada            |
      | Mensaje  | He llegado al punto de recogida |
      | Categoría| Confirmaciones                  |
    Y guardo el mensaje
    Entonces el mensaje debería estar disponible para los gestores
    Y debería aparecer en la lista de mensajes rápidos

  Escenario: Configurar estados personalizados de chófer
    Dado que estoy en la administración de estados
    Cuando accedo a "Estados de chófer"
    Y creo un nuevo estado personalizado:
      | Campo       | Valor          |
      | Nombre      | En descanso    |
      | Color       | Amarillo       |
      | Descripción | Pausa laboral  |
      | Disponible  | No             |
    Y guardo el estado
    Entonces el estado debería estar disponible para asignar
    Y debería aparecer en las opciones de gestión de chóferes

  Escenario: Configurar parámetros de empresa
    Dado que estoy en la configuración de empresa
    Cuando modifico los datos de la compañía:
      | Campo           | Valor                    |
      | Razón social    | Taxis Madrid Centro SL  |
      | Dirección       | Gran Vía 123, Madrid     |
      | Teléfono        | 915551234                |
      | Email contacto  | info@taxismadrid.com     |
    Y guardo los cambios
    Entonces la información debería actualizarse en el sistema
    Y debería reflejarse en los informes y comunicaciones

  Escenario: Restaurar configuración por defecto
    Dado que tengo configuraciones personalizadas aplicadas
    Cuando accedo a la configuración general
    Y selecciono "Restaurar valores por defecto"
    Y confirmo la acción
    Entonces todas las configuraciones deberían volver a valores originales
    Y debería recibir confirmación de la restauración