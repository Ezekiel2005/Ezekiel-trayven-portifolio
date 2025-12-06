// ===========================
// DARK MODE TOGGLE
// ===========================

const themeToggle = document.getElementById('themeToggle');
const htmlElement = document.documentElement;

// Load saved theme preference
const savedTheme = localStorage.getItem('theme') || 'light';
if (savedTheme === 'dark') {
    document.body.classList.add('dark-mode');
    updateThemeIcon();
}

themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    const isDarkMode = document.body.classList.contains('dark-mode');
    localStorage.setItem('theme', isDarkMode ? 'dark' : 'light');
    updateThemeIcon();
});

function updateThemeIcon() {
    const icon = themeToggle.querySelector('i');
    if (document.body.classList.contains('dark-mode')) {
        icon.classList.remove('fa-moon');
        icon.classList.add('fa-sun');
    } else {
        icon.classList.remove('fa-sun');
        icon.classList.add('fa-moon');
    }
}

// ===========================
// HAMBURGER MENU
// ===========================

const hamburger = document.getElementById('hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    hamburger.classList.toggle('active');
});

// Close menu when a link is clicked
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    });
});

// ===========================
// TYPING ANIMATION
// ===========================

const typingText = document.querySelector('.typing-text');
const fullText = "I am learning to build real websites and looking for opportunities to learn more programming languages like Python, JavaScript, and more.";
let charIndex = 0;

function typeText() {
    if (charIndex < fullText.length) {
        typingText.textContent += fullText.charAt(charIndex);
        charIndex++;
        setTimeout(typeText, 30);
    }
}

// Start typing animation when page loads
window.addEventListener('load', () => {
    typeText();
});

// ===========================
// BACK TO TOP BUTTON
// ===========================

const backToTopButton = document.getElementById('backToTop');

window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
        backToTopButton.classList.add('show');
    } else {
        backToTopButton.classList.remove('show');
    }
});

backToTopButton.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// ===========================
// SCROLL REVEAL ANIMATIONS
// ===========================

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.animation = 'fadeInUp 0.8s ease forwards';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe all skill cards and project cards
document.querySelectorAll('.skill-card, .project-card, .about-content').forEach(element => {
    element.style.opacity = '0';
    observer.observe(element);
});

// ===========================
// PROGRESS BAR ANIMATIONS
// ===========================

const skillSection = document.getElementById('skills');
let skillsAnimated = false;

const skillsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !skillsAnimated) {
            animateProgressBars();
            skillsAnimated = true;
        }
    });
}, { threshold: 0.5 });

skillsObserver.observe(skillSection);

function animateProgressBars() {
    const progressFills = document.querySelectorAll('.progress-fill');
    progressFills.forEach((fill, index) => {
        setTimeout(() => {
            fill.style.animation = 'progressAnimation 1.5s ease forwards';
        }, index * 100);
    });
}

// ===========================
// SMOOTH SCROLL ENHANCEMENT
// ===========================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#') {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        }
    });
});

// ===========================
// NAVBAR SHADOW ON SCROLL
// ===========================

const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    if (window.pageYOffset > 0) {
        navbar.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.15)';
    } else {
        navbar.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.1)';
    }
});

// ===========================
// ACTIVE NAV LINK INDICATOR
// ===========================

const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= sectionTop - sectionHeight / 3) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.style.color = 'var(--primary-color)';
            link.style.fontWeight = '700';
        } else {
            link.style.color = '';
            link.style.fontWeight = '500';
        }
    });
});

// ===========================
// PARALLAX EFFECT
// ===========================

const heroSection = document.querySelector('.hero');

window.addEventListener('scroll', () => {
    const scrollY = window.pageYOffset;
    if (heroSection) {
        heroSection.style.transform = `translateY(${scrollY * 0.5}px)`;
    }
});

// ===========================
// BLUR AND FADE ON SCROLL
// ===========================

const animatedBg = document.querySelector('.animated-bg');

window.addEventListener('scroll', () => {
    const scrollY = window.pageYOffset;
    const heroHeight = heroSection.clientHeight;
    const scrollPercent = Math.min(scrollY / heroHeight, 1);
    
    if (animatedBg) {
        animatedBg.style.opacity = Math.max(0.1 - scrollPercent * 0.1, 0);
    }
});

// ===========================
// PROJECT CARD HOVER EFFECTS
// ===========================

const projectCards = document.querySelectorAll('.project-card');

projectCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
        projectCards.forEach(c => {
            if (c !== this) {
                c.style.opacity = '0.7';
            }
        });
    });

    card.addEventListener('mouseleave', function() {
        projectCards.forEach(c => {
            c.style.opacity = '1';
        });
    });
});

// ===========================
// RESPONSIVE MENU TOGGLE
// ===========================

hamburger.addEventListener('click', function() {
    hamburger.style.transform = hamburger.classList.contains('active') 
        ? 'rotate(45deg)' 
        : 'rotate(0)';
});

// ===========================
// PAGE LOAD ANIMATIONS
// ===========================

window.addEventListener('load', () => {
    document.body.style.opacity = '1';
    
    // Fade in hero content
    const heroTitle = document.querySelector('.hero-title');
    const heroImage = document.querySelector('.hero-image');
    
    if (heroTitle) {
        heroTitle.style.animation = 'slideInLeft 0.8s ease forwards';
    }
    if (heroImage) {
        heroImage.style.animation = 'slideInRight 0.8s ease forwards';
    }
});

// ===========================
// MOBILE MENU CLOSE ON OUTSIDE CLICK
// ===========================

document.addEventListener('click', (e) => {
    if (!e.target.closest('.nav-menu') && 
        !e.target.closest('.hamburger') &&
        navMenu.classList.contains('active')) {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    }
});

// ===========================
// KEYBOARD NAVIGATION
// ===========================

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && navMenu.classList.contains('active')) {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    }
});

// ===========================
// LAZY LOAD OPTIMIZATION
// ===========================

if ('IntersectionObserver' in window) {
    const lazyImages = document.querySelectorAll('[data-src]');
    
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                observer.unobserve(img);
            }
        });
    });

    lazyImages.forEach(img => imageObserver.observe(img));
}

// ===========================
// ACCESSIBILITY IMPROVEMENTS
// ===========================

// Focus visible for keyboard navigation
document.addEventListener('keydown', (e) => {
    if (e.key === 'Tab') {
        document.body.classList.add('keyboard-nav');
    }
});

document.addEventListener('mousedown', () => {
    document.body.classList.remove('keyboard-nav');
});

// ===========================
// PERFORMANCE OPTIMIZATION
// ===========================

// Throttle scroll events
let lastScrollTime = 0;
const scrollThrottle = 100; // ms

window.addEventListener('scroll', () => {
    const now = Date.now();
    if (now - lastScrollTime > scrollThrottle) {
        // Perform scroll-related operations
        lastScrollTime = now;
    }
}, { passive: true });

// ===========================
// CONTACT FORM VALIDATION (OPTIONAL)
// ===========================

// Add smooth transitions to all elements with transitions
const elementsWithTransitions = document.querySelectorAll('[style*="transition"]');

elementsWithTransitions.forEach(element => {
    element.addEventListener('transitionend', () => {
        // Animation complete
    });
});

// ===========================
// PREFETCH RESOURCES
// ===========================

// Preload fonts and critical resources
if ('link' in document.createElement('link')) {
    const preloadLinks = document.querySelectorAll('link[rel="preload"]');
    // Browser handles preloading automatically
}

// ===========================
// SERVICE WORKER REGISTRATION (OPTIONAL)
// ===========================

if ('serviceWorker' in navigator) {
    // Uncomment to enable service worker
    // navigator.serviceWorker.register('sw.js').catch(err => console.log('SW registration failed'));
}

console.log('Portfolio loaded successfully!');
