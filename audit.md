# Auditoría del portafolio CV

**Proyecto:** Axel Sepulveda CV  
**Fecha de revisión:** 3 de diciembre de 2026  
**Alcance:** index.html, css/styles.css, css/generated.css y js/interactions.js

## Resumen

El sitio se revisó para confirmar que su estructura, estilos e interacciones
correspondan con un portafolio curricular de una sola página. El resultado es
una interfaz adaptable con navegación interna, contenido semántico y controles
accesibles para las interacciones incluidas.

## Hallazgos verificados

| Área | Estado | Evidencia |
| --- | --- | --- |
| Estructura semántica | Aprobado | Se utilizan los elementos header, nav, main, section, article, aside y footer. |
| Jerarquía de títulos | Aprobado | Hay un único h1 y los bloques principales se organizan con h2. |
| Navegación interna | Aprobado | Los enlaces de navegación apuntan a identificadores existentes: perfil, proyectos y trayectoria. |
| Accesibilidad | Aprobado | Se incluyó enlace para saltar al contenido, textos alternativos en imágenes y etiquetas ARIA en los controles. |
| Interacciones | Aprobado | El bloque de perfil actualiza aria-expanded; la galería permite avanzar y retroceder con botones etiquetados. |
| Diseño adaptable | Aprobado | Hay puntos de quiebre para anchos de 900 px y 650 px. |
| Movimiento reducido | Aprobado | Se respeta prefers-reduced-motion para reducir transiciones y desplazamiento suave. |
| Hoja de estilos publicada | Aprobado | index.html carga css/generated.css, que importa la hoja fuente css/styles.css. |

## Pruebas realizadas

1. Validación sintáctica de js/interactions.js con node --check.
2. Verificación de que todas las anclas internas del documento tengan un
   identificador de destino.
3. Revisión de la presencia de reglas para diseño adaptable y movimiento
   reducido.
4. Revisión manual de los atributos alternativos de las imágenes y de las
   etiquetas de los botones.

## Pendientes recomendados

- Sustituir las imágenes de muestra por capturas finales de los proyectos
  cuando estén disponibles.
- Probar la página en un navegador con la ruta pública de imágenes configurada
  por el entorno de publicación.
- Añadir enlaces a repositorios o demostraciones de cada proyecto si se desea
  ampliar el portafolio.
