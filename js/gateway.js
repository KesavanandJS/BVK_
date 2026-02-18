// Gateway Page Logic
document.addEventListener('DOMContentLoaded', () => {
    // Reuse animation logic if available, or init simple listener
    const observerOptions = { threshold: 0.1 };
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.founder-section .fade-in-up').forEach(el => observer.observe(el));

    // GSAP Loader Animation
    const loader = document.querySelector('.loader');
    if (loader) {
        const tl = gsap.timeline();
        tl.to('.loader-title', { opacity: 1, y: 0, duration: 1, ease: 'power3.out' })
            .to('.loader p', { opacity: 1, duration: 0.8, delay: -0.5 })
            .to('.loader', {
                opacity: 0, duration: 0.8, delay: 0.5, pointerEvents: 'none',
                onComplete: () => {
                    gsap.from('.left .split-content', { x: -50, opacity: 0, duration: 1, delay: 0.2 });
                    gsap.from('.right .split-content', { x: 50, opacity: 0, duration: 1, delay: 0.4 });
                    gsap.from('.or-badge', { scale: 0, opacity: 0, duration: 0.5, delay: 0.8 });
                }
            });
    }
});
