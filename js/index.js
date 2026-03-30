document.addEventListener("DOMContentLoaded", () => {
    
    // ===============================
    // 📁 CATEGORÍAS – CONFIGURACIÓN
    // ===============================
    const container = document.querySelector("#contenedorCategorias");
    const btnCategorias = document.querySelector("#btnVerMas");
    
    // Si no existen estos elementos en la página actual, salimos para evitar errores
    if (!container || !btnCategorias) return;

    // Base de datos de categorías
    // NOTA: 'filter' debe coincidir con los values de los radio buttons en productos.html
    const categorias = [
        { 
            nombre: "AUDIO", 
            img: "/images/Audio/Headsets.png", 
            url: "/pages/productos.html?cat=Audio" 
        },
        { 
            nombre: "POWERBANKS", 
            img: "/images/Powerbank/powerbank.png", 
            url: "/pages/productos.html?cat=Energía" 
        },
        { 
            nombre: "FOTOGRAFÍA", 
            img: "/images/fotografia/camara.png", 
            url: "/pages/productos.html?cat=Fotografía" 
        },
        { 
            nombre: "COMPUTO", 
            img: "/images/laptops/chromebook.png", 
            url: "/pages/productos.html?cat=Laptops" 
        },
        { 
            nombre: "CELULARES", 
            img: "/images/celulares/smartphone de gama media.png", 
            url: "/pages/productos.html?cat=Celulares" 
        },
        { 
            nombre: "CABLES", 
            img: "/images/Powerbank/usb-ccable.png", 
            url: "/pages/productos.html?cat=Energía" // Lo mandamos a energía o creamos cat=Cables
        },
        { 
            nombre: "SMARTHOME", 
            img: "/images/smarthome/alexa.png", 
            url: "/pages/productos.html?cat=Audio" // O cat=Smarthome si agregas ese filtro
        },
        { 
            nombre: "ALMACENAMIENTO", 
            img: "/images/almacenamiento/carcasa.png", 
            url: "/pages/productos.html?cat=Laptops" 
        }
    ];

    let mostrandoMas = false;

    function renderCategorias() {
        container.innerHTML = "";

        // Mostramos 4 al inicio, o todas si se dio click en Ver Más
        const lista = mostrandoMas ? categorias : categorias.slice(0, 4);

        lista.forEach(cat => {
            container.innerHTML += `
            <div class="col-6 col-md-3 mb-4 animate-fade-in"> 
                <a href="${cat.url}" class="text-decoration-none text-dark product-card-hover">
                    <div class="h-100 border-0 d-flex flex-column align-items-center p-3" style="cursor: pointer;"> 
                        
                        <div style="height: 120px; display: flex; align-items: center; justify-content: center; margin-bottom: 15px;">
                            <img src="${cat.img}" alt="${cat.nombre}" 
                                 style="max-height: 100%; max-width: 100%; object-fit: contain; transition: transform 0.3s;"
                                 onmouseover="this.style.transform='scale(1.1)'"
                                 onmouseout="this.style.transform='scale(1)'">
                        </div>
                        
                        <h5 class="fw-bold text-uppercase mt-2" style="font-size: 1rem; letter-spacing: 1px;">${cat.nombre}</h5>
                    </div>
                </a>
            </div>
            `;
        });

        // Actualizar texto del botón
        btnCategorias.innerHTML = mostrandoMas 
            ? 'Ver menos <i class="bi bi-chevron-up ms-1"></i>' 
            : 'Ver más <i class="bi bi-chevron-down ms-1"></i>';
    }

    // Evento del botón
    btnCategorias.addEventListener("click", () => {
        mostrandoMas = !mostrandoMas;
        renderCategorias();
    });

    // Renderizado inicial
    renderCategorias();
});