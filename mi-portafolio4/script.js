/* --- 1. MENÚ MÓVIL --- */
const navMenu = document.getElementById('nav-menu');
const navToggle = document.getElementById('nav-toggle');
const navClose = document.getElementById('nav-close');

// Abrir menú
if(navToggle) {
    navToggle.addEventListener('click', () => {
        navMenu.classList.add('show-menu');
    });
}

// Cerrar menú
if(navClose) {
    navClose.addEventListener('click', () => {
        navMenu.classList.remove('show-menu');
    });
}

// Cerrar menú al hacer click en un link
const navLinks = document.querySelectorAll('.nav-link');
navLinks.forEach(n => n.addEventListener('click', () => {
    navMenu.classList.remove('show-menu');
}));

/* --- 2. TRANSICIÓN DE PÁGINA ANIMADA (Curtain Effect) --- */
// Seleccionamos todos los links que llevan a secciones internas (#)
const transitionLinks = document.querySelectorAll('a[href^="#"]');

transitionLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        // 1. Prevenir el salto inmediato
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
                
                // 5. Cambiar la clase para animación de salida (Cortina se retira)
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

/* --- 3. MODO OSCURO / CLARO --- */
const themeButton = document.getElementById('theme-toggle');
const darkTheme = 'dark-theme';
const iconTheme = 'fa-sun';

// Recuperar tema previo
const selectedTheme = localStorage.getItem('selected-theme');
const selectedIcon = localStorage.getItem('selected-icon');

const getCurrentTheme = () => document.body.classList.contains(darkTheme) ? 'dark' : 'light';
const getCurrentIcon = () => themeButton.querySelector('i').classList.contains('fa-sun') ? 'fa-sun' : 'fa-moon';

if (selectedTheme) {
  document.body.classList[selectedTheme === 'dark' ? 'add' : 'remove'](darkTheme);
  themeButton.querySelector('i').classList[selectedIcon === 'fa-sun' ? 'add' : 'remove'](iconTheme);
  // Limpiar icono previo si es necesario
  if(selectedIcon === 'fa-sun') themeButton.querySelector('i').classList.remove('fa-moon');
}

themeButton.addEventListener('click', () => {
    document.body.classList.toggle(darkTheme);
    const icon = themeButton.querySelector('i');
    
    if(document.body.classList.contains(darkTheme)){
        icon.classList.remove('fa-moon');
        icon.classList.add('fa-sun');
    } else {
        icon.classList.remove('fa-sun');
        icon.classList.add('fa-moon');
    }

    localStorage.setItem('selected-theme', getCurrentTheme());
    localStorage.setItem('selected-icon', getCurrentIcon());
});

/* --- 4. EFECTO TYPING (Simplificado) --- */
const typeEffect = document.querySelector('.txt-type');
if(typeEffect) {
    const words = JSON.parse(typeEffect.getAttribute('data-words'));
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    
    function type() {
        const currentWord = words[wordIndex % words.length];
        
        if(isDeleting) {
            typeEffect.textContent = currentWord.substring(0, charIndex - 1);
            charIndex--;
        } else {
            typeEffect.textContent = currentWord.substring(0, charIndex + 1);
            charIndex++;
        }

        let typeSpeed = isDeleting ? 50 : 100;

        if(!isDeleting && charIndex === currentWord.length) {
            isDeleting = true;
            typeSpeed = 2000; // Esperar al final de la palabra
        } else if(isDeleting && charIndex === 0) {
            isDeleting = false;
            wordIndex++;
            typeSpeed = 500;
        }

        setTimeout(type, typeSpeed);
    }
    type();
}