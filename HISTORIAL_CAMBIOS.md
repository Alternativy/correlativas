# Historial de cambios — Correlativas

**Repositorio:** [Alternativy/correlativas](https://github.com/Alternativy/correlativas)  
**Período documentado:** desde el primer commit del 25 de diciembre de 2026 hasta el 26 de diciembre de 2026.  
**Alcance:** evolución funcional, visual, académica y técnica registrada en el repositorio y en las iteraciones de desarrollo.

---

## 1. Inicio del proyecto y publicación

- Se incorporó la primera versión de la aplicación en el commit [`6adcf44`](https://github.com/Alternativy/correlativas/commit/6adcf44ccde608278c40a093ee38405c517c2a67), titulado **first commit**.
- Se reorganizó el archivo de entrada para que Netlify pudiera detectar correctamente la página principal:
  - Renombre del HTML inicial a `index`.
  - Posterior normalización a `index.html`.
  - Eliminación del archivo sin extensión una vez completado el cambio.
- Se corrigió la disposición general para que el pie de página permaneciera al final de la pantalla y se ajustara a distintos tamaños de viewport.
- Se incorporaron reglas responsive para la barra superior, panel de estadísticas, controles, selector de carreras, leyenda, árbol de correlativas, panel Civilopedia y landing.
- Se agregó soporte para `prefers-reduced-motion`, reduciendo animaciones y transiciones cuando el sistema operativo solicita movimiento reducido.

## 2. Interfaz y experiencia de uso

### Mejoras generales de interfaz

Se trabajó en una revisión visual de la aplicación, manteniendo la estética inspirada en Civilization y reforzando la jerarquía de lectura.

- Ajustes de tipografía, contraste, jerarquía visual y acentos dorados.
- Refinamiento de nodos de materias, conexiones y elementos de navegación del árbol.
- Mejoras en la presentación del HUD, las estadísticas y los controles.
- Ajustes de la landing y del selector de carreras.
- Mejoras de adaptación a pantallas pequeñas y accesibilidad.
- Conservación de la lógica académica y de los datos existentes durante la etapa de rediseño visual.

### Identidad de marca

Se reemplazó el nombre descriptivo **Visualizador de correlativas** por **Correlativas**.

- Título de la página: **Correlativas — El mapa de tu carrera**.
- Tagline: **El mapa de tu carrera**.
- Desarrollo de un lockup tipográfico con una **C** destacada, tipografía Cinzel y línea dorada.
- Uso de IBM Plex Sans para el tagline.
- Aplicación del logo y tagline en la landing, el selector de carreras y el encabezado de la aplicación.
- Fondo del lockup configurado como transparente.
- Se eliminó el botón redundante **Carreras** que aparecía junto al logo.
- Se ajustó el tamaño de los emblemas de carrera en el selector y en el encabezado de la aplicación.

## 3. Visualización de carreras y materias

### Organización académica

Se revisó la distribución de materias para que reflejara la estructura habitual de las carreras:

- Los primeros tres años corresponden a la Tecnicatura.
- El cuarto año corresponde a la Licenciatura.
- Se ajustó la ubicación de materias que estaban asignadas a un año incorrecto.
- Se incorporó un separador visual para distinguir el tramo de Tecnicatura del tramo de Licenciatura cuando corresponde.
- Se revisó el cálculo de la distribución de materias de Sociales para identificar el punto de transición entre ambos ciclos.
- Los idiomas se contemplan por separado para no alterar el cálculo del tramo previo a la Licenciatura.

### Simplificación de indicadores

Se retiraron elementos que agregaban información secundaria o ruido visual:

- Se ocultaron los tags que indicaban cuántas carreras compartían una materia.
- Se eliminó del HUD el indicador de cantidad de equivalencias compartidas.
- Se quitó el texto residual **“Equivalencias n comp.”**.
- Se mantuvieron los indicadores principales de promedio y avance académico.

### Avance de carrera

- Se incorporó una visualización circular del progreso académico en el emblema de carrera.
- El anillo representa el porcentaje de materias aprobadas sobre el total.
- Se añadió un tratamiento visual luminoso y se simplificaron los tramos del gradiente.
- Se incorporaron atributos accesibles, incluyendo una descripción del porcentaje y la cantidad de materias aprobadas.

## 4. Cuenta, autenticación y sincronización

### Supabase Auth

Se integró autenticación mediante Supabase:

- Inicio de sesión con correo electrónico y contraseña.
- Creación de cuenta.
- Inicio de sesión con Google.
- Persistencia y renovación automática de sesión.
- Detección de sesión al regresar desde el flujo OAuth.
- Redirección de Google OAuth al sitio de producción.
- Uso de la publishable key configurable desde los ajustes locales.
- Mensajes de estado cuando falta configuración o no se puede inicializar el cliente.
- Correcciones en la inicialización de Google Identity Services y en la visualización del estado de autenticación.

La configuración del proyecto utiliza el endpoint de Supabase correspondiente al proyecto de Correlativas. La clave pública se mantiene como configuración del cliente; no debe incluirse una clave secreta o service-role en el frontend.

### Rediseño de “Mi cuenta”

Se reorganizó el modal de cuenta para separar claramente identidad, estado de sincronización y acciones de respaldo.

- Presentación de la cuenta conectada y del correo electrónico.
- Indicador de sincronización automática.
- Acción **Guardar en la nube**.
- Acción **Recuperar desde la nube**.
- Acción para cerrar sesión.
- Ajustes de espaciado y adaptación del modal a pantallas pequeñas.

### Sincronización entre dispositivo y cuenta

Se implementó una estrategia de sincronización que conserva el progreso local y permite asociarlo a una cuenta de Supabase.

- Respaldo del progreso local antes de aplicar datos remotos.
- Sincronización automática entre el almacenamiento del dispositivo y la cuenta.
- Combinación de cambios locales y remotos cuando corresponde.
- Detección de conflictos por materia.
- En caso de conflicto, elección explícita entre conservar la versión del dispositivo o la versión de la cuenta.
- Sincronización de las carreras de Sociales, Publicidad y Audiovisión.
- Compatibilidad con respaldos generados por versiones anteriores.
- Sincronización del progreso importado después de aplicar una estructura de materias.
- Integración de la sincronización con los eventos de autenticación y creación de cuenta.

**Nota sobre Audiovisión:** su contenido permanece oculto para los usuarios y se conserva para uso personal y para una posible ampliación futura a otras facultades y universidades.

## 5. Responsive y accesibilidad

- Se reorganizó el HUD en pantallas medianas y pequeñas.
- Se permitió que las acciones de importar e iniciar sesión permanezcan visibles en resoluciones reducidas.
- Se ajustaron las acciones del encabezado a una grilla de dos columnas en móviles.
- Se mejoró el comportamiento responsive del selector, los controles, las estadísticas y el panel de información.
- Se añadieron etiquetas y descripciones accesibles al indicador circular de avance.
- Se respetó la preferencia del sistema por movimiento reducido.

## 6. Principales referencias del historial Git

Los siguientes commits permiten rastrear los hitos principales. La lista no reemplaza el historial completo de Git.

| Hito | Commit |
|---|---|
| Primer commit | [6adcf44](https://github.com/Alternativy/correlativas/commit/6adcf44ccde608278c40a093ee38405c517c2a67) |
| Ajustes responsive y footer | [969d0b3](https://github.com/Alternativy/correlativas/commit/969d0b31dee7e710f6adb6bc9d794973ba5e10a6) |
| Autenticación Supabase y Google | [3dc2f07](https://github.com/Alternativy/correlativas/commit/3dc2f072080241c86deec42e200e1d1d901aa295) |
| Rediseño del modal de cuenta | [93213c0](https://github.com/Alternativy/correlativas/commit/93213c0edaf84fff765bcbb8558f688f60578290) |
| Sincronización local/cuenta | [1be591c](https://github.com/Alternativy/correlativas/commit/1be591c5a90ac5763d2debc233bbd1383546b2ba) |
| Indicador circular de avance | [4249a10](https://github.com/Alternativy/correlativas/commit/4249a101f3d264791ba82b67aaa4caca27ecfa2b) |
| Identidad Correlativas | [0176dfc](https://github.com/Alternativy/correlativas/commit/0176dfc8c9e365826de83feeeebabaf8057bb72d) |
| Logo y tagline en selector y app | [98cad20](https://github.com/Alternativy/correlativas/commit/98cad209568cdd8c4573d777d0f55052317f0f7a) |
| Separación Tecnicatura/Licenciatura | [7f11454](https://github.com/Alternativy/correlativas/commit/7f114546d4eaa0111786229f02b3856fc85f3451) |
| Eliminación de tags de carreras compartidas | [f7a1a35](https://github.com/Alternativy/correlativas/commit/f7a1a359175ade596b856e5a791b651e8cc93a26) |
| Eliminación del contador de equivalencias | [46d86d3](https://github.com/Alternativy/correlativas/commit/46d86d329a1d32890b473cf7a6ccf1754c779173) |
| Acciones visibles en pantallas pequeñas | [f010567](https://github.com/Alternativy/correlativas/commit/f01056782f29eb6edf6a92f1e0f769dc59ad24a5) |

---

## 7. Criterios y decisiones que se mantienen

- La estructura de materias y correlatividades debe respetar el orden académico real de cada carrera.
- Para las carreras con ambos ciclos, los primeros tres años representan la Tecnicatura y el cuarto la Licenciatura.
- Audiovisión se conserva en el proyecto, pero no se muestra al público.
- La interfaz debe priorizar el mapa de correlatividades, el estado de cada materia y el avance de carrera, evitando contadores secundarios.
- El progreso debe permanecer disponible localmente y poder sincronizarse con la cuenta sin descartar datos ante conflictos.
- La identidad pública del producto es **Correlativas — El mapa de tu carrera**.
