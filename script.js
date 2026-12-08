const formTarea = document.getElementById("form-tarea");

if (formTarea) {
  formTarea.addEventListener("submit", (event) => {
    event.preventDefault();

    const nuevaTarea = {
      nombre: document.getElementById("nombreTarea").value.trim(),
      descripcion: document.getElementById("descripcionTarea").value.trim(),
      asignadoA: document.getElementById("asignadoATarea").value.trim(),
      fechaEntrega: document.getElementById("fechaEntregaTarea").value.trim(),
      estado: document.getElementById("estadoTarea").value
    };

    formTarea.reset();
  });
}