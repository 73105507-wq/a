/* ================================== */
/* 1. MENÚ MÓVIL             */
/* ================================== */
const navMenu = document.getElementById('nav-menu');
const navToggle = document.getElementById('nav-toggle');
const navClose = document.getElementById('nav-close');

// Mostrar menú
if(navToggle) {
    navToggle.addEventListener('click', () => {
        navMenu.classList.add('show-menu');
    });
}

// Ocultar menú
if(navClose) {
    navClose.addEventListener('click', () => {
        navMenu.classList.remove('show-menu');
    });
}

// Ocultar menú al hacer click en un enlace (en móvil)
const navLinks = document.querySelectorAll('.nav-link');
navLinks.forEach(n => n.addEventListener('click', () => {
    navMenu.classList.remove('show-menu');
}));


/* ================================== */
/* 2. TRANSICIÓN DE PÁGINA ANIMADA    */
/* (Efecto Cortina entre secciones)   */
/* ================================== */
const transitionLinks = document.querySelectorAll('a[href^="#"]');

transitionLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        // 1. Prevenir el salto inmediato del ancla
        e.preventDefault();
        
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            // 2. Activar animación de entrada (Cortina sube)
            document.body.classList.add('is-transitioning');
            
            // 3. Esperar a que la cortina cubra la pantalla (600ms según CSS)
            setTimeout(() => {
                // 4. Mover el scroll a la sección
                targetSection.scrollIntoView({ behavior: 'auto' });
                
                // 5. Activar animación de salida (Cortina se retira)
                document.body.classList.remove('is-transitioning');
                document.body.classList.add('is-transitioning-out');
                
                // 6. Limpiar clases después de la animación de salida
                setTimeout(() => {
                    document.body.classList.remove('is-transitioning-out');
                }, 600); // Tiempo igual a la transición CSS
                
            }, 600);
        }
    });
});


/* ================================== */
/* 3. MODO OSCURO / CLARO        */
/* ================================== */
const themeButton = document.getElementById('theme-toggle');
const darkTheme = 'dark-theme';
const sunIcon = 'fa-sun';
const moonIcon = 'fa-moon';

// Funciones auxiliares para obtener el estado actual
const getCurrentTheme = () => document.body.classList.contains(darkTheme) ? 'dark' : 'light';
const getCurrentIcon = () => themeButton.querySelector('i').classList.contains(sunIcon) ? sunIcon : moonIcon;

// Cargar tema previo del localStorage
const selectedTheme = localStorage.getItem('selected-theme');
const selectedIcon = localStorage.getItem('selected-icon');

if (selectedTheme) {
    document.body.classList[selectedTheme === 'dark' ? 'add' : 'remove'](darkTheme);
    // Asegurar que el ícono correcto se muestre al cargar
    const iconElement = themeButton.querySelector('i');
    iconElement.classList.remove(sunIcon, moonIcon);
    iconElement.classList.add(selectedIcon);
}

// Evento al hacer click en el botón
themeButton.addEventListener('click', () => {
    document.body.classList.toggle(darkTheme);
    const icon = themeButton.querySelector('i');
    
    // Cambiar el ícono
    if(document.body.classList.contains(darkTheme)){
        icon.classList.remove(moonIcon);
        icon.classList.add(sunIcon);
    } else {
        icon.classList.remove(sunIcon);
        icon.classList.add(moonIcon);
    }

    // Guardar la selección actual en localStorage
    localStorage.setItem('selected-theme', getCurrentTheme());
    localStorage.setItem('selected-icon', getCurrentIcon());
});

/* ================================== */
/* 4. EFECTO TYPING (Hero)     */
/* ================================== */
const typeEffect = document.querySelector('.txt-type');
if(typeEffect) {
    // Las palabras a escribir se obtienen del atributo data-words en HTML
    const words = JSON.parse(typeEffect.getAttribute('data-words'));
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    
    function type() {
        // Palabra actual, se cicla con el operador módulo
        const currentWord = words[wordIndex % words.length];
        
        if(isDeleting) {
            // Modo borrado: Quitar un caracter
            typeEffect.textContent = currentWord.substring(0, charIndex - 1);
            charIndex--;
        } else {
            // Modo escritura: Añadir un caracter
            typeEffect.textContent = currentWord.substring(0, charIndex + 1);
            charIndex++;
        }

        let typeSpeed = isDeleting ? 50 : 100; // Velocidad de escritura/borrado

        // Condición de fin de palabra
        if(!isDeleting && charIndex === currentWord.length) {
            isDeleting = true;
            typeSpeed = 2000; // Esperar al final de la palabra
        } 
        // Condición de fin de borrado
        else if(isDeleting && charIndex === 0) {
            isDeleting = false;
            wordIndex++; // Mover a la siguiente palabra
            typeSpeed = 500; // Pequeña pausa antes de empezar a escribir la siguiente
        }

        setTimeout(type, typeSpeed);
    }
    type(); // Iniciar el bucle de la función
}

/* ================================== */
/* 5. GESTIÓN BÁSICA DEL FORMULARIO   */
/* ================================== */
const contactForm = document.getElementById('contact-form');
const formMessage = document.getElementById('form-message');

if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Simulación de envío de formulario (¡En un proyecto real, usarías un servicio de backend o Formspree!)
        formMessage.textContent = 'Enviando mensaje...';
        formMessage.style.color = 'var(--first-color)';

        setTimeout(() => {
            // Limpiar campos después de la simulación
            contactForm.reset(); 
            
            formMessage.textContent = '✅ ¡Mensaje enviado con éxito! Te contactaré pronto.';
            formMessage.style.color = 'green';
            
            setTimeout(() => {
                formMessage.textContent = ''; // Limpiar mensaje después de 5 segundos
            }, 5000);
            
        }, 2000); // Simular 2 segundos de latencia de red
    });
}