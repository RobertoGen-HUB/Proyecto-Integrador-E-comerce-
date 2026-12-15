
// ======================================
// MÓDULO SOPORTE - SNACKS ÑAMÑAM
// ======================================

// Obtener el formulario
const formulario = document.getElementById("formSoporte");

// Obtener el espacio donde mostraremos el resultado
const resultado = document.getElementById("resultadoTicket");


// ======================================
// GENERAR FOLIO DEL TICKET
// ======================================

function generarFolio() {

    let ultimoFolio = Number(localStorage.getItem("ultimoFolio")) || 0;

    ultimoFolio++;

    localStorage.setItem("ultimoFolio", ultimoFolio);

    return "SN-" + String(ultimoFolio).padStart(5, "0");
}


// ======================================
// REGISTRAR SOLICITUD
// ======================================

formulario.addEventListener("submit", function(event) {

    // Evitar que la página se recargue
    event.preventDefault();

    // Validar formulario
    if (!formulario.checkValidity()) {
        formulario.reportValidity();
        return;
    }

    // Obtener información del formulario
    const nombre = document.getElementById("nombre").value.trim();
    const correo = document.getElementById("correo").value.trim();
    const pedido = document.getElementById("pedido").value.trim();
    const motivo = document.getElementById("motivo").value;
    const descripcion = document.getElementById("descripcion").value.trim();

    // Validar que los campos de texto no estén vacíos
    if (!nombre || !correo || !descripcion) {
        resultado.innerHTML = `
            <div class="alert alert-danger">
                Por favor completa todos los campos obligatorios.
            </div>
        `;
        return;
    }

    // Generar folio
    const folio = generarFolio();

    // Crear objeto del ticket
    const ticket = {
        folio: folio,
        nombre: nombre,
        correo: correo,
        pedido: pedido,
        motivo: motivo,
        descripcion: descripcion,
        estado: "Pendiente",
        fecha: new Date().toLocaleString("es-MX")
    };

    // Recuperar tickets guardados
    let tickets = JSON.parse(localStorage.getItem("tickets")) || [];

    // Agregar nuevo ticket
    tickets.push(ticket);

    // Guardar tickets
    localStorage.setItem("tickets", JSON.stringify(tickets));

    // Mostrar confirmación
    resultado.innerHTML = `
        <div class="alert alert-success">
            <h5 class="alert-heading">¡Ticket generado correctamente!</h5>

            <p class="mb-1">
                Tu número de seguimiento es:
            </p>

            <h4>${folio}</h4>

            <p class="mb-0">
                Estado de la solicitud: <strong>Pendiente</strong>
            </p>
        </div>
    `;

    // Limpiar formulario
    formulario.reset();

});
