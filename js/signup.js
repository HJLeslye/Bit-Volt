document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("signupForm");
    
    // Si no estamos en la página de registro, salimos
    if (!form) return;

    const usernameInput = document.getElementById("username");
    const emailInput = document.getElementById("email");
    const passInput = document.getElementById("password");
    const submitBtn = document.querySelector("button[type='submit']");
    
    // Elementos de Feedback
    const userFeedback = document.getElementById("userFeedback");
    const emailFeedback = document.getElementById("emailFeedback");
    const passwordFeedback = document.getElementById("passwordFeedback");
    const successBox = document.getElementById("successBox");

    // 1. EVENTO SUBMIT
    form.addEventListener("submit", (e) => {
        e.preventDefault();

        // Limpiar errores previos
        limpiarErrores();

        const username = usernameInput.value.trim();
        const email = emailInput.value.trim();
        const password = passInput.value;

        // Validaciones básicas
        let esValido = true;

        if (username.length < 3) {
            mostrarError(usernameInput, userFeedback, "El usuario debe tener al menos 3 caracteres.");
            esValido = false;
        }

        if (!email.includes("@")) {
            mostrarError(emailInput, emailFeedback, "Ingresa un correo válido.");
            esValido = false;
        }

        if (password.length < 8) {
            mostrarError(passInput, passwordFeedback, "La contraseña debe tener al menos 8 caracteres.");
            esValido = false;
        }

        if (!esValido) {
            sacudirBoton();
            return;
        }

        // --- LÓGICA DE GUARDADO (SIMULACIÓN DE BACKEND) ---

        // 1. Obtener lista actual de usuarios (o crear una vacía si es el primero)
        const usuariosRegistrados = JSON.parse(localStorage.getItem("usuarios")) || [];

        // 2. Verificar si el correo ya existe
        const usuarioExistente = usuariosRegistrados.find(u => u.email === email);

        if (usuarioExistente) {
            mostrarError(emailInput, emailFeedback, "Este correo ya está registrado.");
            sacudirBoton();
            return;
        }

        // 3. Crear el nuevo usuario
        const nuevoUsuario = {
            username: username,
            email: email,
            password: password, // En un caso real, esto se encriptaría
            fechaRegistro: new Date().toISOString()
        };

        // 4. Guardar en la lista y actualizar localStorage
        usuariosRegistrados.push(nuevoUsuario);
        localStorage.setItem("usuarios", JSON.stringify(usuariosRegistrados));

        // 5. ¡Éxito! Mostrar mensaje y redirigir
        mostrarExito();
    });

    // --- FUNCIONES AUXILIARES ---

    function mostrarError(input, feedback, mensaje) {
        input.classList.add("is-invalid");
        feedback.textContent = mensaje;
        feedback.style.color = "#D83865"; // Color rosa de error
    }

    function limpiarErrores() {
        [usernameInput, emailInput, passInput].forEach(input => input.classList.remove("is-invalid"));
        [userFeedback, emailFeedback, passwordFeedback].forEach(fb => fb.textContent = "");
    }

    function sacudirBoton() {
        submitBtn.classList.remove("animate-shake");
        void submitBtn.offsetWidth; // Forzar reflow
        submitBtn.classList.add("animate-shake");
    }

    function mostrarExito() {
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<span class="spinner-border spinner-border-sm"></span> Registrando...';

        setTimeout(() => {
            if (successBox) {
                successBox.classList.remove("d-none");
                successBox.classList.add("animate-fade-in");
            }
            
            // Redirigir al Login después de 1.5 segundos
            setTimeout(() => {
                window.location.href = "/pages/login.html";
            }, 1500);
        }, 1000);
    }
});