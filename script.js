// 1. Fade in elements on scroll
const observerOptions = { 
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px' 
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.remove('opacity-0', 'translate-y-10');
            entry.target.classList.add('opacity-100', 'translate-y-0');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Initialize sections for animation
document.querySelectorAll('section').forEach((section, index) => {
    // Skip Hero (index 0) so the top of the page is immediately interactive
    if (index !== 0) {
        section.classList.add('opacity-0', 'translate-y-10', 'transition-all', 'duration-1000');
        observer.observe(section);
    } else {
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
        
        // Disable scroll when menu is active
        document.body.style.overflow = mobileMenu.classList.contains('translate-x-full') ? '' : 'hidden';
    });

    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.add('translate-x-full');
            document.body.style.overflow = '';
        });
    });

    // Close menu if clicking outside
    document.addEventListener('click', (e) => {
        if (!mobileMenu.contains(e.target) && !menuBtn.contains(e.target)) {
            mobileMenu.classList.add('translate-x-full');
            document.body.style.overflow = '';
        }
    });
}

// 3. Custom Glow Cursor Logic
const glow = document.getElementById('cursor-glow');

if (glow) {
    window.addEventListener('mousemove', (e) => {
        // Center the 32px (w-8/h-8) glow on the actual cursor point
        glow.style.transform = `translate(${e.clientX - 16}px, ${e.clientY - 16}px)`;
    });

    // Cursor interaction for links and buttons
    const interactiveElements = document.querySelectorAll('a, button, input, textarea, .group');
    interactiveElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            glow.classList.replace('opacity-40', 'opacity-80');
            glow.classList.add('scale-150');
        });
        el.addEventListener('mouseleave', () => {
            glow.classList.replace('opacity-80', 'opacity-40');
            glow.classList.remove('scale-150');
        });
    });
}