document.addEventListener("DOMContentLoaded", function () {
  // --- SIMULACIÓN DE ENVÍO ---
  const form = document.getElementById("contactForm");
  const messageFeedback = document.getElementById("messageFeedback");
  const submitBtn = document.getElementById("submitBtn");

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    // 1. Validar campos
    if (!form.checkValidity()) {
      e.stopPropagation();
      form.classList.add("was-validated");
      return;
    }
    form.classList.add("was-validated");

    // 2. Estado de carga (Loading)
    const originalBtnText = submitBtn.innerHTML;
    submitBtn.disabled = true;
    submitBtn.innerHTML =
      '<span class="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span> Enviando...';
    messageFeedback.innerHTML = ""; // Limpiar mensajes previos

    // Recoger datos (Solo para mostrar en consola si quieres ver que funciona)
    const datosSimulados = {
      nombre: document.getElementById("nombre").value,
      email: document.getElementById("email").value,
      asunto: document.getElementById("asunto").value,
    };
    console.log("Simulando envío de datos:", datosSimulados);

    // 3. Simular espera de 2 segundos (2000 ms)
    setTimeout(() => {
      // Acción después de la espera (Éxito)
      messageFeedback.innerHTML = `
                        <div class="alert alert-success mt-3 shadow-sm text-center" role="alert">
                            <i class="bi bi-check-circle-fill me-2 display-6 d-block mb-2 text-success"></i>
                            <strong>¡Mensaje enviado correctamente!</strong><br>
                            Gracias por contactarnos, ${datosSimulados.nombre}.
                        </div>
                    `;

      // Limpiar y restaurar
      form.reset();
      form.classList.remove("was-validated");
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalBtnText;
    }, 2000); // <-- Tiempo de simulación
  });

  // --- BÚSQUEDA SIMPLE (Visual) ---
  const searchInput = document.getElementById("searchInput");
  const autocompleteList = document.getElementById("autocompleteList");
  const productosDemo = [
    "Audífonos",
    "Bocinas",
    "Cargadores",
    "Samsung",
    "Cables",
    "Laptops",
  ];

  searchInput.addEventListener("input", function () {
    const val = this.value;
    autocompleteList.innerHTML = "";
    if (!val) {
      autocompleteList.style.display = "none";
      return;
    }

    const matches = productosDemo.filter((p) =>
      p.toLowerCase().includes(val.toLowerCase())
    );
    if (matches.length > 0) {
      autocompleteList.style.display = "block";
      matches.forEach((match) => {
        const item = document.createElement("a");
        item.className = "list-group-item list-group-item-action";
        item.href = "#";
        item.innerText = match;
        autocompleteList.appendChild(item);
      });
    } else {
      autocompleteList.style.display = "none";
    }
  });

  document.addEventListener("click", function (e) {
    if (e.target !== searchInput) autocompleteList.style.display = "none";
  });
});
