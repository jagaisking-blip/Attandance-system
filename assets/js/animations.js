// Animation utilities for Attendance System

// Animation configuration
const ANIMATION_CONFIG = {
    duration: {
        fast: 200,
        normal: 300,
        slow: 600
    },
    easing: 'cubic-bezier(0.4, 0, 0.2, 1)'
};

// Intersection Observer for scroll animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

let animationObserver;

// Initialize animations when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeAnimations();
    initializeScrollAnimations();
    initializeCounterAnimations();
});

// Initialize all animations
function initializeAnimations() {
    // Add fade-in to all cards
    const cards = document.querySelectorAll('.card');
    cards.forEach((card, index) => {
        card.style.animationDelay = `${index * 0.1}s`;
        card.classList.add('fade-in');
    });
    
    // Add slide animations to sidebar items
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach((item, index) => {
        item.style.animationDelay = `${index * 0.05}s`;
        item.classList.add('slide-in-left');
    });
    
    // Add hover effects to interactive elements
    addHoverEffects();
    
    // Initialize page transitions
    initializePageTransitions();
}

// Scroll-triggered animations
function initializeScrollAnimations() {
    if ('IntersectionObserver' in window) {
        animationObserver = new IntersectionObserver(handleIntersection, observerOptions);
        
        // Observe elements with animation classes
        const animatedElements = document.querySelectorAll('[class*="animate-on-scroll"]');
        animatedElements.forEach(el => animationObserver.observe(el));
    }
}

function handleIntersection(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const element = entry.target;
            element.classList.add('animate-in');
            animationObserver.unobserve(element);
        }
    });
}

// Counter animations
function initializeCounterAnimations() {
    const counters = document.querySelectorAll('.counter');
    
    if ('IntersectionObserver' in window) {
        const counterObserver = new IntersectionObserver(animateCounters, {
            threshold: 0.5
        });
        
        counters.forEach(counter => counterObserver.observe(counter));
    } else {
        // Fallback for older browsers
        animateCounters(counters.map(counter => ({ target: counter, isIntersecting: true })));
    }
}

function animateCounters(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const counter = entry.target;
            animateCounter(counter);
        }
    });
}

function animateCounter(element) {
    const target = parseInt(element.getAttribute('data-target') || element.textContent);
    const duration = parseInt(element.getAttribute('data-duration')) || 2000;
    const startTime = performance.now();
    const startValue = 0;
    
    function updateCounter(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        
        // Easing function for smooth animation
        const easedProgress = easeOutExpo(progress);
        const currentValue = Math.round(startValue + (target - startValue) * easedProgress);
        
        element.textContent = currentValue;
        
        if (progress < 1) {
            requestAnimationFrame(updateCounter);
        } else {
            element.textContent = target;
        }
    }
    
    requestAnimationFrame(updateCounter);
}

// Easing functions
function easeOutExpo(t) {
    return t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
}

function easeInOutCubic(t) {
    return t < 0.5 ? 4 * t * t * t : (t - 1) * (2 * t - 2) * (2 * t - 2) + 1;
}

function easeOutBack(t) {
    const c1 = 1.70158;
    const c3 = c1 + 1;
    return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
}

// Add hover effects
function addHoverEffects() {
    // Stats cards hover effect
    const statsCards = document.querySelectorAll('.stats-card');
    statsCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px)';
            this.style.transition = 'all 0.3s ease';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
    
    // Button hover effects
    const buttons = document.querySelectorAll('.btn');
    buttons.forEach(btn => {
        btn.addEventListener('mouseenter', function() {
            if (!this.disabled) {
                this.style.transform = 'translateY(-2px)';
                this.style.transition = 'all 0.2s ease';
            }
        });
        
        btn.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
    
    // Navigation items hover
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('mouseenter', function() {
            if (!this.classList.contains('active')) {
                this.style.paddingLeft = '2rem';
                this.style.transition = 'padding-left 0.3s ease';
            }
        });
        
        link.addEventListener('mouseleave', function() {
            if (!this.classList.contains('active')) {
                this.style.paddingLeft = '1.5rem';
            }
        });
    });
}

// Page transitions
function initializePageTransitions() {
    // Add fade-in to main content
    const mainContent = document.querySelector('.main-content');
    if (mainContent) {
        mainContent.classList.add('fade-in');
    }
    
    // Smooth page transitions for navigation
    const navLinks = document.querySelectorAll('.nav-link[href]');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            if (this.getAttribute('href') && !this.getAttribute('href').startsWith('#')) {
                e.preventDefault();
                transitionToPage(this.getAttribute('href'));
            }
        });
    });
}

function transitionToPage(url) {
    const mainContent = document.querySelector('.main-content');
    
    if (mainContent) {
        mainContent.style.opacity = '0';
        mainContent.style.transform = 'translateX(20px)';
        mainContent.style.transition = 'all 0.3s ease';
        
        setTimeout(() => {
            window.location.href = url;
        }, 300);
    } else {
        window.location.href = url;
    }
}

// Animate element into view
function animateIn(element, animation = 'fadeIn', delay = 0) {
    return new Promise(resolve => {
        setTimeout(() => {
            element.classList.add(animation);
            
            // Listen for animation end
            const handleAnimationEnd = () => {
                element.removeEventListener('animationend', handleAnimationEnd);
                resolve();
            };
            
            element.addEventListener('animationend', handleAnimationEnd);
        }, delay);
    });
}

// Animate element out of view
function animateOut(element, animation = 'fadeOut') {
    return new Promise(resolve => {
        element.classList.add(animation);
        
        const handleAnimationEnd = () => {
            element.removeEventListener('animationend', handleAnimationEnd);
            element.style.display = 'none';
            resolve();
        };
        
        element.addEventListener('animationend', handleAnimationEnd);
    });
}

// Stagger animations for multiple elements
function staggerAnimation(elements, animation = 'fadeIn', delay = 100) {
    elements.forEach((element, index) => {
        setTimeout(() => {
            animateIn(element, animation);
        }, index * delay);
    });
}

// Progress bar animation
function animateProgress(progressBar, targetValue, duration = 1000) {
    const startValue = 0;
    const startTime = performance.now();
    
    function updateProgress(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        
        const easedProgress = easeOutExpo(progress);
        const currentValue = startValue + (targetValue - startValue) * easedProgress;
        
        progressBar.style.width = currentValue + '%';
        progressBar.setAttribute('aria-valuenow', Math.round(currentValue));
        
        if (progress < 1) {
            requestAnimationFrame(updateProgress);
        }
    }
    
    requestAnimationFrame(updateProgress);
}

// Modal animations
function animateModal(modal, show = true) {
    if (show) {
        modal.style.display = 'block';
        modal.classList.add('fade-in');
        
        const modalDialog = modal.querySelector('.modal-dialog');
        if (modalDialog) {
            modalDialog.classList.add('zoom-in');
        }
    } else {
        modal.classList.add('fade-out');
        
        setTimeout(() => {
            modal.style.display = 'none';
            modal.classList.remove('fade-out', 'fade-in');
            
            const modalDialog = modal.querySelector('.modal-dialog');
            if (modalDialog) {
                modalDialog.classList.remove('zoom-in');
            }
        }, 300);
    }
}

// Loading animations
function createLoadingDots(container) {
    const loadingDiv = document.createElement('div');
    loadingDiv.className = 'loading-dots';
    loadingDiv.innerHTML = `
        <span>.</span>
        <span>.</span>
        <span>.</span>
    `;
    
    container.appendChild(loadingDiv);
    return loadingDiv;
}

function createSpinner(container, size = 'medium') {
    const spinnerDiv = document.createElement('div');
    spinnerDiv.className = `spinner-border text-primary spinner-${size}`;
    spinnerDiv.setAttribute('role', 'status');
    spinnerDiv.innerHTML = '<span class="visually-hidden">Loading...</span>';
    
    container.appendChild(spinnerDiv);
    return spinnerDiv;
}

// Typewriter effect
function typeWriter(element, text, speed = 50) {
    element.textContent = '';
    let i = 0;
    
    function type() {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

// Shake animation for form validation errors
function shakeElement(element) {
    element.classList.add('shake');
    
    setTimeout(() => {
        element.classList.remove('shake');
    }, 820);
}

// Pulse animation for notifications
function pulseElement(element, duration = 1000) {
    element.classList.add('pulse');
    
    setTimeout(() => {
        element.classList.remove('pulse');
    }, duration);
}

// Bounce animation for success states
function bounceElement(element) {
    element.classList.add('bounce');
    
    setTimeout(() => {
        element.classList.remove('bounce');
    }, 1000);
}

// Morphing loader
function createMorphLoader(container) {
    const loader = document.createElement('div');
    loader.className = 'morph-loader';
    loader.innerHTML = `
        <div class="morph-dot"></div>
        <div class="morph-dot"></div>
        <div class="morph-dot"></div>
    `;
    
    container.appendChild(loader);
    return loader;
}

// Floating elements animation
function floatElement(element, intensity = 10, speed = 3000) {
    let direction = 1;
    
    function animate() {
        element.style.transform = `translateY(${direction * intensity}px)`;
        direction *= -1;
        
        setTimeout(animate, speed);
    }
    
    element.style.transition = `transform ${speed}ms ease-in-out`;
    animate();
}

// Particle effect
function createParticleEffect(container, particleCount = 20) {
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.cssText = `
            position: absolute;
            width: 4px;
            height: 4px;
            background: #4f46e5;
            border-radius: 50%;
            pointer-events: none;
            animation: particleFloat ${2 + Math.random() * 3}s ease-in-out infinite;
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            animation-delay: ${Math.random() * 2}s;
        `;
        
        container.appendChild(particle);
    }
}

// Export animation utilities
window.AnimationUtils = {
    animateIn,
    animateOut,
    staggerAnimation,
    animateProgress,
    animateCounter,
    animateModal,
    typeWriter,
    shakeElement,
    pulseElement,
    bounceElement,
    floatElement,
    createLoadingDots,
    createSpinner,
    createMorphLoader,
    createParticleEffect
};

// Make commonly used functions globally available
window.animateCounters = () => {
    const counters = document.querySelectorAll('.counter');
    counters.forEach(counter => animateCounter(counter));
};