// main.js - Complete Universal Functionality for All Pages

// ===== SETTINGS FUNCTIONALITY =====
function initializeSettings() {
    const settingsToggle = document.getElementById('settingsToggle');
    const closeSettings = document.getElementById('closeSettings');
    const settingsPanel = document.getElementById('settingsPanel');
    const animationToggle = document.getElementById('animationToggle');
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
            applyAnimationSettings(this.checked);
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

function loadSettings() {
    // Animations
    const animationsEnabled = localStorage.getItem('animationsEnabled') !== 'false';
    const animationToggle = document.getElementById('animationToggle');
    if (animationToggle) {
        animationToggle.checked = animationsEnabled;
    }
    applyAnimationSettings(animationsEnabled);
    
    
    
    // Font size
    const fontSize = localStorage.getItem('fontSize') || 'medium';
    const fontSizeSelect = document.getElementById('fontSize');
    if (fontSizeSelect) {
        fontSizeSelect.value = fontSize;
    }
    applyFontSize(fontSize);
}

function applyAnimationSettings(enabled) {
    if (!enabled) {
        document.body.classList.add('no-animations');
    } else {
        document.body.classList.remove('no-animations');
    }
}



function applyFontSize(size) {
    document.documentElement.setAttribute('data-font-size', size);
    document.documentElement.className = `font-${size}`;
}

// ===== MOBILE MENU FUNCTIONALITY =====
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
    }
}

// ===== SKILL BARS ANIMATION =====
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
        }, { threshold: 0.5 });
        
        skillBars.forEach(bar => observer.observe(bar));
    }
}

// ===== SCROLL ANIMATIONS =====
function initializeScrollAnimations() {
    const animatedElements = document.querySelectorAll('.fade-in, .slide-in-left, .slide-in-right, .scale-in');
    
    if (animatedElements.length > 0) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                }
            });
        }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
        
        animatedElements.forEach(el => observer.observe(el));
    }
}

// ===== NOTIFICATION SYSTEM =====
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <span>${message}</span>
        <button class="notification-close">&times;</button>
    `;
    
    document.body.appendChild(notification);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            notification.remove();
        }
    }, 5000);
    
    // Close button
    notification.querySelector('.notification-close').addEventListener('click', () => {
        notification.remove();
    });
}

// ===== INITIALIZE EVERYTHING =====
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all functionality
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
    
    console.log('All functionality initialized successfully!');
});

// ===== CSS STYLES =====
function injectStyles() {
    const styles = `
        /* Notification Styles */
        .notification {
            position: fixed;
            top: 20px;
            right: 20px;
            padding: 1rem 1.5rem;
            border-radius: 8px;
            color: white;
            z-index: 10000;
            animation: slideInRight 0.3s ease;
            max-width: 300px;
            box-shadow: 0 10px 20px rgba(0, 0, 0, 0.15);
        }
        .notification-success { background: #2ecc71; }
        .notification-info { background: #3498db; }
        .notification-close {
            background: none;
            border: none;
            color: white;
            font-size: 1.2rem;
            cursor: pointer;
            margin-left: 1rem;
        }
        
        /* Font Size Styles */
        .font-small { font-size: 0.9em; }
        .font-medium { font-size: 1em; }
        .font-large { font-size: 1.1em; }
        
        /* No Animations */
        .no-animations * {
            animation: none !important;
            transition: none !important;
        }
        
        @keyframes slideInRight {
            from { transform: translateX(100%); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
        }
    `;
    
    const styleSheet = document.createElement('style');
    styleSheet.textContent = styles;
    document.head.appendChild(styleSheet);
}

// Inject styles when script loads
injectStyles();