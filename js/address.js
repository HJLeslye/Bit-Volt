let modalBootstrap;

document.addEventListener("DOMContentLoaded", () => {
    const modalEl = document.getElementById('modalAddress');
    modalBootstrap = new bootstrap.Modal(modalEl);
    cargarDirecciones();
});

// 1. LEER
function cargarDirecciones() {
    const usuario = obtenerUsuarioCompleto();
    const listaDiv = document.getElementById("addressesList");
    const emptyState = document.getElementById("emptyState");

    listaDiv.innerHTML = "";

    if (usuario.direcciones && usuario.direcciones.length > 0) {
        emptyState.classList.add("d-none");

        usuario.direcciones.forEach((dir, index) => {
            const card = document.createElement("div");
            card.className = "address-card animate-fade-in";
            card.innerHTML = `
                        <div class="card-actions">
                            <button class="btn-icon text-edit" onclick="abrirModalParaEditar(${index})" title="Editar">
                                <i class="bi bi-pencil-square"></i>
                            </button>
                            <button class="btn-icon text-delete" onclick="borrarDireccion(${index})" title="Eliminar">
                                <i class="bi bi-trash"></i>
                            </button>
                        </div>
                        <div class="address-title">${dir.calle}</div>
                        <div class="address-details">${dir.ciudad}, ${dir.estado}, CP ${dir.cp}</div>
                        <div class="address-details fw-bold text-primary">
                            <i class="bi bi-tag-fill me-1"></i> ${dir.nombre}
                        </div>
                    `;
            listaDiv.appendChild(card);
        });
    } else {
        emptyState.classList.remove("d-none");
    }
}

// 2. GUARDAR (CREAR / EDITAR)
document.getElementById("addressForm").addEventListener("submit", (e) => {
    e.preventDefault();

    const nuevaInfo = {
        calle: document.getElementById("inputCalle").value,
        cp: document.getElementById("inputCP").value,
        ciudad: document.getElementById("inputCiudad").value,
        estado: document.getElementById("inputEstado").value, // Toma valor del Select
        nombre: document.getElementById("inputNombre").value  // Toma valor del Select
    };

    const indexEditar = document.getElementById("editIndex").value;
    const usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
    const sesion = JSON.parse(localStorage.getItem("sesionActiva"));
    const uIndex = usuarios.findIndex(u => u.email === sesion.email);

    if (uIndex !== -1) {
        if (!usuarios[uIndex].direcciones) usuarios[uIndex].direcciones = [];

        if (indexEditar !== "") {
            // Editar
            usuarios[uIndex].direcciones[parseInt(indexEditar)] = nuevaInfo;
        } else {
            // Crear
            usuarios[uIndex].direcciones.push(nuevaInfo);
        }

        localStorage.setItem("usuarios", JSON.stringify(usuarios));
        cargarDirecciones();
        modalBootstrap.hide();
    }
});

// 3. ABRIR MODAL CREAR
window.abrirModalParaCrear = function () {
    document.getElementById("addressForm").reset();
    document.getElementById("editIndex").value = "";

    // Valores por defecto para los selects
    document.getElementById("inputEstado").value = "";
    document.getElementById("inputNombre").value = "Casa";

    document.getElementById("modalTitle").innerText = "Nueva Dirección";
    modalBootstrap.show();
};

// 4. ABRIR MODAL EDITAR
window.abrirModalParaEditar = function (index) {
    const usuario = obtenerUsuarioCompleto();
    const dir = usuario.direcciones[index];

    document.getElementById("inputCalle").value = dir.calle;
    document.getElementById("inputCP").value = dir.cp;
    document.getElementById("inputCiudad").value = dir.ciudad;
    document.getElementById("inputEstado").value = dir.estado; // Select automático
    document.getElementById("inputNombre").value = dir.nombre; // Select automático

    document.getElementById("editIndex").value = index;
    document.getElementById("modalTitle").innerText = "Editar Dirección";
    modalBootstrap.show();
};

// 5. BORRAR
window.borrarDireccion = function (index) {
    if (confirm("¿Eliminar esta dirección?")) {
        const usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
        const sesion = JSON.parse(localStorage.getItem("sesionActiva"));
        const uIndex = usuarios.findIndex(u => u.email === sesion.email);

        if (uIndex !== -1) {
            usuarios[uIndex].direcciones.splice(index, 1);
            localStorage.setItem("usuarios", JSON.stringify(usuarios));
            cargarDirecciones();
        }
    }
};

function obtenerUsuarioCompleto() {
    const sesion = JSON.parse(localStorage.getItem("sesionActiva"));
    const usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
    return usuarios.find(u => u.email === sesion.email) || {};
}