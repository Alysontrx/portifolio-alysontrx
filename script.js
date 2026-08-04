document.addEventListener("DOMContentLoaded", () => {
    // 1. Animações de Scroll leves (Vanilla JS, sem GSAP pesado)
    const revealElements = document.querySelectorAll('.reveal');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Adiciona uma classe de animação quando aparece na tela
                entry.target.style.transition = `transform 0.6s ease-out, opacity 0.6s ease-out`;
                
                // Aplica delays baseados nas classes
                if (entry.target.classList.contains('delay-1')) {
                    entry.target.style.transitionDelay = '0.15s';
                } else if (entry.target.classList.contains('delay-2')) {
                    entry.target.style.transitionDelay = '0.3s';
                } else if (entry.target.classList.contains('delay-3')) {
                    entry.target.style.transitionDelay = '0.45s';
                } else if (entry.target.classList.contains('delay-4')) {
                    entry.target.style.transitionDelay = '0.6s';
                }

                entry.target.style.transform = 'translateY(0)';
                entry.target.style.opacity = '1';
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    // Estado inicial dos elementos
    revealElements.forEach(el => {
        el.style.transform = 'translateY(30px)';
        el.style.opacity = '0';
        observer.observe(el);
    });

    // 2. Header Fixo
    const header = document.getElementById('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.style.padding = '0.8rem 0';
            header.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.3)';
        } else {
            header.style.padding = '1.2rem 0';
            header.style.boxShadow = 'none';
        }
    });
});
