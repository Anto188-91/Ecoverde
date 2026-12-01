# 🌱 EcoVerde

**Pequeños cambios, grandes impactos.**

## Sobre el proyecto

EcoVerde es un proyecto web educativo desarrollado con el objetivo de promover hábitos de consumo responsables y fomentar el cuidado del medioambiente.

La propuesta consiste en una tienda conceptual de productos sustentables, reutilizables y ecológicos, que busca demostrar cómo pequeñas decisiones cotidianas pueden generar un impacto positivo en nuestro entorno.

## 🌐 Demo online

Podés visitar el sitio web desde el siguiente enlace:

[EcoVerde – Sitio web](https://anto188-91.github.io/Ecoverde/)

## Tecnologías utilizadas

- **HTML5**: estructura semántica del sitio.
- **CSS3**: diseño y estilos personalizados.
- **Flexbox**: organización y distribución de los productos.
- **CSS Grid**: diseño de la sección de reseñas.
- **Media Queries**: adaptación a dispositivos móviles y tablets.
- **Google Fonts**: tipografías Montserrat y Poppins.
- **JavaScript (script.js)**: interactividad completa de la página.
- **Fetch API**: consumo de datos desde una API REST para obtener productos.
- **localStorage**: persistencia del carrito de compras.
- **Formspree**: gestión del formulario de contacto.
- **GitHub + GitHub Pages**: alojamiento y publicación del sitio.

## Características principales

El sitio incluye:

- Diseño visual inspirado en la sustentabilidad y el cuidado ambiental.
- Barra de navegación con enlaces a las diferentes secciones.
- Sección de inicio con presentación de la propuesta.
- Sección "Nosotros" con información sobre EcoVerde.
- Contenido multimedia integrado mediante YouTube.
- **Catálogo de productos dinámico** cargado desde una API REST (con fallback).
- Tarjetas de productos organizadas mediante Flexbox.
- **Carrito de compras funcional**:
  - Agregar productos desde las tarjetas.
  - Editar cantidades (+ / −).
  - Eliminar productos.
  - Contador dinámico en la navegación.
  - Total de la compra actualizado en tiempo real.
  - Persistencia con `localStorage` (el carrito se mantiene al recargar o cerrar la página).
  - Simulación de finalización de compra.
- Sección de reseñas organizada mediante CSS Grid.
- Formulario de contacto con validación HTML + JavaScript y envío mediante Formspree.
- Diseño responsive para computadoras, tablets y celulares.
- Navegación fluida entre secciones.
- Buenas prácticas de accesibilidad y SEO básico.

## Estructura del proyecto

```text
Ecoverde/
│
├── index.html
├── styles.css
├── script.js
└── README.md
