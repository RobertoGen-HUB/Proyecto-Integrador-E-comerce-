// Base de datos simulada
let productos = [
    { id: 1, nombre: "Papas sabor queso 150g", sku: "SNK-001", categoria: "Snacks", precio: 35.00, stock: 48 },
    { id: 2, nombre: "Taza temática Mario", sku: "TEM-001", categoria: "Temáticos", precio: 189.00, stock: 3 },
    { id: 3, nombre: "Bebida té de taro", sku: "BEB-001", categoria: "Bebidas", precio: 65.00, stock: 20 },
    { id: 4, nombre: "Gomitas Ácidas 200g", sku: "SNK-002", categoria: "Snacks", precio: 42.00, stock: 5 }
];

let productoSeleccionadoId = null;

// Función para obtener clases de color según categoría
function getCategoriaClass(categoria) {
    switch (categoria) {
        case 'Snacks': return 'bg-peach';
        case 'Temáticos': return 'bg-lavender';
        default: return 'bg-light text-dark';
    }
}

function renderizarTabla(filtroCategoria = 'Todos', busqueda = '') {
    const tbody = document.getElementById('tabla-productos');
    tbody.innerHTML = ''; // Limpiar tabla

    // Filtrar datos
    const filtrados = productos.filter(p => {
        const matchCategoria = filtroCategoria === 'Todos' || p.categoria === filtroCategoria;
        const matchBusqueda = p.nombre.toLowerCase().includes(busqueda.toLowerCase()) || p.sku.toLowerCase().includes(busqueda.toLowerCase());
        return matchCategoria && matchBusqueda;
    });

    // Actualizar contador
    document.getElementById('contador-productos').innerText = `${filtrados.length} productos`;

    if (filtrados.length === 0) {
        tbody.innerHTML = `<tr><td colspan="5" class="text-center py-4 text-muted">No se encontraron productos</td></tr>`;
        return;
    }

    // Crear filas
    filtrados.forEach(p => {
        const tr = document.createElement('tr');
        tr.id = `fila-${p.id}`;
        
        if (p.id === productoSeleccionadoId) {
            tr.classList.add('fila-seleccionada');
        }

        // Color de stock
        const stockClass = p.stock <= 5 ? 'bg-danger-subtle text-danger' : 'bg-success-subtle text-success';

        tr.innerHTML = `
            <td class="ps-4">
                <div class="d-flex align-items-center">
                    <div class="product-thumb ${getCategoriaClass(p.categoria)} me-3"></div>
                    <div>
                        <h6 class="mb-0 fw-bold">${p.nombre}</h6>
                        <small class="text-muted">${p.sku}</small>
                    </div>
                </div>
            </td>
            <td><span class="badge rounded-pill ${getCategoriaClass(p.categoria)} text-dark">${p.categoria}</span></td>
            <td>$${p.precio.toFixed(2)}</td>
            <td><span class="badge rounded-pill ${stockClass}">${p.stock}</span></td>
            <td class="text-end pe-4">
                <button class="btn btn-sm btn-editar-fila rounded-pill px-3" onclick="seleccionarProducto(${p.id})">Editar</button>
                <button class="btn btn-sm btn-eliminar-fila rounded-pill px-3" onclick="eliminarProducto(${p.id})">Eliminar</button>
            </td>
        `;
        tbody.appendChild(tr);
    });
}

function seleccionarProducto(id) {
    productoSeleccionadoId = id;
    const producto = productos.find(p => p.id === id);

    document.getElementById('edit-id').value = producto.id;
    document.getElementById('edit-nombre').value = producto.nombre;
    document.getElementById('edit-categoria').value = producto.categoria;
    document.getElementById('edit-precio').value = producto.precio;
    document.getElementById('edit-stock').value = producto.stock;
    document.getElementById('edit-sku').value = producto.sku;
    
    document.getElementById('texto-editar').innerText = producto.nombre;

    const filtroActivo = document.querySelector('.filter-btn.btn-warning').getAttribute('data-categoria');
    const busqueda = document.getElementById('buscador').value;
    renderizarTabla(filtroActivo, busqueda);
}

function guardarCambios() {
    if (!productoSeleccionadoId) {
        alert("Primero selecciona un producto de la tabla haciendo clic en 'Editar'.");
        return;
    }

    const productoIndex = productos.findIndex(p => p.id === productoSeleccionadoId);
    
    productos[productoIndex] = {
        ...productos[productoIndex],
        nombre: document.getElementById('edit-nombre').value,
        categoria: document.getElementById('edit-categoria').value,
        precio: parseFloat(document.getElementById('edit-precio').value),
        stock: parseInt(document.getElementById('edit-stock').value),
        sku: document.getElementById('edit-sku').value
    };

    alert("Producto actualizado correctamente.");
    renderizarTabla(); 
}

function eliminarProducto(id) {
    if (confirm("¿Estás seguro de que quieres eliminar este producto?")) {
        productos = productos.filter(p => p.id !== id);
        
        if (productoSeleccionadoId === id) {
            productoSeleccionadoId = null;
            document.getElementById('form-editar').reset();
            document.getElementById('texto-editar').innerText = "Selecciona un producto de la tabla";
        }
        
        renderizarTabla();
    }
}

function eliminarProductoActual() {
    if (productoSeleccionadoId) {
        eliminarProducto(productoSeleccionadoId);
    } else {
        alert("No hay ningún producto seleccionado.");
    }
}

function prepararNuevoProducto() {
    document.getElementById('form-nuevo').reset();
}

function agregarNuevoProducto() {
    const nuevoId = productos.length > 0 ? Math.max(...productos.map(p => p.id)) + 1 : 1;
    
    const nuevoProducto = {
        id: nuevoId,
        nombre: document.getElementById('new-nombre').value,
        categoria: document.getElementById('new-categoria').value,
        precio: parseFloat(document.getElementById('new-precio').value),
        stock: parseInt(document.getElementById('new-stock').value),
        sku: document.getElementById('new-sku').value
    };

    if (nuevoProducto.nombre === "" || isNaN(nuevoProducto.precio)) {
        alert("Por favor, llena los campos obligatorios.");
        return;
    }

    productos.push(nuevoProducto);
    
    const modalElement = document.getElementById('modalProducto');
    const modalInstance = bootstrap.Modal.getInstance(modalElement);
    modalInstance.hide();

    renderizarTabla();
}


document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', function() {

        document.querySelectorAll('.filter-btn').forEach(b => {
            b.classList.remove('btn-warning', 'fw-bold');
            b.classList.add('btn-light', 'text-muted');
        });

        this.classList.remove('btn-light', 'text-muted');
        this.classList.add('btn-warning', 'fw-bold');

        const categoria = this.getAttribute('data-categoria');
        const busqueda = document.getElementById('buscador').value;
        renderizarTabla(categoria, busqueda);
    });
});

document.getElementById('buscador').addEventListener('input', function() {
    const filtroActivo = document.querySelector('.filter-btn.btn-warning').getAttribute('data-categoria');
    renderizarTabla(filtroActivo, this.value);
});

document.addEventListener("DOMContentLoaded", function() {
    renderizarTabla();
});