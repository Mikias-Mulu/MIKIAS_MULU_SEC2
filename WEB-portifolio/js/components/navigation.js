// Navigation functionality
function initializeNavigation() {
    const mobileToggle = document.getElementById('mobileToggle');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    const downloadCvButtons = document.querySelectorAll('.download-cv');
    
    // Mobile menu toggle
    if (mobileToggle) {
        mobileToggle.addEventListener('click', function() {
            this.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
    }
    
    // Close mobile menu when clicking on a link
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            mobileToggle.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
    
    // Download CV functionality
    downloadCvButtons.forEach(button => {
        button.addEventListener('click', downloadCV);
    });
    
    // Close mobile menu when clicking outside
    document.addEventListener('click', function(event) {
        if (!event.target.closest('.nav-container') && navMenu.classList.contains('active')) {
            mobileToggle.classList.remove('active');
            navMenu.classList.remove('active');
        }
    });
    
    // Handle scroll to update active navigation
    window.addEventListener('scroll', debounce(function() {
        updateActiveNavOnScroll();
    }, 100));
}

// Update active navigation based on scroll position
function updateActiveNavOnScroll() {
    // This would be more complex in a real implementation
    // For now, we'll just highlight the current page based on URL
    setActivePage();
}