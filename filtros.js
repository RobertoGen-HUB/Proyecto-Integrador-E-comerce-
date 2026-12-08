// Aqui trabajara el SCRUM-26 (Fer) //


    
let productos = [];
const contenedor = document.getElementById('resultados');
const form = document.getElementById('formBuscar');
const inputBuscar = document.getElementById('buscar');

fetch('filtros-Registros.json')
    .then(respuesta => {
        if (!respuesta.ok) throw new Error('No se pudo cargar filtros-Registros.json');
        return respuesta.json();
    })
    .then(datos => {
        productos = datos.productos;
        mostrarProductos(productos);
    })
    .catch(error => {
        contenedor.innerHTML = `<p>Error: ${error.message}</p>`;
    });

        
function mostrarProductos(lista) {
    if (lista.length === 0) {
        contenedor.innerHTML = '<p>No se encontraron productos.</p>';
        return;
    }
    contenedor.innerHTML = lista.map(p => `
        <div>
            <h3>${p.nombre}</h3>
            <p>Categoría: ${p.categoria} | Marca: ${p.marca}</p>
            <p>Peso: ${p.peso} | Calorías: ${p.calorias}</p>
            <p>Precio: $${p.precio.toFixed(2)} ${p.moneda}</p>
            <p>Stock: ${p.stock} | Rating: ${p.rating}</p>
        </div>
        <hr>
    `).join('');
}

        
form.addEventListener('submit', (e) => {
    e.preventDefault();
    const texto = inputBuscar.value.trim().toLowerCase();

    if (texto === '') {
        mostrarProductos(productos);
        return;
    }

    const filtrados = productos.filter(p =>
        p.nombre.toLowerCase().includes(texto) ||
        p.categoria.toLowerCase().includes(texto) ||
        p.marca.toLowerCase().includes(texto)
    );

    mostrarProductos(filtrados);
});
   