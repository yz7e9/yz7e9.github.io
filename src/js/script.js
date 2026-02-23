// Lógica de Tema Oscuro/Claro con prefers-color-scheme
const themeToggle = document.getElementById('themeToggle');
const body = document.documentElement; // Usamos el root para las variables

// Función para obtener el tema actual
const getCurrentTheme = () => {
    // 1. Mirar si hay algo guardado en el localStorage
    const saved = localStorage.getItem('theme');
    if (saved) return saved;

    // 2. Si no, mirar la preferencia del sistema
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
};

// Aplicar el tema al cargar
body.setAttribute('data-theme', getCurrentTheme());

themeToggle.addEventListener('click', () => {
    // Detectamos qué tema se está aplicando realmente ahora
    let current = body.getAttribute('data-theme');

    // Alternamos
    const newTheme = current === 'light' ? 'dark' : 'light';

    body.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
});

// Escuchar cambios en la preferencia del sistema mientras la página está abierta
window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', e => {
    // Solo actualizamos automáticamente si el usuario no ha forzado una preferencia manual
    if (!localStorage.getItem('theme')) {
        body.setAttribute('data-theme', e.matches ? 'dark' : 'light');
    }
});

// Navbar Scroll
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 20) navbar.classList.add('scrolled');
    else navbar.classList.remove('scrolled');
});

// Intersection Observer para revelación
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) entry.target.classList.add('active');
    });
}, { threshold: 0.1 });
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// Form handling
document.getElementById('contactForm').addEventListener('submit', function (e) {
    e.preventDefault();
    const msg = document.getElementById('successMsg');
    msg.style.display = 'block';
    this.reset();
    setTimeout(() => msg.style.display = 'none', 3000);
});