# 🌱 EcoVerde — Proyecto final de E-commerce

EcoVerde es un e-commerce educativo que promueve hábitos de consumo responsables mediante un catálogo de productos reutilizables y alternativas sustentables.

## Tecnologías
- HTML5 semántico: `header`, `nav`, `main`, `section` y `footer`.
- CSS3, Bootstrap 5, Flexbox, Grid y Media Queries.
- Google Fonts.
- JavaScript: Fetch API, manipulación del DOM y validación de formularios.
- API REST pública para obtener datos de catálogo y precios de demostración.
- `localStorage` para conservar el carrito.
- Formspree para el formulario de contacto.
- GitHub Pages para publicación.

## Funcionalidades
- Catálogo de productos sustentables con imágenes, títulos, descripciones y precios.
- Carga de datos mediante `fetch()` desde una API REST, con una API alternativa si la principal no responde.
- Tarjetas creadas dinámicamente en el DOM.
- Carrito con contador, modificación de cantidades, eliminación de productos y total actualizado.
- Persistencia del carrito con `localStorage`.
- Simulación de compra (checkout).
- Validación de nombre, correo electrónico y mensaje en el formulario.
- Diseño adaptable, navegación por teclado, atributos `alt`, etiquetas de formulario y metadatos SEO.

## Archivos
- `index.html`: estructura y contenido.
- `styles.css`: estilos y diseño responsive.
- `script.js`: consumo de API, catálogo, carrito y validaciones.

## API y precios
El catálogo consulta la API pública de demostración `https://databasesample.com/mock/eco-friendly-product-finder/products`. Se usa `fetch()` para obtener datos numéricos de productos y construir el catálogo de demostración de EcoVerde. Los nombres, descripciones e imágenes se adaptan a la temática educativa del sitio. Los importes se presentan en pesos argentinos como valores ilustrativos; no representan precios comerciales reales.

Si la API principal no está disponible, el proyecto intenta consultar DummyJSON como alternativa. Si ninguna API responde, muestra un catálogo local de demostración para que la página siga siendo navegable. La carga por API es la funcionalidad principal.

## Formulario
El formulario envía los datos mediante Formspree. Para utilizarlo con otra cuenta, reemplazar el identificador del endpoint en `index.html`.

## Publicación en GitHub Pages
1. Subir `index.html`, `styles.css`, `script.js` y `README.md` a la raíz del repositorio.
2. Confirmar los cambios en la rama `main`.
3. En GitHub, abrir **Settings → Pages** y verificar que la publicación use la rama `main` y la carpeta `/ (root)`.
4. Abrir la URL de GitHub Pages y probar el catálogo, el carrito y el formulario.

## Nota
Proyecto educativo. El checkout es simulado y no procesa pagos reales.
