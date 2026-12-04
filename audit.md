# Sesión 11 — Auditoría de calidad del CV web

**Proyecto:** Axel Sepulveda CV

**Fecha:** 3 de diciembre de 2026

**Revisor:** OpenCode

**Alcance:** index.html, css/styles.css, css/generated.css y js/interactions.js

## Qué encontró OpenCode al revisar

OpenCode encontró cuatro puntos que pueden afectar la experiencia cuando el CV
se publica fuera del entorno de práctica. Los hallazgos no cambian el contenido
profesional del portafolio; señalan riesgos de disponibilidad, rendimiento,
control de navegación y mantenimiento.

| Falla | Principio | Hallazgo de OpenCode |
| --- | --- | --- |
| 1 | Perceptible | Las imágenes usan rutas que comienzan con /publico/, pero esa carpeta no está versionada en este repositorio. |
| 2 | Rendimiento | Las tipografías se solicitan a Google Fonts; sin conexión, el navegador debe usar una fuente de respaldo. |
| 3 | Operable | cv.html redirige de forma automática a index.html, por lo que la persona visitante no controla esa navegación. |
| 4 | Robusto | La información de presentación está repartida entre HTML, CSS fuente y CSS generado; requiere conservar el orden de carga. |

## Falla 1 — Imágenes que dependen de una ruta externa al repositorio

**Principio:** Perceptible. La información visual debe poder mostrarse a todas
las personas y en cualquier entorno de publicación.

**Lo que encontró OpenCode:** Las tres imágenes de proyectos y las imágenes de
la galería apuntan a rutas con el prefijo /publico/. La carpeta publico no forma
parte de los archivos rastreados por Git en este proyecto.

**Por qué es una falla:** Si el sitio se publica en un servidor que no tenga esa
carpeta, las capturas no cargarán y las tarjetas perderán información visual.
Los textos alternativos ayudan, pero no reemplazan la evidencia visual del
proyecto.

**Acción recomendada:** Guardar las imágenes dentro del repositorio, por ejemplo
en una carpeta img, y cambiar las rutas para que sean relativas al proyecto.

## Falla 2 — Dependencia de tipografías externas

**Principio:** Rendimiento. La página debe mostrar su contenido con rapidez,
incluso cuando una dependencia externa tarde en responder.

**Lo que encontró OpenCode:** El documento carga las familias Manrope y DM Mono
desde Google Fonts mediante una conexión externa.

**Por qué es una falla:** Con una red lenta, bloqueada o sin conexión, el diseño
puede usar temporalmente la fuente de respaldo. Eso puede modificar el ancho de
los textos y provocar pequeños cambios visuales mientras cargan las fuentes.

**Acción recomendada:** Mantener las fuentes de respaldo ya declaradas y, si el
proyecto se publica de forma permanente, alojar localmente las fuentes usadas.

## Falla 3 — Redirección automática en cv.html

**Principio:** Operable. La navegación debe ser predecible y conservar el
control de la persona usuaria.

**Lo que encontró OpenCode:** El archivo cv.html contiene una redirección
automática hacia index.html.

**Por qué es una falla:** Quien abra directamente cv.html no verá una pantalla
intermedia ni podrá decidir si permanece en esa dirección. También puede volver
menos clara la navegación al usar los botones de historial del navegador.

**Acción recomendada:** Usar un enlace visible como alternativa, o retirar la
redirección si cv.html ya no es necesario como punto de entrada.

## Falla 4 — Orden obligatorio de las hojas de estilo

**Principio:** Robusto. La presentación debe seguir funcionando de forma
consistente cuando el proyecto se mantenga o se despliegue en otro entorno.

**Lo que encontró OpenCode:** El proyecto usa una hoja fuente, styles.css, y
una hoja generada, generated.css. La segunda añade estilos de foco y animación,
por lo que debe cargarse después de la primera.

**Por qué es una falla:** Si generated.css se carga antes de styles.css, los
estilos de la hoja fuente podrían reemplazar ajustes de accesibilidad o de
movimiento. Si no se carga, se pierde esa capa complementaria.

**Acción aplicada:** En index.html se enlaza primero css/styles.css y después
css/generated.css. La hoja generada incluye una regla de foco visible y solo
anima contenido cuando la persona no ha pedido reducir movimiento.

## Comprobaciones realizadas

1. Se verificó que index.html carga styles.css antes de generated.css.
2. Se validó la sintaxis de js/interactions.js.
3. Se revisaron las anclas internas, las etiquetas de controles y el enlace
   para saltar al contenido principal.
4. Se confirmó que las reglas de movimiento respetan
   prefers-reduced-motion.
