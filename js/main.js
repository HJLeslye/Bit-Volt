/**
 * MAIN.JS - Lógica principal de Bit&Volt
 * Encargado de: Carga de componentes, Gestión de Sesión, Buscador y Menú Lateral.
 */

document.addEventListener("DOMContentLoaded", async function () {
    console.log("🚀 Iniciando aplicación Bit&Volt...");

    // ==========================================
    // 1. CARGA DE COMPONENTES (Header y Footer)
    // ==========================================
    const cargarComponente = async (idContenedor, rutaArchivo) => {
        const contenedor = document.getElementById(idContenedor);
        if (!contenedor) return; // Si no existe el contenedor en esta página, salimos

        try {
            const respuesta = await fetch(rutaArchivo);
            if (respuesta.ok) {
                const html = await respuesta.text();
                contenedor.innerHTML = html;
            } else {
                console.error(`❌ Error al cargar ${rutaArchivo}: ${respuesta.status}`);
            }
        } catch (error) {
            console.error(`❌ Error de conexión al cargar ${rutaArchivo}`, error);
        }
    };

    // Cargamos Navbar y Footer (Usamos await para asegurar que existan antes de manipularlos)
    await cargarComponente('navbar-container', '/components/navbar.html');
    await cargarComponente('footer-container', '/components/footer.html');

    // ==========================================
    // 2. INICIALIZAR FUNCIONES (Una vez cargado el HTML)
    // ==========================================
    actualizarNavbarSegunSesion();
    iniciarBuscador();
});


// ==========================================
// 3. GESTIÓN DE SESIÓN (LOGIN / LOGOUT)
// ==========================================

// Función para mostrar/ocultar botones según si el usuario está logueado
function actualizarNavbarSegunSesion() {
    // Leemos la sesión del localStorage
    const usuarioLogueado = JSON.parse(localStorage.getItem("sesionActiva"));
    
    // Elementos del Navbar Desktop
    const grupoVisitante = document.getElementById("grupo-visitante");
    const grupoUsuario = document.getElementById("grupo-usuario");
    const navUsername = document.getElementById("nav-username");
    
    // Elementos del Menú Móvil
    const mobileVisitante = document.getElementById("mobile-visitante");
    const mobileUsuario = document.getElementById("mobile-usuario");
    const mobileUsername = document.getElementById("mobile-username");

    // Protección: Si el navbar no cargó bien, no hacemos nada
    if (!grupoVisitante) return;

    if (usuarioLogueado) {
        // --- CASO: USUARIO LOGUEADO ---
        
        // Desktop: Ocultar botones de registro, Mostrar perfil
        grupoVisitante.classList.remove("d-lg-flex");
        grupoVisitante.classList.add("d-none");
        
        grupoUsuario.classList.remove("d-none");
        grupoUsuario.classList.add("d-flex");
        
        if(navUsername) navUsername.textContent = usuarioLogueado.username;

        // Móvil: Mostrar sección de usuario
        if(mobileVisitante) mobileVisitante.classList.add("d-none");
        if(mobileUsuario) {
            mobileUsuario.classList.remove("d-none");
            if(mobileUsername) mobileUsername.textContent = usuarioLogueado.username;
        }

    } else {
        // --- CASO: VISITANTE (NO LOGUEADO) ---
        
        // Desktop
        grupoUsuario.classList.remove("d-flex");
        grupoUsuario.classList.add("d-none");

        grupoVisitante.classList.remove("d-none");
        grupoVisitante.classList.add("d-lg-flex");

        // Móvil
        if(mobileUsuario) mobileUsuario.classList.add("d-none");
        if(mobileVisitante) mobileVisitante.classList.remove("d-none");
    }
}

// Función Global para Cerrar Sesión (Se llama desde el HTML onclick)
window.cerrarSesionGlobal = function() {
    localStorage.removeItem("sesionActiva");
    // Recargamos la página o vamos al home para reflejar cambios
    window.location.href = "/index.html";
};


// ==========================================
// 4. LÓGICA DEL MENÚ LATERAL (OFFCANVAS)
// ==========================================

// Función Global para abrir/cerrar submenús (Ofertas, Categorías)
window.toggleMenu = function(id) {
    const submenu = document.getElementById(id);
    
    // Cierra otros submenús abiertos para mantener orden
    document.querySelectorAll('.submenu').forEach(menu => {
        if (menu !== submenu) menu.style.display = "none";
    });

    // Alternar visualización
    if (submenu) {
        submenu.style.display = submenu.style.display === "block" ? "none" : "block";
    }
};


// ==========================================
// 5. LÓGICA DEL BUSCADOR
// ==========================================
function iniciarBuscador() {
    
    // Base de datos de productos (Simulada)
    const productos = [
        "Audífonos Inalámbricos (TWS)", "Audífonos de Diadema (Noise Cancelling)", 
        "Altavoz Portátil Bluetooth", "Micrófono de Condensador USB", 
        "Audífonos de Diadema (Gaming)", "Barra de Sonido",
        "Audífonos Inalámbricos Deportivos", "Altavoz Inteligente con Pantalla", 
        "Audífonos In-Ear con Cable", "Receptor/Transmisor Bluetooth", 
        "Powerbank de Alta Capacidad", "Cargador Rápido USB-C (GaN)",
        "Cargador Inalámbrico MagSafe", "Powerbank con Carga Inalámbrica", 
        "Cargador de Pared de Múltiples Puertos", "Cable USB-C de Malla Reforzada", 
        "Adaptador de Viaje Universal", "Hub USB-C Multipuerto",
        "Estación de Carga de Escritorio", "Batería Externa para Laptop", 
        "Smartphone Premium (iOS)", "Smartphone Premium (Android)", 
        "Smartphone Plegable", "Smartphone de Gama Media",
        "Smartphone con Énfasis en Fotografía", "Teléfono Robusto (Resistente)", 
        "Reloj Inteligente (Smartwatch)", "Pulsera de Actividad (Fitness Tracker)", 
        "Smartphone con Batería Larga Duración", "Tableta de Alta Gama",
        "Laptop Ultraligera (Productividad)", "Laptop de Alta Potencia (Windows)", 
        "Laptop para Gaming", "Laptop Convertible (2-en-1)", "Chromebook", 
        "Estación de Trabajo Portátil", "Monitor Externo Portátil",
        "Teclado Mecánico Inalámbrico", "Mouse Vertical Ergonómico", 
        "Webcam 4K de Alta Definición"
    ];

    // Función auxiliar para configurar inputs (Desktop y Mobile)
    function configurarInput(inputId, listId) {
        const input = document.getElementById(inputId);
        const list = document.getElementById(listId);
        let index = -1; 

        // Si no existe el input (ej. en página de login limpia), salimos
        if (!input || !list) return;

        // Al escribir...
        input.addEventListener("input", () => {
            const valor = input.value.toLowerCase();
            list.innerHTML = "";
            index = -1;
            
            if (valor.length < 2) { 
                list.style.display = "none";
                return;
            }

            // Filtrar productos
            const coincidencias = productos
                .filter(p => p.toLowerCase().includes(valor))
                .slice(0, 8); // Mostrar máximo 8 resultados

            coincidencias.forEach(prod => {
                const item = document.createElement("div");
                item.className = "autocomplete-item";
                item.textContent = prod;
                
                // Estilos básicos de respaldo
                item.style.padding = "10px";
                item.style.cursor = "pointer";
                item.style.backgroundColor = "white";
                item.style.borderBottom = "1px solid #eee";

                // Eventos Hover/Click
                item.addEventListener("mouseenter", () => item.style.backgroundColor = "#f0f0f0");
                item.addEventListener("mouseleave", () => item.style.backgroundColor = "white");
                
                item.addEventListener("click", () => {
                    input.value = prod;
                    list.style.display = "none";
                    redirigirBusqueda(prod);
                });
                
                list.appendChild(item);
            });

            list.style.display = coincidencias.length ? "block" : "none";
            // Posicionamiento absoluto para que flote
            list.style.position = "absolute";
            list.style.width = "100%";
            list.style.zIndex = "1000";
        });

        // Navegación con Teclado (Flechas y Enter)
        input.addEventListener('keydown', function (e) {
            const items = list.querySelectorAll(".autocomplete-item");

            if (e.key === "ArrowDown") {
                if(items.length) {
                    index = (index + 1) % items.length;
                    actualizarSeleccion(items, index);
                }
            } else if (e.key === "ArrowUp") {
                e.preventDefault();
                if(items.length) {
                    index = (index - 1 + items.length) % items.length;
                    actualizarSeleccion(items, index);
                }
            } else if (e.key === "Enter") {
                if (index > -1 && items[index]) {
                    input.value = items[index].textContent;
                    list.style.display = "none";
                    redirigirBusqueda(input.value);
                } else if (this.value.trim() !== "") {
                    redirigirBusqueda(this.value);
                }
            }
        });
        
        // Clic en icono de Lupa
        const icon = input.nextElementSibling;
        if(icon && icon.classList.contains('bi-search')) {
             icon.addEventListener('click', function () {
                if (input.value.trim() !== "") {
                    redirigirBusqueda(input.value);
                }
            });
        }
    }

    // Resaltar selección con flechas
    function actualizarSeleccion(items, idx) {
        items.forEach(el => el.style.backgroundColor = "white");
        if (items[idx]) items[idx].style.backgroundColor = "#e9ecef";
    }

    // Redirección
    function redirigirBusqueda(termino) {
        // En una app real, esto llevaría a results.html
        window.location.href = `/pages/search-results.html?query=${encodeURIComponent(termino.toLowerCase())}`;
    }

    // Inicializar inputs
    configurarInput("searchInput", "autocompleteList");
    configurarInput("searchInputMobile", "autocompleteListMobile");

    // Cerrar lista al hacer clic fuera
    document.addEventListener("click", (e) => {
        if (!e.target.classList.contains("search-input")) {
            document.querySelectorAll(".autocomplete-list").forEach(l => l.style.display = "none");
        }
    });
}