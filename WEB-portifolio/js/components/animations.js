// Animation functionality
function initializeAnimations() {
    // Check if animations are enabled
    const animationsEnabled = localStorage.getItem('animationsEnabled') !== 'false';
    
    if (animationsEnabled) {
        // Initialize scroll animations
        initScrollAnimations();
        
        // Add animation classes to elements
        addAnimationClasses();
    }
}

// Initialize scroll animations
function initScrollAnimations() {
    // Observe elements for scroll animations
    const animatedElements = document.querySelectorAll('.fade-in, .slide-in-left, .slide-in-right, .scale-in, .stagger-item');
    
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
    
    animatedElements.forEach(element => {
        observer.observe(element);
    });
}

// Add animation classes to elements
function addAnimationClasses() {
    // This would be called on page load to add animation classes to specific elements
    // For now, we'll rely on the HTML having the correct classes
}