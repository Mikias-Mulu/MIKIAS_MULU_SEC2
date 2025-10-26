// settings.js - Universal Settings Functionality for All Pages

// Settings functionality
function initializeSettings() {
    const settingsToggle = document.getElementById('settingsToggle');
    const closeSettings = document.getElementById('closeSettings');
    const settingsPanel = document.getElementById('settingsPanel');
    const animationToggle = document.getElementById('animationToggle');
    const particlesToggle = document.getElementById('particlesToggle');
    const fontSizeSelect = document.getElementById('fontSize');
    
    // Open/close settings panel
    if (settingsToggle && settingsPanel) {
        settingsToggle.addEventListener('click', function() {
            settingsPanel.classList.add('active');
        });
    }
    
    if (closeSettings && settingsPanel) {
        closeSettings.addEventListener('click', function() {
            settingsPanel.classList.remove('active');
        });
    }
    
    // Load saved settings
    loadSettings();
    
    // Animation toggle
    if (animationToggle) {
        animationToggle.addEventListener('change', function() {
            localStorage.setItem('animationsEnabled', this.checked);
            if (!this.checked) {
                // Disable animations
                document.body.classList.add('no-animations');
            } else {
                // Enable animations
                document.body.classList.remove('no-animations');
                initializeAnimations();
            }
        });
    }
    
    
    // Font size change
    if (fontSizeSelect) {
        fontSizeSelect.addEventListener('change', function() {
            const size = this.value;
            localStorage.setItem('fontSize', size);
            applyFontSize(size);
        });
    }
    
    // Close settings when clicking outside
    document.addEventListener('click', function(event) {
        if (settingsPanel && settingsPanel.classList.contains('active') && 
            !event.target.closest('.settings-panel') && 
            !event.target.closest('.settings-toggle')) {
            settingsPanel.classList.remove('active');
        }
    });
}

// Load saved settings
function loadSettings() {
    // Animations
    const animationsEnabled = localStorage.getItem('animationsEnabled') !== 'false';
    const animationToggle = document.getElementById('animationToggle');
    if (animationToggle) {
        animationToggle.checked = animationsEnabled;
    }
    if (!animationsEnabled) {
        document.body.classList.add('no-animations');
    }
    

    // Font size
    const fontSize = localStorage.getItem('fontSize') || 'medium';
    const fontSizeSelect = document.getElementById('fontSize');
    if (fontSizeSelect) {
        fontSizeSelect.value = fontSize;
    }
    applyFontSize(fontSize);
}

// Apply font size to document
function applyFontSize(size) {
    document.documentElement.setAttribute('data-font-size', size);
    
    // Remove existing font classes
    document.documentElement.classList.remove('font-small', 'font-medium', 'font-large');
    
    // Add new font class
    document.documentElement.classList.add(`font-${size}`);
}

// Mobile Menu Toggle
function initializeMobileMenu() {
    const mobileToggle = document.getElementById('mobileToggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (mobileToggle && navMenu) {
        mobileToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            mobileToggle.classList.toggle('active');
        });
        
        // Close mobile menu when clicking on a link
        const navLinks = navMenu.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                mobileToggle.classList.remove('active');
            });
        });
        
        // Close mobile menu when clicking outside
        document.addEventListener('click', (event) => {
            if (!event.target.closest('.navbar') && navMenu.classList.contains('active')) {
                navMenu.classList.remove('active');
                mobileToggle.classList.remove('active');
            }
        });
    }
}

// Skill Bars Animation
function initializeSkillBars() {
    const skillBars = document.querySelectorAll('.skill-progress');
    
    if (skillBars.length > 0) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const skillBar = entry.target;
                    const level = skillBar.getAttribute('data-level');
                    skillBar.style.width = level + '%';
                    observer.unobserve(skillBar);
                }
            });
        }, {
            threshold: 0.5
        });
        
        skillBars.forEach(bar => {
            observer.observe(bar);
        });
    }
}

// Scroll Animations
function initializeScrollAnimations() {
    const animatedElements = document.querySelectorAll('.fade-in, .slide-in-left, .slide-in-right, .scale-in');
    
    if (animatedElements.length > 0) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });
        
        animatedElements.forEach(el => {
            observer.observe(el);
        });
    }
}
    
    
    // Close button
    notification.querySelector('.notification-close').addEventListener('click', () => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    });
}

// Font Size CSS
function initializeFontSizeCSS() {
    if (!document.querySelector('#font-size-styles')) {
        const styles = document.createElement('style');
        styles.id = 'font-size-styles';
        styles.textContent = `
            .font-small {
                --font-scale: 0.9;
            }
            .font-medium {
                --font-scale: 1;
            }
            .font-large {
                --font-scale: 1.1;
            }
            body {
                font-size: calc(1rem * var(--font-scale, 1));
            }
            h1 { font-size: calc(2.5rem * var(--font-scale, 1)); }
            h2 { font-size: calc(2rem * var(--font-scale, 1)); }
            h3 { font-size: calc(1.5rem * var(--font-scale, 1)); }
            .section-title { font-size: calc(2.5rem * var(--font-scale, 1)); }
        `;
        document.head.appendChild(styles);
    }
}

// No Animations CSS
function initializeNoAnimationsCSS() {
    if (!document.querySelector('#no-animations-styles')) {
        const styles = document.createElement('style');
        styles.id = 'no-animations-styles';
        styles.textContent = `
            .no-animations * {
                animation: none !important;
                transition: none !important;
            }
        `;
        document.head.appendChild(styles);
    }
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeFontSizeCSS();
    initializeNoAnimationsCSS();
    initializeSettings();
    initializeMobileMenu();
    initializeSkillBars();
    initializeScrollAnimations();

    
    // Add delay classes for staggered animations
    const delayElements = document.querySelectorAll('.delay-1, .delay-2, .delay-3');
    delayElements.forEach(el => {
        const delay = el.classList.contains('delay-1') ? 0.1 : 
                     el.classList.contains('delay-2') ? 0.2 : 0.3;
        el.style.transitionDelay = `${delay}s`;
    });
});

// Export functions for use in other modules (if needed)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        initializeSettings,
        initializeMobileMenu,
        initializeSkillBars,
        showNotification
    };
}