document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("formTrabajo");
  const successMsg = document.getElementById("mensajeExito");

  form.addEventListener("submit", function (event) {
    // 1. Detener el envío automático del formulario
    event.preventDefault();
    event.stopPropagation();

    // 2. Verificar validez usando Bootstrap y lógica JS
    if (form.checkValidity()) {
      // Si todo es válido, simulamos el envío...
      enviarDatos();
    } else {
      // Si no, mostramos los errores visuales
      form.classList.add("was-validated");
    }
  });

  function enviarDatos() {
    // Simulación de carga (puedes agregar un spinner aquí si quieres)
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;

    submitBtn.disabled = true;
    submitBtn.innerHTML =
      '<span class="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span> Enviando...';

    // Simulamos un retraso de red de 1.5 segundos
    setTimeout(() => {
      // Ocultar formulario
      form.style.display = "none";
      // Mostrar mensaje de éxito
      successMsg.classList.remove("d-none");

      // (Opcional) Resetear el formulario por si lo abren de nuevo
      form.reset();
      form.classList.remove("was-validated");
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalText;
    }, 1500);
  }
});
