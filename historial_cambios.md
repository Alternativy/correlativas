# Historial de cambios — Correlativas

**Repositorio:** [Alternativy/correlativas](https://github.com/Alternativy/correlativas)

**Período documentado:** desde el primer commit del 25 de diciembre de 2026 hasta el 26 de diciembre de 2026.

**Alcance:** evolución funcional, visual, académica y técnica registrada en el repositorio y en las iteraciones de desarrollo.

## 1. Inicio del proyecto y publicación

* Se incorporó la primera versión de la aplicación en el commit [`6adcf44`](https://github.com/Alternativy/correlativas/commit/6adcf44ccde608278c40a093ee38405c517c2a67), titulado **first commit**.

* Se reorganizó el archivo de entrada para que Netlify pudiera detectar correctamente la página principal:

  * Renombre del HTML inicial a `index`.

  * Posterior normalización a `index.html`.

  * Eliminación del archivo sin extensión una vez completado el cambio.

* Se corrigió la disposición general para que el pie de página permaneciera al final de la pantalla y se ajustara a distintos tamaños de viewport.

* Se incorporaron reglas responsive para la barra superior, panel de estadísticas, controles, selector de carreras, leyenda, árbol de correlativas, panel Civilopedia y landing.

* Se agregó soporte para `prefers-reduced-motion`, reduciendo animaciones y transiciones cuando el sistema operativo solicita movimiento reducido.

## 2. Interfaz y experiencia de uso

### Mejoras generales de interfaz

Se trabajó en una revisión visual de la aplicación, manteniendo la estética inspirada en Civilization y reforzando la jerarquía de lectura.

* Ajustes de tipografía, contraste, jerarquía visual y acentos dorados.

* Refinamiento de nodos de materias, conexiones y elementos de navegación del árbol.

* Mejoras en la presentación del HUD, las estadísticas y los controles.

* Ajustes de la landing y del selector de carreras.

* Mejoras de adaptación a pantallas pequeñas y accesibilidad.

* Conservación de la lógica académica y de los datos existentes durante la etapa de rediseño visual.

### Identidad de marca

Se reemplazó el nombre descriptivo **Visualizador de correlativas** por **Correlativas**.

* Título de la página: **Correlativas — El mapa de tu carrera**.

* Tagline: **El mapa de tu carrera**.

* Desarrollo de un lockup tipográfico con una **C** destacada, tipografía Cinzel y línea dorada.

* Uso de IBM Plex Sans para el tagline.

* Aplicación del logo y tagline en la landing, el selector de carreras y el encabezado de la aplicación.

* Fondo del lockup configurado como transparente.

* Se eliminó el botón redundante **Carreras** que aparecía junto al logo.

* Se ajustó el tamaño de los emblemas de carrera en el selector y en el encabezado de la aplicación.

## 3. Visualización de carreras y materias

### Organización académica

Se revisó la distribución de materias para que reflejara la estructura habitual de las carreras:

* Los primeros tres años corresponden a la Tecnicatura.

* El cuarto año corresponde a la Licenciatura.

* Se ajustó la ubicación de materias que estaban asignadas a un año incorrecto.

* Se incorporó un separador visual para distinguir el tramo de Tecnicatura del tramo de Licenciatura cuando corresponde.

* Se revisó el cálculo de la distribución de materias de Sociales para identificar el punto de transición entre ambos ciclos.

* Los idiomas se contemplan por separado para no alterar el cálculo del tramo previo a la Licenciatura.

### Simplificación de indicadores

Se retiraron elementos que agregaban información secundaria o ruido visual:

* Se ocultaron los tags que indicaban cuántas carreras compartían una materia.

* Se eliminó del HUD el indicador de cantidad de equivalencias compartidas.

* Se quitó el texto residual **“Equivalencias n comp.”**.

* Se mantuvieron los indicadores principales de promedio y avance académico.

### Avance de carrera

* Se incorporó una visualización circular del progreso académico en el emblema de carrera.

* El anillo representa el porcentaje de materias aprobadas sobre el total.

* Se añadió un tratamiento visual luminoso y se simplificaron los tramos del gradiente.

* Se incorporaron atributos accesibles, incluyendo una descripción del porcentaje y la cantidad de materias aprobadas.

## 4. Cuenta, autenticación y sincronización

### Supabase Auth

Se integró autenticación mediante Supabase:

* Inicio de sesión con correo electrónico y contraseña.

* Creación de cuenta.

* Inicio de sesión con Google.

* Persistencia y renovación automática de sesión.

* Detección de sesión al regresar desde el flujo OAuth.

* Redirección de Google OAuth al sitio de producción.

* Uso de la publishable key configurable desde los ajustes locales.

* Mensajes de estado cuando falta configuración o no se puede inicializar el cliente.

* Correcciones en la inicialización de Google Identity Services y en la visualización del estado de autenticación.

La configuración del proyecto utiliza el endpoint de Supabase correspondiente al proyecto de Correlativas. La clave pública se mantiene como configuración del cliente; no debe incluirse una clave secreta o service-role en el frontend.

### Rediseño de “Mi cuenta”

Se reorganizó el modal de cuenta para separar claramente identidad, estado de sincronización y acciones de respaldo.

* Presentación de la cuenta conectada y del correo electrónico.

* Indicador de sincronización automática.

* Acción **Guardar en la nube**.

* Acción **Recuperar desde la nube**.

* Acción para cerrar sesión.

* Ajustes de espaciado y adaptación del modal a pantallas pequeñas.

### Sincronización entre dispositivo y cuenta

Se implementó una estrategia de sincronización que conserva el progreso local y permite asociarlo a una cuenta de Supabase.

* Respaldo del progreso local antes de aplicar datos remotos.

* Sincronización automática entre el almacenamiento del dispositivo y la cuenta.

* Combinación de cambios locales y remotos cuando corresponde.

* Detección de conflictos por materia.

* En caso de conflicto, elección explícita entre conservar la versión del dispositivo o la versión de la cuenta.

* Sincronización de las carreras de Sociales, Publicidad y Audiovisión.

* Compatibilidad con respaldos generados por versiones anteriores.

* Sincronización del progreso importado después de aplicar una estructura de materias.

* Integración de la sincronización con los eventos de autenticación y creación de cuenta.

**Nota sobre Audiovisión:** su contenido permanece oculto para los usuarios y se conserva para uso personal y para una posible ampliación futura a otras facultades y universidades.

## 5. Responsive y accesibilidad

* Se reorganizó el HUD en pantallas medianas y pequeñas.

* Se permitió que las acciones de importar e iniciar sesión permanezcan visibles en resoluciones reducidas.

* Se ajustaron las acciones del encabezado a una grilla de dos columnas en móviles.

* Se mejoró el comportamiento responsive del selector, los controles, las estadísticas y el panel de información.

* Se añadieron etiquetas y descripciones accesibles al indicador circular de avance.

* Se respetó la preferencia del sistema por movimiento reducido.

## 6. Principales referencias del historial Git

Los siguientes commits permiten rastrear los hitos principales. La lista no reemplaza el historial completo de Git.

| Hito | Commit | 
| ----- | ----- | 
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

## 7. Criterios y decisiones que se mantienen

* La estructura de materias y correlatividades debe respetar el orden académico real de cada carrera.

* Para las carreras con ambos ciclos, los primeros tres años representan la Tecnicatura y el cuarto la Licenciatura.

* Audiovisión se conserva en el proyecto, pero no se muestra al público.

* La interfaz debe priorizar el mapa de correlatividades, el estado de cada materia y el avance de carrera, evitando contadores secundarios.

* El progreso debe permanecer disponible localmente y poder sincronizarse con la cuenta sin descartar datos ante conflictos.

* La identidad pública del producto es **Correlativas — El mapa de tu carrera**.

## 8. Actualizaciones del 26 de diciembre de 2026 (Derecho, equivalencias, legales y SEO)

### Expansión a Facultad de Derecho (UNLZ)

Se incorporaron las **6 carreras oficiales de la Facultad de Derecho (UNLZ)** y sus **140 materias** con correlatividades, llevando la aplicación a **24 carreras totales** (18 de Ciencias Sociales + 6 de Derecho):

* **Abogacía** (Grado · 6 años · 42 materias).

* **Licenciatura en Seguridad** (Licenciatura · ciclo de complementación · 2 años · 17 materias).

* **Licenciatura en Comercio Internacional y Aduanas** (Licenciatura · ciclo de complementación · 2 años · 18 materias).

* **Corredor de Comercio y Martillero Público** (Pregrado · 3 años · 23 materias).

* **Técnico Superior en Seguridad** (Tecnicatura · 3 años · 20 materias).

* **Despachante de Aduana** (Pregrado · 5 cuatrimestres · 20 materias).

Además se actualizaron el selector de carreras y la barra superior:

* Filtros por facultad (**Todas (24)**, **Ciencias Sociales (18)** y **Derecho (6)**) y por tipo (**Grado** y **Pregrado**).

* 6 emblemas SVG de carrera dedicados y enlaces oficiales a `derecho.unlz.edu.ar` en el pie de página.

* Subtítulo dinámico en el HUD (`UNLZ Derecho` / `UNLZ Sociales`).

* Ocultamiento del separador 3+1 exclusivo de Sociales en las carreras de Derecho.

### Ilustraciones de materias (`DER_ICONS` y `pickDerechoIcon`)

* Se detectó que la regla `/DER|LEG|POED|POLS|MIN/.test(id)` coincidía con el prefijo `DER_` y asignaba la balanza (`scale`) a casi todas las materias de Derecho.

* Se crearon **8 nuevos medallones SVG de 64×64** acordes al estilo visual del árbol (`gavel`, `pillar`, `shield`, `contract`, `ship`, `leaf`, `building`, `lock`), sumando **46 medallones** en total.

* Se agregó `pickDerechoIcon()` con clasificación temática por nombre: Derecho pasó a mostrar **26 ilustraciones distintas** y la balanza quedó reservada solo a **3 materias** (*Introducción al Derecho*, *Derechos Humanos* y *Filosofía del Derecho*).

### Organización por año oficial y panel de detalle

* Se agregó `buildDerechoLayout()` y soporte de encabezados `customYears` para respetar estrictamente el año oficial de cada plan en Derecho (sin alterar el acomodo original de Sociales).

* Se corrigió **6.° año de Abogacía**, que ahora muestra sus **4 materias exactas** (*Derecho Ambiental y de los Recursos Naturales*, *Derecho Internacional Privado*, *Seminario de Problemáticas Jurídicas Contemporáneas* y *Práctica Profesional III*).

* Se agregó un condicional en el panel lateral para **ocultar “Ver listado de programas (UNLZ)”** en las materias de Derecho que no cuentan con un PDF individual en `PROGRAM_URLS`.

* Se ajustó el texto informativo del panel de guardado para Derecho.

### Aislamiento de códigos y corrección del importador

* Se reemplazaron los 140 códigos numéricos secuenciales (`"1"`..`"42"`) de las materias de Derecho por `"—"` para evitar colisiones con códigos reales de SIU Guaraní de Ciencias Sociales (como `11`, `12`, `15`, `17`, `22`, `25`, etc.).

* Se agregó `isDerechoKey()` para aislar ambas facultades en `CODE_TO_SOC_KEY`, el índice del importador (`NORM_TO_ALL_KEYS`, `CODE_TO_ALL_KEYS`, `IMPORT_NAME_INDEX`) y `getAllEquivalentKeys()`.

* Verificado con pruebas de importación de 12 materias reales de Sociales: **0 coincidencias cruzadas** indebidas hacia Derecho.

### Equivalencias directas sólidas (Sociales ↔ Derecho)

Se implementó un motor dinámico de **solo lectura** dentro de `getSocRecord()` (sin duplicar registros en `localStorage` ni en Supabase; un registro directo con nota siempre prevalece):

* **Bidireccionales:**

  * *Metodología de la Investigación* (`MET`, `MET1` ↔ Abogacía, Lic. en Seguridad y Téc. en Seguridad).

  * *Sociología* (`SOC` ↔ Abogacía y Téc. en Seguridad).

  * *Economía* (`ECO` ↔ Abogacía, Corredor y Despachante).

* **Asimétricas en idiomas:**

  * *Inglés/Portugués Avanzado* (`ING2` / `POR2` en Sociales) → *Inglés/Portugués* en Despachante y Lic. en Comercio Internacional.

  * *Inglés/Portugués* (Derecho) → *Inglés/Portugués Inicial* (`ING1` / `POR1` en Sociales), nunca *Avanzado*.

* En el panel lateral se muestra un aviso indicando el origen de la equivalencia orientativa y que requiere trámite formal en SIU.

### Páginas legales (`privacidad.html` y `terminos.html`)

* Se crearon **`privacidad.html`** (Política de Privacidad alineada a la **Ley N.° 25.326** y AAIP) y **`terminos.html`** (Términos y Condiciones de Uso) con la misma identidad visual de **Correlativas**.

* Se simplificó la redacción eliminando jerga técnica innecesaria y quitando metadatos redundantes del encabezado y del footer.

* Se agregaron enlaces a **Términos** y **Privacidad** en el pie de página de `correlativas.html` y en el aviso de inicio de sesión dentro del modal de cuenta.

### SEO técnico, Open Graph, `sitemap.xml` y `robots.txt`

* Se actualizó el `<head>` de `correlativas.html` con `lang="es-AR"`, `<title>`, `meta description`, `keywords`, `robots`, `theme-color`, `canonical`, **favicon SVG inline** (`C` dorada sobre fondo oscuro), **Open Graph** y **Twitter/X Card** (previsualización en WhatsApp y redes), y **datos estructurados Schema.org (`WebApplication`)**.

* Se agregaron `canonical`, `robots`, `theme-color` y favicon en `privacidad.html` y `terminos.html`.

* Se generaron **`sitemap.xml`** (`/`, `/terminos.html`, `/privacidad.html`) y **`robots.txt`** apuntando a `https://correlativa.netlify.app/sitemap.xml`.


## 9. Actualizaciones del 26 de diciembre de 2026 (persistencia, cuenta y documentación legal)

### Persistencia del progreso en Supabase

* Se creó la tabla `public.student_progress` para almacenar el progreso académico asociado a cada usuario autenticado.
* El registro guarda el progreso en formato JSON, la última carrera seleccionada y la fecha de actualización.
* Se configuró una clave primaria vinculada a `auth.users`, con eliminación en cascada cuando se elimina la cuenta.
* Se habilitó Row Level Security (RLS) y políticas para que cada usuario autenticado solo pueda consultar, insertar, actualizar y eliminar su propio registro.
* Se otorgaron permisos de tabla al rol `authenticated` y se recargó el caché de esquema de PostgREST.
* Se agregó la migración versionada `supabase/migrations/20261226000000_create_student_progress.sql`.
* Se corrigió el error de sincronización que aparecía cuando la tabla todavía no existía en el esquema público.

### Eliminación de progreso y de cuenta

Se diferenciaron dos operaciones desde **Mi cuenta**:

* **Eliminar mis datos de progreso:** elimina el progreso sincronizado en la nube y los datos/resguardos locales del navegador actual, sin cerrar ni eliminar la cuenta.
* **Eliminar mi cuenta:** permite solicitar desde la propia aplicación la eliminación permanente del usuario autenticado de Supabase Auth.
* Se implementó la Edge Function `delete-account`, que valida el token de sesión y elimina exclusivamente al usuario correspondiente. La clave privilegiada permanece del lado del servidor.
* Tras la eliminación confirmada, el cliente cierra la sesión, limpia los datos locales del navegador actual y recarga la aplicación.
* La eliminación de la cuenta provoca también la eliminación en cascada del registro asociado en `student_progress`.
* Se reemplazó el antiguo botón de solicitud por correo por la acción directa **Eliminar mi cuenta**, con una confirmación previa de carácter irreversible.
* Se aclaró que eliminar la cuenta no elimina la cuenta de Google ni las copias locales almacenadas en otros dispositivos. Esas copias deben borrarse desde cada dispositivo.
* Se documentó que un error durante el proceso no debe interpretarse como confirmación de eliminación.

### Actualización de Términos y Condiciones y Política de Privacidad

* Se actualizaron `terminos.html` y `privacidad.html` para reflejar el funcionamiento real de la sincronización y de las dos opciones de eliminación.
* Los documentos distinguen entre los datos guardados localmente y el progreso asociado a una cuenta en la nube.
* La Política de Privacidad detalla los datos tratados, el uso de Supabase, Google y Netlify, el almacenamiento local, la conservación y las limitaciones de eliminación en otros dispositivos.
* Se incorporó información sobre los derechos de acceso, rectificación y supresión contemplados por la Ley 25.326, incluyendo los plazos legales correspondientes.
* Se actualizaron las vías de contacto y se eliminó la descripción obsoleta que presentaba la eliminación como un trámite exclusivamente manual por correo.

### Interfaz y recursos visuales

* Se actualizaron los iconos asociados a carreras para evitar que los emblemas de las licenciaturas se confundan con controles de reproducción o volumen.
* Se incorporó un control de volumen junto al título de la carrera y se retiró el antiguo icono independiente de sonido.
* Se agregaron o ajustaron los iconos de herramientas y tecnologías en las secciones correspondientes de la interfaz.

### Archivos técnicos relacionados

* `supabase/migrations/20261226000000_create_student_progress.sql`: creación de la tabla de progreso y sus políticas.
* `supabase/functions/delete-account/index.ts`: función de eliminación de la cuenta autenticada.
* `terminos.html`: términos actualizados.
* `privacidad.html`: política de privacidad actualizada.
