# Forma — Ideas que toman forma !!!!!

Sitio web estático y responsive para **Forma**, un estudio creativo digital. La página presenta los servicios de estrategia, diseño y desarrollo, así como una sección sobre el proceso de trabajo.

## Características

- Diseño adaptable para escritorio, tablet y dispositivos móviles.
- Menú de navegación desplegable en pantallas pequeñas.
- Modo claro y modo oscuro con conmutador interactivo.
- Reloj analógico y hora local actualizados cada segundo.
- Año actual generado dinámicamente en el pie de página.
- Accesibilidad básica mediante navegación por teclado, etiquetas ARIA y soporte de movimiento reducido.
- Tipografías web cargadas desde Google Fonts.

## Tecnologías

- HTML5
- CSS3
- JavaScript ES6
- Google Fonts

No utiliza framework, gestor de paquetes ni proceso de compilación.

## Estructura del proyecto

```text
mi-web/
├── index.html       # Estructura y contenido de la página
├── styles.css       # Estilos, tema oscuro y diseño responsive
├── script.js        # Menú, tema, año y reloj
├── Ejercicios/      # Carpeta reservada para ejercicios
└── README.md        # Documentación del proyecto
```

## Uso

### Abrir directamente

Abre `index.html` en un navegador web.

### Ejecutar con un servidor local

Desde la raíz del proyecto, puedes usar la extensión Live Server de VS Code o iniciar un servidor mediante Python:

```bash
python -m http.server 8000
```

Después, visita:

```text
http://localhost:8000
```

## Secciones

- **Inicio:** presentación principal del estudio y llamada a la acción.
- **Qué hacemos:** servicios de estrategia, diseño y desarrollo.
- **Cómo lo hacemos:** descripción del método de trabajo.
- **Contacto:** enlace directo por correo electrónico.

## Personalización

### Contenido

Modifica los textos, enlaces y elementos semánticos en `index.html`.

### Apariencia

Los colores principales y los temas claro y oscuro se encuentran como variables CSS al principio de `styles.css`.

### Comportamiento

La interacción del menú, el cambio de tema y el reloj están implementados en `script.js`.

## Compatibilidad

La interfaz está diseñada con técnicas modernas de HTML, CSS y JavaScript. Para obtener el mejor resultado, se recomienda utilizar una versión actualizada de Chrome, Edge, Firefox o Safari.