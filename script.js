// ===========================
// NAVIGATION FUNCTIONALITY
// ===========================

const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');
const navbar = document.getElementById('navbar');

// Toggle mobile menu
navToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    navToggle.classList.toggle('active');
    document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
});

// Close mobile menu when clicking on a link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        navToggle.classList.remove('active');
        document.body.style.overflow = '';
    });
});

// Close mobile menu when clicking outside
document.addEventListener('click', (e) => {
    if (!navMenu.contains(e.target) && !navToggle.contains(e.target)) {
        navMenu.classList.remove('active');
        navToggle.classList.remove('active');
        document.body.style.overflow = '';
    }
});

// Navbar scroll effect
let lastScroll = 0;
window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
    
    lastScroll = currentScroll;
});

// ===========================
// SMOOTH SCROLLING
// ===========================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        
        if (target) {
            const offsetTop = target.offsetTop - 80; // Account for fixed navbar
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// ===========================
// INTERSECTION OBSERVER FOR ANIMATIONS
// ===========================

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// Observe menu cards
document.querySelectorAll('.menu-card').forEach((card, index) => {
    card.classList.add('fade-in');
    card.style.transitionDelay = `${index * 0.1}s`;
    observer.observe(card);
});

// Observe quality cards
document.querySelectorAll('.quality-card').forEach((card, index) => {
    card.classList.add('fade-in');
    card.style.transitionDelay = `${index * 0.15}s`;
    observer.observe(card);
});

// ===========================
// DELIVERY ZONE CHECKER
// ===========================

const deliveryForm = document.getElementById('deliveryForm');
const postalCodeInput = document.getElementById('postalCode');
const deliveryResult = document.getElementById('deliveryResult');

// Simulated delivery zones (you can replace with real API)
const deliveryZones = [
    '75001', '75002', '75003', '75004', '75005', '75006', '75007', '75008', '75009', '75010',
    '75011', '75012', '75013', '75014', '75015', '75016', '75017', '75018', '75019', '75020'
];

deliveryForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const postalCode = postalCodeInput.value.trim();
    
    if (!postalCode) {
        showDeliveryResult('Veuillez entrer un code postal', 'error');
        return;
    }
    
    // Simulate API call with timeout
    deliveryResult.textContent = 'Vérification en cours...';
    deliveryResult.className = 'delivery-result';
    deliveryResult.style.display = 'block';
    
    setTimeout(() => {
        if (deliveryZones.includes(postalCode)) {
            showDeliveryResult('✓ Parfait ! Nous livrons dans votre zone', 'success');
        } else {
            showDeliveryResult('✗ Désolé, nous ne livrons pas encore dans cette zone', 'error');
        }
    }, 800);
});

function showDeliveryResult(message, type) {
    deliveryResult.textContent = message;
    deliveryResult.className = `delivery-result ${type}`;
    deliveryResult.style.display = 'block';
    
    // Add animation
    deliveryResult.style.animation = 'fadeInUp 0.5s ease-out';
}

// ===========================
// MENU CARD INTERACTIONS
// ===========================

const menuCards = document.querySelectorAll('.menu-card');

menuCards.forEach(card => {
    const addButton = card.querySelector('.menu-card-btn');
    
    addButton.addEventListener('click', (e) => {
        e.stopPropagation();
        
        // Add visual feedback
        addButton.textContent = 'Ajouté ✓';
        addButton.style.backgroundColor = '#5a6b00';
        addButton.style.color = 'white';
        
        // Create floating animation
        const rect = addButton.getBoundingClientRect();
        const floatingIcon = document.createElement('div');
        floatingIcon.textContent = '🍕';
        floatingIcon.style.position = 'fixed';
        floatingIcon.style.left = rect.left + 'px';
        floatingIcon.style.top = rect.top + 'px';
        floatingIcon.style.fontSize = '24px';
        floatingIcon.style.zIndex = '9999';
        floatingIcon.style.pointerEvents = 'none';
        floatingIcon.style.transition = 'all 1s ease-out';
        document.body.appendChild(floatingIcon);
        
        setTimeout(() => {
            floatingIcon.style.transform = 'translateY(-100px)';
            floatingIcon.style.opacity = '0';
        }, 10);
        
        setTimeout(() => {
            floatingIcon.remove();
        }, 1000);
        
        // Reset button after delay
        setTimeout(() => {
            addButton.textContent = 'Ajouter';
            addButton.style.backgroundColor = '';
            addButton.style.color = '';
        }, 2000);
    });
});

// ===========================
// PARALLAX EFFECT ON HERO
// ===========================

window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    
    if (hero && scrolled < window.innerHeight) {
        hero.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
});

// ===========================
// PERFORMANCE OPTIMIZATIONS
// ===========================

// Debounce function for scroll events
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Lazy load images
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                }
                observer.unobserve(img);
            }
        });
    });
    
    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// ===========================
// ACTIVE NAV LINK HIGHLIGHT
// ===========================

const sections = document.querySelectorAll('section[id]');

function highlightNavLink() {
    const scrollY = window.pageYOffset;
    
    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 100;
        const sectionId = section.getAttribute('id');
        
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            document.querySelectorAll('.nav-link').forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
}

window.addEventListener('scroll', debounce(highlightNavLink, 50));

// ===========================
// INITIALIZE ON PAGE LOAD
// ===========================

document.addEventListener('DOMContentLoaded', () => {
    // Add loaded class to body for CSS animations
    document.body.classList.add('loaded');
    
    // Trigger initial animations
    setTimeout(() => {
        document.querySelectorAll('.fade-in').forEach(el => {
            if (el.getBoundingClientRect().top < window.innerHeight) {
                el.classList.add('visible');
            }
        });
    }, 100);
    
    console.log('🍕 Pizza Chic Pizza Choc - Website loaded successfully!');
});

// ===========================
// ACCESSIBILITY ENHANCEMENTS
// ===========================

// Keyboard navigation for menu cards
menuCards.forEach(card => {
    card.setAttribute('tabindex', '0');
    
    card.addEventListener('keypress', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            card.querySelector('.menu-card-btn').click();
        }
    });
});

// Focus trap for mobile menu
function trapFocus(element) {
    const focusableElements = element.querySelectorAll(
        'a[href], button:not([disabled]), input:not([disabled])'
    );
    const firstFocusable = focusableElements[0];
    const lastFocusable = focusableElements[focusableElements.length - 1];
    
    element.addEventListener('keydown', (e) => {
        if (e.key !== 'Tab') return;
        
        if (e.shiftKey) {
            if (document.activeElement === firstFocusable) {
                lastFocusable.focus();
                e.preventDefault();
            }
        } else {
            if (document.activeElement === lastFocusable) {
                firstFocusable.focus();
                e.preventDefault();
            }
        }
    });
}

// Apply focus trap when mobile menu is open
navToggle.addEventListener('click', () => {
    if (navMenu.classList.contains('active')) {
        trapFocus(navMenu);
    }
});

// ===========================
// PRELOAD CRITICAL RESOURCES
// ===========================

// Preload hero background
const heroImage = new Image();
heroImage.src = 'assets/hero-bg.jpg';

// ===========================
// ERROR HANDLING
// ===========================

window.addEventListener('error', (e) => {
    console.error('An error occurred:', e.error);
});

// ===========================
// ANALYTICS TRACKING (Optional)
// ===========================

function trackEvent(category, action, label) {
    // Placeholder for analytics tracking
    console.log(`Event tracked: ${category} - ${action} - ${label}`);
    
    // Example: Google Analytics
    // if (typeof gtag !== 'undefined') {
    //     gtag('event', action, {
    //         'event_category': category,
    //         'event_label': label
    //     });
    // }
}

// Track menu item clicks
menuCards.forEach((card, index) => {
    card.addEventListener('click', () => {
        const pizzaName = card.querySelector('.menu-card-title').textContent;
        trackEvent('Menu', 'Pizza Click', pizzaName);
    });
});

// Track CTA clicks
document.querySelectorAll('.btn-primary').forEach(btn => {
    btn.addEventListener('click', () => {
        trackEvent('CTA', 'Click', btn.textContent);
    });
});
