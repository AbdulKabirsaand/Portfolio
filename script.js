// Intersection Observer for Fade-in Animations
const observerOptions = {
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// Target all sections and cards for animation
document.querySelectorAll('section, .service-card, .project-card').forEach(el => {
    el.classList.add('fade-in');
    observer.observe(el);
});
