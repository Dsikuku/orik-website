// 1. Fade in elements on scroll
const observerOptions = { 
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px' // Triggers slightly before the element hits the view
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.remove('opacity-0', 'translate-y-10');
            entry.target.classList.add('opacity-100', 'translate-y-0');
            // Once it's faded in, we can stop observing it
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Select ONLY main sections, avoiding anything inside the <nav>
document.querySelectorAll('section').forEach((section, index) => {
    // skip index 0 (the Hero section) so the Nav is never hidden
    if (index !== 0) {
        section.classList.add('opacity-0', 'translate-y-10', 'transition-all', 'duration-1000');
        observer.observe(section);
    } else {
        // Ensure first section is always visible
        section.classList.add('opacity-100', 'translate-y-0');
    }
});

// 2. Mobile Menu Logic
const menuBtn = document.getElementById('menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
const mobileLinks = document.querySelectorAll('.mobile-link');

if (menuBtn && mobileMenu) {
    menuBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        mobileMenu.classList.toggle('translate-x-full');
        
        // Prevent body scroll when menu is open
        if (!mobileMenu.classList.contains('translate-x-full')) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
    });

    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.add('translate-x-full');
            document.body.style.overflow = '';
        });
    });

    document.addEventListener('click', (e) => {
        if (!mobileMenu.contains(e.target) && !menuBtn.contains(e.target)) {
            mobileMenu.classList.add('translate-x-full');
            document.body.style.overflow = '';
        }
    });
}

const glow = document.getElementById('cursor-glow');

window.addEventListener('mousemove', (e) => {
    // Uses requestAnimationFrame for better performance
    glow.style.transform = `translate(${e.clientX - 16}px, ${e.clientY - 16}px)`;
});

// Optional: Grow the glow when hovering over links
const interactiveElements = document.querySelectorAll('a, button, input, textarea');
interactiveElements.forEach(el => {
    el.addEventListener('mouseenter', () => glow.classList.replace('opacity-40', 'opacity-80'));
    el.addEventListener('mouseleave', () => glow.classList.replace('opacity-80', 'opacity-40'));
});