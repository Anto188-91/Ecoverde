# 🌱 EcoVerde – Proyecto final de E-commerce

## Sobre el proyecto

EcoVerde es un proyecto web educativo orientado a promover hábitos de consumo responsables y el cuidado del medioambiente. En esta versión final, el sitio incorpora un catálogo dinámico de productos, un carrito de compras interactivo y persistencia de datos en el navegador.

## Tecnologías utilizadas

- HTML5 semántico
- CSS3
- Bootstrap 5
- Flexbox y CSS Grid
- Media Queries y diseño responsive
- JavaScript
- Fetch API y API REST
- localStorage
- Formspree
- Google Fonts
- GitHub Pages

## Funcionalidades

- Catálogo de productos obtenido desde DummyJSON mediante `fetch`.
- Tarjetas de productos generadas dinámicamente en el DOM.
- Agregar productos al carrito.
- Incrementar y disminuir cantidades.
- Eliminar productos individuales y vaciar el carrito.
- Cálculo automático de subtotales, total y cantidad de artículos.
- Persistencia del carrito mediante `localStorage`.
- Simulación de finalización de compra (no procesa pagos reales).
- Formulario de contacto con validación HTML y JavaScript, conectado a Formspree.
- Diseño adaptable a computadoras, tablets y celulares.
- Mejoras de accesibilidad: textos alternativos, etiquetas de formulario, navegación por teclado y mensajes accesibles.

## API utilizada

El catálogo consume la API pública DummyJSON:

`https://dummyjson.com/products?limit=12`

Los importes que devuelve la API están expresados en dólares estadounidenses (USD) y se muestran como valores de demostración. No representan precios reales de EcoVerde.

## Estructura del proyecto

```text
Ecoverde/
├── index.html
├── styles.css
├── script.js
└── README.md
```

## Formulario de contacto

El formulario utiliza Formspree para recibir los mensajes:

`https://formspree.io/f/mgaooaln`

## Cómo ejecutar el proyecto

1. Descargar o clonar el repositorio.
2. Mantener `index.html`, `styles.css` y `script.js` en la misma carpeta.
3. Abrir `index.html` en un navegador. Para una experiencia de desarrollo recomendada, utilizar la extensión Live Server de Visual Studio Code.
4. Tener conexión a internet para cargar Bootstrap, Google Fonts y los productos de DummyJSON.

## Publicación

El proyecto puede publicarse en GitHub Pages desde la configuración del repositorio, seleccionando la rama `main` y la carpeta raíz (`/root`).

## Importante para la entrega

Esta versión conserva el endpoint de Formspree que ya estaba configurado en la pre-entrega. Antes de publicar, comprobar que el formulario siga habilitado desde la cuenta de Formspree. El checkout es una simulación académica: no solicita datos bancarios ni procesa pagos.

## Proyecto educativo

Proyecto realizado como parte del Proyecto Final de E-commerce.
