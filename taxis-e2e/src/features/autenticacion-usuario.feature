# language: es
Característica: Autenticación de usuario en la plataforma TIRE@TAXI
  Como usuario de la plataforma TIRE@TAXI
  Quiero acceder con mis credenciales
  Para gestionar los servicios de taxi

  Antecedentes:
    Dado que estoy en la página de login "https://taxi.tirea.es"

  Escenario: Acceso exitoso con credenciales válidas
    Dado que tengo credenciales válidas proporcionadas por SAU de Tirea
    Cuando ingreso mi usuario y contraseña
    Y presiono el botón de acceso
    Entonces debería acceder a la plataforma
    Y debería ver la pantalla principal de gestión

  Escenario: Acceso denegado con credenciales inválidas
    Dado que tengo credenciales inválidas
    Cuando ingreso usuario y/o contraseña incorrectos
    Y presiono el botón de acceso
    Entonces debería ver un mensaje de error
    Y debería permanecer en la página de login

  Escenario: Verificación de perfiles de usuario
    Dado que he accedido exitosamente a la plataforma
    Cuando verifico mi perfil de usuario
    Entonces debería tener permisos según mi rol:
      | perfil        | permisos                                          |
      | Administrador | Todos los permisos de la plataforma              |
      | Gestor        | Crear, asignar servicios y consultar histórico   |

  Escenario: Cerrar sesión de la aplicación
    Dado que estoy trabajando en la plataforma
    Cuando pulso el botón "Salir" en la parte derecha de la cabecera
    Entonces debería cerrar la sesión actual
    Y debería redirigirme a la pantalla inicial de login
    Y debería requerir credenciales para volver a acceder