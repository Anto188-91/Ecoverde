// EcoVerde - Proyecto final de E-commerce
// API pública utilizada: DummyJSON (https://dummyjson.com/products)

const API_URL = "https://dummyjson.com/products?limit=12";
const STORAGE_KEY = "ecoverde-carrito";

const listaProductos = document.getElementById("lista-productos");
const estadoProductos = document.getElementById("estado-productos");
const contenidoCarrito = document.getElementById("contenido-carrito");
const contadorCarrito = document.getElementById("contador-carrito");
const totalCarrito = document.getElementById("total-carrito");
const mensajeCompra = document.getElementById("mensaje-compra");

let productosDisponibles = [];
let carrito = cargarCarrito();

// Formateo de precios recibidos desde la API (valores de demostración en USD).
function formatearPrecio(precio) {
  return new Intl.NumberFormat("es-AR", {
    style: "currency",
    currency: "USD"
  }).format(precio);
}

// Recupera el carrito guardado. Si los datos no son válidos, inicia vacío.
function cargarCarrito() {
  try {
    const datosGuardados = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(datosGuardados) ? datosGuardados : [];
  } catch (error) {
    console.error("No se pudo recuperar el carrito:", error);
    return [];
  }
}

// Guarda el estado actual del carrito en localStorage.
function guardarCarrito() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(carrito));
}

// Consulta la API REST y dibuja las tarjetas en el DOM.
async function obtenerProductos() {
  estadoProductos.textContent = "Cargando productos...";
  try {
    const respuesta = await fetch(API_URL);
    if (!respuesta.ok) {
      throw new Error(`Error HTTP: ${respuesta.status}`);
    }

    const datos = await respuesta.json();
    productosDisponibles = datos.products || [];

    if (productosDisponibles.length === 0) {
      estadoProductos.textContent = "No hay productos disponibles en este momento.";
      return;
    }

    estadoProductos.textContent = "";
    mostrarProductos(productosDisponibles);
  } catch (error) {
    console.error("Error al obtener productos:", error);
    estadoProductos.textContent = "No pudimos cargar el catálogo. Revisá tu conexión e intentá nuevamente.";
  }
}

// Crea las tarjetas de productos utilizando createElement y textContent.
function mostrarProductos(productos) {
  listaProductos.innerHTML = "";

  productos.forEach((producto) => {
    const tarjeta = document.createElement("article");
    tarjeta.className = "card producto-card";

    const imagen = document.createElement("img");
    imagen.src = producto.thumbnail;
    imagen.alt = `Imagen de ${producto.title}`;
    imagen.loading = "lazy";

    const cuerpo = document.createElement("div");
    cuerpo.className = "producto-card-cuerpo";

    const titulo = document.createElement("h3");
    titulo.textContent = producto.title;

    const descripcion = document.createElement("p");
    descripcion.textContent = producto.description;

    const precio = document.createElement("span");
    precio.className = "precio";
    precio.textContent = formatearPrecio(producto.price);

    const boton = document.createElement("button");
    boton.type = "button";
    boton.className = "boton";
    boton.textContent = "Agregar al carrito";
    boton.setAttribute("aria-label", `Agregar ${producto.title} al carrito`);
    boton.addEventListener("click", () => agregarAlCarrito(producto.id));

    cuerpo.append(titulo, descripcion, precio, boton);
    tarjeta.append(imagen, cuerpo);
    listaProductos.appendChild(tarjeta);
  });
}

// Agrega un producto o incrementa su cantidad si ya existe.
function agregarAlCarrito(idProducto) {
  const producto = productosDisponibles.find((item) => item.id === idProducto);
  if (!producto) return;

  const productoEnCarrito = carrito.find((item) => item.id === idProducto);

  if (productoEnCarrito) {
    productoEnCarrito.cantidad += 1;
  } else {
    carrito.push({
      id: producto.id,
      title: producto.title,
      price: producto.price,
      thumbnail: producto.thumbnail,
      cantidad: 1
    });
  }

  guardarCarrito();
  actualizarCarrito();
  mensajeCompra.textContent = `${producto.title} se agregó al carrito.`;
}

// Cambia la cantidad de un producto. Nunca permite cantidades menores a uno.
function cambiarCantidad(idProducto, cambio) {
  const item = carrito.find((producto) => producto.id === idProducto);
  if (!item) return;

  item.cantidad += cambio;
  if (item.cantidad <= 0) {
    eliminarDelCarrito(idProducto);
    return;
  }

  guardarCarrito();
  actualizarCarrito();
}

// Elimina un producto del carrito.
function eliminarDelCarrito(idProducto) {
  carrito = carrito.filter((producto) => producto.id !== idProducto);
  guardarCarrito();
  actualizarCarrito();
}

// Dibuja el carrito, calcula el contador y el total.
function actualizarCarrito() {
  contenidoCarrito.innerHTML = "";

  const cantidadTotal = carrito.reduce((total, item) => total + item.cantidad, 0);
  const importeTotal = carrito.reduce((total, item) => total + item.price * item.cantidad, 0);

  contadorCarrito.textContent = cantidadTotal;
  totalCarrito.textContent = formatearPrecio(importeTotal);

  if (carrito.length === 0) {
    const vacio = document.createElement("p");
    vacio.className = "carrito-vacio";
    vacio.textContent = "Todavía no agregaste productos al carrito.";
    contenidoCarrito.appendChild(vacio);
    return;
  }

  carrito.forEach((item) => {
    const fila = document.createElement("article");
    fila.className = "carrito-item";

    const imagen = document.createElement("img");
    imagen.src = item.thumbnail;
    imagen.alt = `Imagen de ${item.title}`;

    const info = document.createElement("div");
    info.className = "carrito-item-info";

    const titulo = document.createElement("h3");
    titulo.textContent = item.title;

    const precio = document.createElement("p");
    precio.textContent = `${formatearPrecio(item.price)} por unidad`;

    const subtotal = document.createElement("strong");
    subtotal.textContent = `Subtotal: ${formatearPrecio(item.price * item.cantidad)}`;

    info.append(titulo, precio, subtotal);

    const controles = document.createElement("div");
    controles.className = "controles-cantidad";

    const botonMenos = document.createElement("button");
    botonMenos.type = "button";
    botonMenos.className = "control-cantidad";
    botonMenos.textContent = "−";
    botonMenos.setAttribute("aria-label", `Disminuir cantidad de ${item.title}`);
    botonMenos.addEventListener("click", () => cambiarCantidad(item.id, -1));

    const cantidad = document.createElement("span");
    cantidad.textContent = item.cantidad;
    cantidad.setAttribute("aria-label", "Cantidad");

    const botonMas = document.createElement("button");
    botonMas.type = "button";
    botonMas.className = "control-cantidad";
    botonMas.textContent = "+";
    botonMas.setAttribute("aria-label", `Aumentar cantidad de ${item.title}`);
    botonMas.addEventListener("click", () => cambiarCantidad(item.id, 1));

    const botonEliminar = document.createElement("button");
    botonEliminar.type = "button";
    botonEliminar.className = "boton-eliminar";
    botonEliminar.textContent = "Eliminar";
    botonEliminar.addEventListener("click", () => eliminarDelCarrito(item.id));

    controles.append(botonMenos, cantidad, botonMas, botonEliminar);
    fila.append(imagen, info, controles);
    contenidoCarrito.appendChild(fila);
  });
}

// Vacía todos los productos.
document.getElementById("vaciar-carrito").addEventListener("click", () => {
  carrito = [];
  guardarCarrito();
  actualizarCarrito();
  mensajeCompra.textContent = "El carrito está vacío.";
});

// Simula la compra: este proyecto no procesa pagos reales.
document.getElementById("finalizar-compra").addEventListener("click", () => {
  if (carrito.length === 0) {
    mensajeCompra.textContent = "Agregá al menos un producto antes de finalizar la compra.";
    return;
  }

  mensajeCompra.textContent = `¡Gracias por elegir EcoVerde! Tu compra de ${formatearPrecio(
    carrito.reduce((total, item) => total + item.price * item.cantidad, 0)
  )} fue simulada correctamente.`;
  carrito = [];
  guardarCarrito();
  actualizarCarrito();
});

// Validación adicional del formulario antes de enviarlo a Formspree.
const formulario = document.getElementById("formulario-contacto");
formulario.addEventListener("submit", (evento) => {
  const nombre = document.getElementById("nombre").value.trim();
  const email = document.getElementById("email").value.trim();
  const mensaje = document.getElementById("mensaje").value.trim();
  const estado = document.getElementById("estado-formulario");
  const patronEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (nombre.length < 2 || !patronEmail.test(email) || mensaje.length < 10) {
    evento.preventDefault();
    estado.textContent = "Revisá los datos: ingresá un nombre, un correo válido y un mensaje de al menos 10 caracteres.";
    return;
  }

  estado.textContent = "Enviando mensaje...";
});

// Inicialización de la página.
actualizarCarrito();
obtenerProductos();
