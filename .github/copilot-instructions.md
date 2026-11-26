# Instrucciones para Copilot

## Propósito del proyecto

Este proyecto es un sitio web estático y responsive para el estudio creativo digital **Forma**. Está construido únicamente con HTML5, CSS3 y JavaScript, sin frameworks ni herramientas de compilación.

## Estructura

- `index.html`: contiene toda la estructura semántica y el contenido visible.
- `styles.css`: contiene los estilos globales, el tema oscuro, las composiciones visuales y el diseño responsive.
- `script.js`: contiene las interacciones del menú móvil, el selector de tema, el año del pie y el reloj.
- `Ejercicios/`: carpeta reservada para ejercicios; no debe modificarse salvo que la tarea lo indique.
- `README.md`: documenta el proyecto y sus instrucciones de uso.

## Convenciones generales

- Mantén el código sencillo, accesible y fácil de entender.
- Conserva el idioma español en textos visibles, etiquetas, comentarios y documentación.
- Realiza cambios pequeños y relacionados con la solicitud.
- No añadas frameworks, paquetes ni dependencias innecesarios.
- No introduzcas procesos de compilación ni sistemas de construcción.
- No sustituyas ni elimines funcionalidades existentes sin indicación expresa.
- Comenta únicamente cuando una parte del código no sea evidente por sí misma.

## HTML

- Usa elementos semánticos como `header`, `main`, `section`, `article`, `footer` y `aside`.
- Conserva las relaciones entre encabezados: un `h1` principal y niveles inferiores coherentes.
- Añade atributos `aria-*` en elementos interactivos cuando sean necesarios.
- Mantén los enlaces internos con identificadores existentes.
- Usa `lang="es"` y conserva la metadata básica del documento.
- No dupliques IDs.
- Cuando añadas elementos interactivos, asegúrate de que funcionen con teclado y tengan estados visibles de foco.

## CSS

- Sigue el enfoque visual actual: colores suaves, tipografía geométrica, bordes limpios y composición asimétrica.
- Mantén las variables principales de `:root` y `body[data-theme="dark"]`.
- Usa las variables CSS existentes para conservar la coherencia entre temas.
- Respeta la tipografía actual: `DM Sans` para texto general y `Space Grotesk` para titulares y elementos de marca.
- Conserva el diseño adaptable mediante media queries.
- Incluye una resolución apropiada para pantallas móviles en tareas que afecten a la presentación.
- Comprueba que exista una alternativa coherente para `prefers-reduced-motion`.
- Evita tamaños fijos innecesarios y prioriza flexbox, grid y unidades relativas.

## JavaScript

- Utiliza JavaScript plano y compatible con navegadores modernos.
- Añade comprobaciones antes de manipular elementos que puedan no existir.
- Mantén el uso de `querySelector` y las constantes descriptivas ya presentes.
- Usa listeners en elementos individuales y evita atributos `onclick` dentro del HTML.
- Conserva los estados ARIA al modificar el menú y el tema.
- Actualiza el reloj mediante `setInterval` sin bloquear la interfaz.
- No uses librerías externas salvo que la tarea las requiera expresamente.

## Tema claro y oscuro

- El tema activo se representa con `body[data-theme="dark"]`.
- El conmutador debe actualizar:
  - `aria-pressed`
  - `aria-label`
  - el icono visible
  - la etiqueta visible
- Los nuevos colores deben definirse como variables CSS, tanto en el tema claro como en el oscuro cuando corresponda.
- No se requiere persistencia del tema salvo que se solicite explícitamente.

## Navegación móvil

- El menú usa `menuToggle` y `mainNav`.
- Mantén sincronizados `aria-expanded`, `aria-label` y la clase `is-open`.
- El menú debe cerrarse al seleccionar un enlace.
- Conserva una forma clara de abrir y cerrar el menú con teclado.

## Responsive y accesibilidad

- Usa los puntos de ruptura existentes como referencia: especialmente `760px` y `430px`.
- Verifica el aspecto en escritorio y móvil.
- Conserva contraste suficiente entre texto y fondo.
- Utiliza texto alternativo o etiquetas ARIA solo cuando aporten información al usuario.
- Evita introducir animaciones prolongadas o que puedan afectar a usuarios con movimiento reducido.

## Validación

- Antes de finalizar, revisa que no haya errores visibles en la consola.
- Comprueba el menú móvil, el cambio de tema y el reloj.
- Verifica que los enlaces internos lleguen a las secciones correspondientes.
- Abre el sitio con un servidor local o mediante Live Server cuando sea posible.
- Comprueba que los cambios no rompan el diseño responsive ni la navegación por teclado.