// Efecto Parallax
window.addEventListener('scroll', function() {
    const scrolled = window.pageYOffset;
    document.querySelector('.hero').style.backgroundPositionY = -(scrolled * 0.5) + 'px';
});

// Animación de Scroll Suave
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Efecto Hover en Gallery
document.querySelectorAll('.gallery-item').forEach(item => {
    item.addEventListener('mouseenter', function() {
        this.style.transform = 'scale(1.05)';
    });
    
    item.addEventListener('mouseleave', function() {
        this.style.transform = 'scale(1)';
    });
});

// Newsletter Submit
document.getElementById('newsletterForm').addEventListener('submit', function(e) {
    e.preventDefault();
    alert('¡Gracias por suscribirte a VoxelCore!');
    this.reset();
});

// Efecto de Máquina de Escribir
const heroText = document.querySelector('.hero-content h2');
const originalText = heroText.innerText;
let currentIndex = 0;

function typeWriter() {
    heroText.innerText = originalText.substring(0, currentIndex);
    currentIndex++;
    if(currentIndex > originalText.length) {
        currentIndex = 0;
        setTimeout(typeWriter, 3000);
    } else {
        setTimeout(typeWriter, 100);
    }
}

typeWriter();