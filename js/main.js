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

function toggleAccordion(formId) {
    const content = document.getElementById(formId + '-form');
    const header = content.previousElementSibling;
    const allContents = document.querySelectorAll('.accordion-content');
    const allHeaders = document.querySelectorAll('.accordion-header');
    
    allContents.forEach(item => {
        if (item !== content) {
            item.classList.remove('active');
        }
    });
    
    allHeaders.forEach(item => {
        if (item !== header) {
            item.classList.remove('active');
        }
    });
    
    content.classList.toggle('active');
    header.classList.toggle('active');
}

function showForm(formType) {
    document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
    
    setTimeout(() => {
        const content = document.getElementById(formType + '-form');
        const header = content.previousElementSibling;
        const allContents = document.querySelectorAll('.accordion-content');
        const allHeaders = document.querySelectorAll('.accordion-header');
        
        allContents.forEach(item => item.classList.remove('active'));
        allHeaders.forEach(item => item.classList.remove('active'));
        
        content.classList.add('active');
        header.classList.add('active');
    }, 800);
}