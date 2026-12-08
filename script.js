// =========================================================
// Script de bloque aislado - E-commerce de Snacks
// =========================================================

(function () {
  function inicializarBloque() {
    const contenedor = document.getElementById("modulo-contenedor-base");
    if (!contenedor) return;

    contenedor.dataset.listo = "true";
  }

  document.addEventListener("DOMContentLoaded", () => {
    inicializarBloque();
  });

  window.moduloBloque = {
    init: inicializarBloque
  };
})();