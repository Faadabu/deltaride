document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});


function updateParallax() {
    const parallaxSections = document.querySelectorAll('.parallax-section');
    const windowHeight = window.innerHeight;
    const windowWidth = window.innerWidth;
    
    const baseStartWidth = Math.min(windowWidth * 0.9, 1200);

    parallaxSections.forEach((section) => {
        const container = section.querySelector('.parallax-container');
        const image = section.querySelector('.parallax-image');
        const rect = section.getBoundingClientRect();
        
        if (rect.top < windowHeight && rect.bottom > 0) {
            let progress = (windowHeight - rect.top) / windowHeight;
            progress = Math.max(0, Math.min(1, progress * 1.2)); 

            const currentWidth = baseStartWidth + (windowWidth - baseStartWidth) * progress;
            container.style.maxWidth = 'none';
            container.style.width = `${currentWidth}px`;
            
            const borderRadius = 40 - (40 * progress);
            container.style.borderRadius = `${borderRadius}px`;
            
            const scale = 1.2 - (0.2 * progress);
            image.style.transform = `scale(${scale})`;
        }
    });
}

window.addEventListener('scroll', () => window.requestAnimationFrame(updateParallax));
window.addEventListener('resize', updateParallax);
updateParallax();


function scrollServices(direction) {
    const grid = document.getElementById('servicesGrid');
    const scrollAmount = 350;
    if (direction === 'left') {
        grid.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
    } else {
        grid.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
}