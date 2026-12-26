// Funciones de interacción de EcoTech Market
document.addEventListener("DOMContentLoaded", () => {
  const search = document.getElementById("busqueda");
  const table = document.getElementById("tablaProductos");
  if (search && table) {
    const rows = [...table.querySelectorAll("tbody tr")];
    const empty = document.getElementById("sinResultados");
    search.addEventListener("input", () => {
      const term = search.value.trim().toLocaleLowerCase("es");
      let visible = 0;
      rows.forEach(row => {
        const match = row.textContent.toLocaleLowerCase("es").includes(term);
        row.hidden = !match;
        if (match) visible++;
      });
      empty.classList.toggle("d-none", visible !== 0);
    });
  }

  const form = document.getElementById("formRegistro");
  if (form) {
    form.addEventListener("submit", event => {
      event.preventDefault();
      const message = document.getElementById("mensajeRegistro");
      if (!form.checkValidity()) {
        form.classList.add("was-validated");
        message.className = "mt-3 alert alert-danger";
        message.textContent = "Revisa los campos señalados antes de continuar.";
        form.reportValidity();
        return;
      }
      form.classList.add("was-validated");
      message.className = "mt-3 alert alert-success";
      message.textContent = "¡Validación correcta! Este ejercicio no envía ni almacena tus datos.";
    });
    form.addEventListener("reset", () => {
      form.classList.remove("was-validated");
      const message = document.getElementById("mensajeRegistro");
      message.className = "mt-3";
      message.textContent = "";
    });
  }
});
