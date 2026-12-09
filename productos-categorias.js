// SCRUM-25 - Todos los productos y categorias

// variables para saber que eligio el cliente
let categoriaActual = "";
let subcategoriaActual = "";
let cantidadMostrar = 6;
let productoAbierto = null;
let cantidad = 1;

// regresa los productos que cumplen con los filtros
function filtrarProductos() {
  let picor = document.getElementById("picor").value;
  let precioMaximo = Number(document.getElementById("precio").value);
  let orden = document.getElementById("orden").value;

  let resultado = [];

  for (let i = 0; i < PRODUCTOS.length; i++) {
    let producto = PRODUCTOS[i];
    let cumple = true;

    if (categoriaActual != "" && producto.categoria != categoriaActual) {
      cumple = false;
    }
    if (subcategoriaActual != "" && producto.subcategoria != subcategoriaActual) {
      cumple = false;
    }
    if (picor != "" && producto.picor != picor) {
      cumple = false;
    }
    if (producto.precio > precioMaximo) {
      cumple = false;
    }

    if (cumple) {
      resultado.push(producto);
    }
  }

  // ordenar por precio
  if (orden == "menor") {
    resultado.sort(function (a, b) {
      return a.precio - b.precio;
    });
  }
  if (orden == "mayor") {
    resultado.sort(function (a, b) {
      return b.precio - a.precio;
    });
  }

  return resultado;
}

// dibuja las tarjetas de los productos
function mostrarProductos() {
  let lista = filtrarProductos();
  let html = "";

  // solo mostramos los primeros (6, luego 12, luego 18)
  let limite = cantidadMostrar;
  if (limite > lista.length) {
    limite = lista.length;
  }

  for (let i = 0; i < limite; i++) {
    let p = lista[i];
    let nombreCategoria = CATEGORIAS[p.categoria].nombre;

    // si tiene foto se usa la foto, si no el emoji
    let imagen = "";
    if (p.img != "") {
      imagen = "<img src='" + p.img + "' alt='" + p.nombre + "'>";
    } else {
      imagen = "<span class='emoji'>" + CATEGORIAS[p.categoria].emoji + "</span>";
    }

    let etiqueta = nombreCategoria;
    if (p.etiqueta != "") {
      etiqueta = nombreCategoria + " · " + p.etiqueta;
    }

    html += "<div class='tarjeta " + p.categoria + "'>";
    html += "  <div class='foto'>" + imagen + "</div>";
    html += "  <span class='etiqueta'>" + etiqueta + "</span>";
    html += "  <h3>" + p.nombre + "</h3>";
    html += "  <div class='acciones'>";
    html += "    <span class='precio'>$" + p.precio.toFixed(2) + "</span>";
    html += "    <button class='ver' onclick=\"abrirVista('" + p.id + "')\">👁️ Ver</button>";
    html += "    <button class='agregar' onclick=\"agregarAlCarrito('" + p.id + "', 1)\">+ Carrito</button>";
    html += "  </div>";
    html += "</div>";
  }

  document.getElementById("productos").innerHTML = html;

  // texto de cuantos se ven
  if (lista.length == 0) {
    document.getElementById("info").textContent = "Mostrando 0 productos";
    document.getElementById("vacio").hidden = false;
  } else {
    document.getElementById("info").textContent = "Mostrando 1–" + limite + " de " + lista.length + " productos";
    document.getElementById("vacio").hidden = true;
  }

  // el boton cargar mas se esconde cuando ya se ven todos
  if (limite >= lista.length) {
    document.getElementById("cargar-mas").hidden = true;
  } else {
    document.getElementById("cargar-mas").hidden = false;
  }

  mostrarMigas();
}

// migas de pan: Inicio > Todos los snacks > Categoria > Subcategoria
function mostrarMigas() {
  let migas = "<a href='../index.html'>Inicio</a> › ";
  let titulo = "Todos los snacks";

  if (categoriaActual == "") {
    migas += "<strong>Todos los snacks</strong>";
  } else {
    let nombreCategoria = CATEGORIAS[categoriaActual].nombre;
    migas += "<a href='#' onclick=\"return elegirCategoria('')\">Todos los snacks</a> › ";

    if (subcategoriaActual == "") {
      migas += "<strong>" + nombreCategoria + "</strong>";
      titulo = nombreCategoria;
    } else {
      migas += "<a href='#' onclick=\"return elegirCategoria('" + categoriaActual + "')\">" + nombreCategoria + "</a> › ";
      migas += "<strong>" + subcategoriaActual + "</strong>";
      titulo = subcategoriaActual;
    }
  }

  document.getElementById("migas").innerHTML = migas;
  document.getElementById("titulo").textContent = titulo;
}

// cuando se da clic en una categoria o subcategoria
function elegirCategoria(categoria, subcategoria) {
  categoriaActual = categoria;

  if (subcategoria == undefined) {
    subcategoriaActual = "";
  } else {
    subcategoriaActual = subcategoria;
  }

  cantidadMostrar = 6;

  // poner en negro el boton de la categoria elegida
  let botones = document.getElementsByClassName("chip");
  for (let i = 0; i < botones.length; i++) {
    if (botones[i].dataset.cat == categoria) {
      botones[i].classList.add("activo");
    } else {
      botones[i].classList.remove("activo");
    }
  }

  mostrarProductos();
  return false; // para que el link # no suba la pagina
}

// cuando cambia el picor, el precio o el orden
function cambiarFiltros() {
  document.getElementById("precio-max").textContent = document.getElementById("precio").value;
  cantidadMostrar = 6;
  mostrarProductos();
}

// boton cargar mas: se muestran 6 productos mas
function cargarMas() {
  cantidadMostrar = cantidadMostrar + 6;
  mostrarProductos();
}

// busca un producto por su id
function buscarProducto(id) {
  for (let i = 0; i < PRODUCTOS.length; i++) {
    if (PRODUCTOS[i].id == id) {
      return PRODUCTOS[i];
    }
  }
  return null;
}

// ----- vista rapida -----

function abrirVista(id) {
  productoAbierto = buscarProducto(id);
  cantidad = 1;
  let p = productoAbierto;

  if (p.img != "") {
    document.getElementById("vista-foto").innerHTML = "<img src='" + p.img + "' alt='" + p.nombre + "'>";
  } else {
    document.getElementById("vista-foto").innerHTML = "<span class='emoji'>" + CATEGORIAS[p.categoria].emoji + "</span>";
  }

  let detalle = p.subcategoria + " · " + p.peso;
  if (p.picor != "") {
    detalle += " · Picor " + p.picor;
  }

  let estrellas = "";
  for (let i = 0; i < 5; i++) {
    if (i < p.estrellas) {
      estrellas += "★";
    } else {
      estrellas += "☆";
    }
  }

  document.getElementById("vista-nombre").textContent = p.nombre;
  document.getElementById("vista-detalle").textContent = detalle;
  document.getElementById("vista-estrellas").textContent = estrellas;
  document.getElementById("vista-precio").textContent = "$" + p.precio.toFixed(2) + " MXN";
  document.getElementById("vista-cantidad").textContent = cantidad;

  document.getElementById("vista-rapida").showModal();
}

function cambiarCantidad(numero) {
  cantidad = cantidad + numero;
  if (cantidad < 1) {
    cantidad = 1;
  }
  if (cantidad > productoAbierto.stock) {
    cantidad = productoAbierto.stock;
  }
  document.getElementById("vista-cantidad").textContent = cantidad;
}

function agregarDesdeVista() {
  agregarAlCarrito(productoAbierto.id, cantidad);
  cerrarVista();
}

function cerrarVista() {
  document.getElementById("vista-rapida").close();
}

// ----- carrito -----
// se guarda en localStorage con el mismo nombre que usa el carrito del equipo

function leerCarrito() {
  let guardado = localStorage.getItem("ecommerce_cart_v1");
  if (guardado == null) {
    return { items: [], coupon: null };
  }
  return JSON.parse(guardado);
}

function agregarAlCarrito(id, piezas) {
  let producto = buscarProducto(id);
  let carrito = leerCarrito();
  let encontrado = false;

  // si ya esta en el carrito solo se suman piezas
  for (let i = 0; i < carrito.items.length; i++) {
    if (carrito.items[i].id == id) {
      carrito.items[i].quantity = carrito.items[i].quantity + piezas;
      if (carrito.items[i].quantity > producto.stock) {
        carrito.items[i].quantity = producto.stock;
      }
      encontrado = true;
    }
  }

  // si no estaba, se agrega nuevo
  if (encontrado == false) {
    carrito.items.push({
      id: producto.id,
      name: producto.nombre,
      price: producto.precio,
      stock: producto.stock,
      quantity: piezas
    });
  }

  localStorage.setItem("ecommerce_cart_v1", JSON.stringify(carrito));
  actualizarContador();
  mostrarAviso("✓ " + producto.nombre + " agregado al carrito");
}

function actualizarContador() {
  let carrito = leerCarrito();
  let total = 0;
  for (let i = 0; i < carrito.items.length; i++) {
    total = total + carrito.items[i].quantity;
  }
  document.getElementById("contador-carrito").textContent = total;
}

function mostrarAviso(texto) {
  let aviso = document.getElementById("aviso");
  aviso.textContent = texto;
  aviso.classList.add("visible");
  setTimeout(function () {
    aviso.classList.remove("visible");
  }, 2000);
}

// contar productos de cada categoria para la barra lateral
function contarCategorias() {
  let snacks = 0;
  let bebidas = 0;
  let tematicos = 0;

  for (let i = 0; i < PRODUCTOS.length; i++) {
    if (PRODUCTOS[i].categoria == "snacks") snacks++;
    if (PRODUCTOS[i].categoria == "bebidas") bebidas++;
    if (PRODUCTOS[i].categoria == "tematicos") tematicos++;
  }

  document.getElementById("total-snacks").textContent = snacks;
  document.getElementById("total-bebidas").textContent = bebidas;
  document.getElementById("total-tematicos").textContent = tematicos;
}

// al abrir la pagina
contarCategorias();
actualizarContador();
mostrarProductos();