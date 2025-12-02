// Función para cambiar entre tabs
function switchTab(tabId) {
    // Obtener todos los tabs y contenidos
    const tabs = document.querySelectorAll('.tab');
    const contents = document.querySelectorAll('.tab-content');

    // Remover la clase active de todos los tabs
    tabs.forEach(tab => {
        tab.classList.remove('active');
    });

    // Remover la clase active de todos los contenidos
    contents.forEach(content => {
        content.classList.remove('active');
    });

    // Agregar la clase active al tab seleccionado
    document.getElementById(tabId).classList.add('active');
    event.currentTarget.classList.add('active');
}

// Función para hacer scroll suave a una sección
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ 
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// Animación al hacer scroll
window.addEventListener('scroll', () => {
    const cards = document.querySelectorAll('.video-card, .material-card, .exercise-card');
    
    cards.forEach(card => {
        const cardTop = card.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;
        
        if (cardTop < windowHeight - 100) {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }
    });
});

// Inicializar animaciones al cargar la página
document.addEventListener('DOMContentLoaded', () => {
    // Configurar opacidad inicial de las tarjetas
    const cards = document.querySelectorAll('.video-card, .material-card, .exercise-card');
    cards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'all 0.5s ease';
    });

    // Mostrar mensaje de bienvenida
    console.log('🚀 Bienvenido a DB Academy - Tu camino hacia el dominio de las bases de datos');
});

// Efecto hover mejorado para tarjetas de video
const videoCards = document.querySelectorAll('.video-card');
videoCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-10px) scale(1.02)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
    });
});

// Contador de vistas simulado (opcional)
function updateViewCount() {
    const viewCounters = document.querySelectorAll('.video-meta span:last-child');
    viewCounters.forEach(counter => {
        // Aquí podrías implementar lógica para actualizar vistas desde un backend
        console.log('Vista registrada');
    });
}

// Función para simular inicio de ejercicio
document.addEventListener('click', (e) => {
    if (e.target.closest('.exercise-card .btn')) {
        const exerciseCard = e.target.closest('.exercise-card');
        const exerciseTitle = exerciseCard.querySelector('h3').textContent;
        alert(`🎯 Iniciando ejercicio: ${exerciseTitle}\n\n¡Prepárate para demostrar tus conocimientos!`);
    }
});

// Manejo de navegación responsive
const navLinks = document.querySelectorAll('.nav-links a');
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href').substring(1);
        scrollToSection(targetId);
    });
});

// Efecto parallax suave en hero
window.addEventListener('scroll', () => {
    const hero = document.querySelector('.hero');
    const scrolled = window.pageYOffset;
    if (hero) {
        hero.style.transform = `translateY(${scrolled * 0.5}px)`;
        hero.style.opacity = `${1 - scrolled / 500}`;
    }
});

// Guardar progreso del usuario (usando localStorage)
function saveProgress(section, completed) {
    const progress = JSON.parse(localStorage.getItem('dbAcademyProgress') || '{}');
    progress[section] = completed;
    localStorage.setItem('dbAcademyProgress', JSON.stringify(progress));
    console.log('Progreso guardado:', progress);
}

// Cargar progreso del usuario
function loadProgress() {
    const progress = JSON.parse(localStorage.getItem('dbAcademyProgress') || '{}');
    console.log('Progreso cargado:', progress);
    return progress;
}

// Función para mostrar notificación
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.style.position = 'fixed';
    notification.style.top = '20px';
    notification.style.right = '20px';
    notification.style.padding = '1rem 2rem';
    notification.style.borderRadius = '12px';
    notification.style.zIndex = '10000';
    notification.style.animation = 'slideIn 0.3s ease';
    notification.textContent = message;
    
    if (type === 'success') {
        notification.style.background = 'linear-gradient(135deg, #10b981, #059669)';
    } else if (type === 'error') {
        notification.style.background = 'linear-gradient(135deg, #ef4444, #dc2626)';
    } else {
        notification.style.background = 'linear-gradient(135deg, #6366f1, #8b5cf6)';
    }
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.remove();
    }, 3000);
}

// Inicializar todo al cargar
window.onload = () => {
    loadProgress();
    console.log('✅ DB Academy cargada correctamente');
};