document.addEventListener("DOMContentLoaded", () => {
    // 1. OBTENER ELEMENTOS DEL DOM
    const form = document.getElementById("loginForm");
    
    // Si no estamos en la página de login (por si acaso), salimos
    if (!form) return;

    const emailInput = document.getElementById("email");
    const passInput = document.getElementById("password");
    const submitBtn = document.getElementById("submitBtn");
    
    // Elementos para mostrar mensajes (Feedback)
    const emailFeedback = document.getElementById("emailFeedback");
    const passwordFeedback = document.getElementById("passwordFeedback");
    const successBox = document.getElementById("successBox");
    const showBtn = document.querySelector(".btn-showpass");

    // 2. FUNCIÓN: MOSTRAR/OCULTAR CONTRASEÑA
    if (showBtn) {
        showBtn.addEventListener("click", () => {
            const isPassword = passInput.type === "password";
            passInput.type = isPassword ? "text" : "password";
            
            // Cambiamos el icono: Ojo normal vs Ojo tachado
            showBtn.innerHTML = isPassword 
                ? '<i class="bi bi-eye-fill"></i>' 
                : '<i class="bi bi-eye-slash-fill"></i>';
        });
    }

    // 3. EVENTO DE ENVÍO (SUBMIT)
    form.addEventListener("submit", (e) => {
        e.preventDefault(); // Evita que la página se recargue sola

        // Limpiamos errores visuales previos
        limpiarErrores();

        const email = emailInput.value.trim();
        const password = passInput.value;
        let esValido = true;

        // --- VALIDACIONES VISUALES BÁSICAS ---
        if (!email) {
            marcarError(emailInput, emailFeedback, "Ingresa tu correo.");
            esValido = false;
        }
        if (!password) {
            marcarError(passInput, passwordFeedback, "Ingresa tu contraseña.");
            esValido = false;
        }

        if (!esValido) {
            sacudirBoton();
            return;
        }

        // --- LÓGICA DE SIMULACIÓN (BACKEND FALSO) ---

        // A. Recuperamos la lista de usuarios guardados
        // JSON.parse convierte el texto guardado de vuelta a un Array de objetos
        const usuariosRegistrados = JSON.parse(localStorage.getItem("usuarios")) || [];

        // B. Buscamos si existe alguien con ese correo Y esa contraseña
        const usuarioEncontrado = usuariosRegistrados.find(u => u.email === email && u.password === password);

        if (usuarioEncontrado) {
            // --- ¡ÉXITO! ---
            
            // 1. Guardamos la "Sesión Activa"
            // Solo guardamos datos públicos (nombre, email), nunca la contraseña en la sesión
            const datosSesion = {
                username: usuarioEncontrado.username,
                email: usuarioEncontrado.email,
                loginTime: new Date().toISOString()
            };
            
            localStorage.setItem("sesionActiva", JSON.stringify(datosSesion));

            // 2. Feedback Visual (Loading)
            submitBtn.disabled = true;
            submitBtn.innerHTML = '<span class="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span> Ingresando...';

            // 3. Mostrar mensaje y Redirigir
            setTimeout(() => {
                if(successBox) {
                    successBox.classList.remove("d-none");
                    successBox.classList.add("animate-fade-in");
                }

                // Esperamos 1 segundo para que el usuario lea "Éxito" y lo mandamos al Home
                setTimeout(() => {
                    window.location.href = "/index.html"; 
                }, 1000);

            }, 1000); // Simula 1 segundo de carga de red

        } else {
            // --- ERROR: DATOS INCORRECTOS ---
            // Si no se encontró el usuario o la clave está mal
            marcarError(passInput, passwordFeedback, "Correo o contraseña incorrectos.");
            marcarError(emailInput, emailFeedback, ""); // Marcamos también el email en rojo
            sacudirBoton();
        }
    });

    // --- FUNCIONES AYUDANTES (HELPERS) ---

    function marcarError(input, feedbackElement, mensaje) {
        input.classList.add("is-invalid");
        if (feedbackElement) {
            feedbackElement.textContent = mensaje;
            feedbackElement.style.color = "#D83865"; // Tu color rosa de error
        }
    }

    function limpiarErrores() {
        emailInput.classList.remove("is-invalid");
        passInput.classList.remove("is-invalid");
        if(emailFeedback) emailFeedback.textContent = "";
        if(passwordFeedback) passwordFeedback.textContent = "";
    }

    function sacudirBoton() {
        submitBtn.classList.remove("animate-shake");
        void submitBtn.offsetWidth; // Truco para reiniciar la animación CSS
        submitBtn.classList.add("animate-shake");
    }
});