// EcoVerde: catálogo sustentable obtenido desde una API REST.
const API_URL = 'https://databasesample.com/mock/eco-friendly-product-finder/products?_page=1&_limit=8';
const API_FALLBACK_URL = 'https://dummyjson.com/products?limit=8';
const listaProductos = document.getElementById('lista-productos');
const estadoProductos = document.getElementById('estado-productos');
const contenidoCarrito = document.getElementById('contenido-carrito');
const contadorCarrito = document.getElementById('contador-carrito');
const totalCarrito = document.getElementById('total-carrito');
const mensajeCompra = document.getElementById('mensaje-compra');
let productos = [];
let carrito = JSON.parse(localStorage.getItem('ecoverde-carrito')) || [];

const catalogoEco = [
  { nombre: 'Botella reutilizable', descripcion: 'Botella durable para reducir el consumo de envases descartables.', imagen: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=700&q=80' },
  { nombre: 'Bolsa de tela', descripcion: 'Una alternativa práctica y reutilizable para tus compras.', imagen: 'https://images.unsplash.com/photo-1597481499750-3e6b22637e12?auto=format&fit=crop&w=700&q=80' },
  { nombre: 'Cepillo de bambú', descripcion: 'Una opción con mango de bambú para tu higiene diaria.', imagen: 'https://images.unsplash.com/photo-1609840114035-3c981b782dfe?auto=format&fit=crop&w=700&q=80' },
  { nombre: 'Set de cubiertos reutilizables', descripcion: 'Llevá tus cubiertos y evitá los descartables cuando estás fuera de casa.', imagen: 'https://images.unsplash.com/photo-1584346133934-a3afd2a33c4c?auto=format&fit=crop&w=700&q=80' },
  { nombre: 'Cuaderno reciclado', descripcion: 'Para organizar tus ideas con una alternativa de papel reciclado.', imagen: 'https://images.unsplash.com/photo-1531346878377-a5be20888e57?auto=format&fit=crop&w=700&q=80' },
  { nombre: 'Frascos reutilizables', descripcion: 'Ideales para almacenar alimentos y ordenar tu cocina.', imagen: 'https://images.unsplash.com/photo-1600428853876-fb5a850b444f?auto=format&fit=crop&w=700&q=80' },
  { nombre: 'Jabón sólido', descripcion: 'Una alternativa de cuidado personal que ayuda a reducir envases.', imagen: 'https://images.unsplash.com/photo-1600857544200-b2f666a9a2ec?auto=format&fit=crop&w=700&q=80' },
  { nombre: 'Vaso reutilizable', descripcion: 'Llevá tu bebida favorita en un recipiente pensado para volver a usar.', imagen: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=700&q=80' }
];

function precioARS(valor, indice) {
  // La API aporta el valor numérico; se adapta a una escala demostrativa en pesos argentinos.
  const numero = Number(valor);
  const precio = Number.isFinite(numero) && numero > 0 ? Math.round((numero * 15) / 100) * 100 : [4500, 6000, 12000, 8500, 5200, 7000, 3900, 4800][indice];
  return Math.min(Math.max(precio, 2500), 25000);
}

function normalizarProductos(datos, esDummy = false) {
  const filas = esDummy ? (datos.products || []) : datos;
  return catalogoEco.map((eco, indice) => {
    const fila = filas[indice] || {};
    return {
      id: Number(fila.product_id || fila.id || indice + 1),
      nombre: eco.nombre,
      descripcion: eco.descripcion,
      imagen: eco.imagen,
      precio: precioARS(fila.price, indice),
      tipoEnvase: fila.packaging_type || 'reutilizable'
    };
  });
}

async function cargarProductos() {
  try {
    let respuesta = await fetch(API_URL);
    if (!respuesta.ok) throw new Error(`API sustentable respondió ${respuesta.status}`);
    const datos = await respuesta.json();
    if (!Array.isArray(datos) || datos.length === 0) throw new Error('La API no devolvió productos.');
    productos = normalizarProductos(datos);
    estadoProductos.textContent = 'Catálogo actualizado desde una API REST.';
  } catch (errorEco) {
    console.warn('No se pudo consultar el catálogo eco; se intenta una API alternativa.', errorEco);
    try {
      const respuesta = await fetch(API_FALLBACK_URL);
      if (!respuesta.ok) throw new Error(`API alternativa respondió ${respuesta.status}`);
      const datos = await respuesta.json();
      if (!Array.isArray(datos.products) || datos.products.length === 0) throw new Error('La API alternativa no devolvió productos.');
      productos = normalizarProductos(datos, true);
      estadoProductos.textContent = 'Catálogo de demostración cargado desde una API REST alternativa.';
    } catch (error) {
      console.error('Error al cargar los productos:', error);
      productos = catalogoEco.map((eco, indice) => ({ ...eco, id: indice + 1, precio: [4500, 6000, 12000, 8500, 5200, 7000, 3900, 4800][indice] }));
      estadoProductos.textContent = 'No se pudo conectar con las API. Se muestra un catálogo de demostración.';
    }
  }
  mostrarProductos();
}

function mostrarProductos() {
  listaProductos.replaceChildren();
  productos.forEach(producto => {
    const tarjeta = document.createElement('article');
    tarjeta.className = 'producto-card';
    const imagen = document.createElement('img');
    imagen.src = producto.imagen;
    imagen.alt = producto.nombre;
    imagen.loading = 'lazy';
    imagen.onerror = () => { imagen.src = 'https://placehold.co/600x400/eaf2ec/285943?text=EcoVerde'; };
    const info = document.createElement('div');
    info.className = 'producto-info';
    const titulo = document.createElement('h3');
    titulo.textContent = producto.nombre;
    const descripcion = document.createElement('p');
    descripcion.textContent = producto.descripcion;
    const precio = document.createElement('div');
    precio.className = 'producto-precio';
    precio.textContent = formatoPrecio(producto.precio);
    const boton = document.createElement('button');
    boton.type = 'button';
    boton.className = 'boton';
    boton.textContent = 'Agregar al carrito';
    boton.addEventListener('click', () => agregarAlCarrito(producto.id));
    info.append(titulo, descripcion, precio, boton);
    tarjeta.append(imagen, info);
    listaProductos.append(tarjeta);
  });
}

function formatoPrecio(valor) {
  return new Intl.NumberFormat('es-AR', { style: 'currency', currency: 'ARS', maximumFractionDigits: 0 }).format(valor);
}
function guardarCarrito() {
  localStorage.setItem('ecoverde-carrito', JSON.stringify(carrito));
  mostrarCarrito();
}
function agregarAlCarrito(id) {
  const producto = productos.find(item => item.id === id);
  if (!producto) return;
  const existente = carrito.find(item => item.id === id);
  if (existente) existente.cantidad += 1;
  else carrito.push({ ...producto, cantidad: 1 });
  mensajeCompra.textContent = `${producto.nombre} se agregó al carrito.`;
  guardarCarrito();
}
function cambiarCantidad(id, cambio) {
  const item = carrito.find(producto => producto.id === id);
  if (!item) return;
  item.cantidad += cambio;
  if (item.cantidad <= 0) carrito = carrito.filter(producto => producto.id !== id);
  guardarCarrito();
}
function eliminarProducto(id) {
  carrito = carrito.filter(producto => producto.id !== id);
  guardarCarrito();
}
function mostrarCarrito() {
  contenidoCarrito.replaceChildren();
  const cantidadTotal = carrito.reduce((suma, item) => suma + item.cantidad, 0);
  contadorCarrito.textContent = cantidadTotal;
  const total = carrito.reduce((suma, item) => suma + item.precio * item.cantidad, 0);
  totalCarrito.textContent = formatoPrecio(total);
  if (carrito.length === 0) {
    const vacio = document.createElement('p');
    vacio.className = 'carrito-vacio';
    vacio.textContent = 'Todavía no agregaste productos al carrito.';
    contenidoCarrito.append(vacio);
    return;
  }
  carrito.forEach(item => {
    const fila = document.createElement('div');
    fila.className = 'item-carrito';
    const detalle = document.createElement('div');
    const nombre = document.createElement('h3');
    nombre.textContent = item.nombre;
    const subtotal = document.createElement('p');
    subtotal.textContent = `${formatoPrecio(item.precio)} c/u · Subtotal: ${formatoPrecio(item.precio * item.cantidad)}`;
    detalle.append(nombre, subtotal);
    const controles = document.createElement('div');
    controles.className = 'controles-cantidad';
    const menos = document.createElement('button'); menos.type = 'button'; menos.textContent = '−'; menos.setAttribute('aria-label', `Quitar una unidad de ${item.nombre}`); menos.addEventListener('click', () => cambiarCantidad(item.id, -1));
    const cantidad = document.createElement('span'); cantidad.textContent = item.cantidad;
    const mas = document.createElement('button'); mas.type = 'button'; mas.textContent = '+'; mas.setAttribute('aria-label', `Agregar una unidad de ${item.nombre}`); mas.addEventListener('click', () => cambiarCantidad(item.id, 1));
    const eliminar = document.createElement('button'); eliminar.type = 'button'; eliminar.className = 'eliminar-producto'; eliminar.textContent = 'Eliminar'; eliminar.addEventListener('click', () => eliminarProducto(item.id));
    controles.append(menos, cantidad, mas, eliminar);
    fila.append(detalle, controles);
    contenidoCarrito.append(fila);
  });
}

document.getElementById('vaciar-carrito').addEventListener('click', () => {
  carrito = [];
  mensajeCompra.textContent = 'El carrito está vacío.';
  guardarCarrito();
});
document.getElementById('finalizar-compra').addEventListener('click', () => {
  if (carrito.length === 0) {
    mensajeCompra.textContent = 'Agregá al menos un producto antes de finalizar la compra.';
    return;
  }
  carrito = [];
  guardarCarrito();
  mensajeCompra.textContent = '¡Gracias por tu compra! Esta es una simulación de checkout.';
});

const formulario = document.getElementById('formulario-contacto');
formulario.addEventListener('submit', event => {
  const nombre = document.getElementById('nombre');
  const email = document.getElementById('email');
  const mensaje = document.getElementById('mensaje');
  const estado = document.getElementById('estado-formulario');
  if (!nombre.value.trim() || !email.validity.valid || mensaje.value.trim().length < 10) {
    event.preventDefault();
    estado.textContent = 'Revisá los campos: completá tu nombre, un correo válido y un mensaje de al menos 10 caracteres.';
    formulario.reportValidity();
  } else {
    estado.textContent = 'Formulario validado. Enviando mensaje...';
  }
});

mostrarCarrito();
cargarProductos();
