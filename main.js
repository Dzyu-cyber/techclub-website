// main.js

document.addEventListener('DOMContentLoaded', () => {
    // Ripple Effect
    const interactiveElements = document.querySelectorAll('.interactive-surface');
    
    interactiveElements.forEach(el => {
        // ensure element is positioned relative for the absolute ripple
        const style = window.getComputedStyle(el);
        if (style.position === 'static') {
            el.style.position = 'relative';
        }
        el.style.overflow = 'hidden';

        el.addEventListener('mousedown', function (e) {
            const rect = el.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const circle = document.createElement('span');
            circle.classList.add('ripple-element');
            circle.style.width = circle.style.height = `${Math.max(rect.width, rect.height)}px`;
            circle.style.left = `${x - Math.max(rect.width, rect.height) / 2}px`;
            circle.style.top = `${y - Math.max(rect.width, rect.height) / 2}px`;

            el.appendChild(circle);

            setTimeout(() => {
                circle.remove();
            }, 600);
        });
    });

    // Scroll Animations
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = 1;
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Apply animation starting styles and observe
    const animateElements = document.querySelectorAll('.glass-card, .project-card, .cta-box, .stat-card');
    animateElements.forEach(el => {
        el.style.opacity = 0;
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
        observer.observe(el);
    });
});
