// Page loader functionality
function initializePageLoader() {
    const loadingScreen = document.getElementById('loadingScreen');
    
    // Hide loading screen when page is fully loaded
    window.addEventListener('load', function() {
        setTimeout(() => {
            if (loadingScreen) {
                loadingScreen.classList.add('hidden');
                
                // Remove from DOM after animation
                setTimeout(() => {
                    if (loadingScreen.parentNode) {
                        loadingScreen.parentNode.removeChild(loadingScreen);
                    }
                }, 500);
            }
        }, 1000); // Minimum loading time for better UX
    });
    
    // Show loading screen when navigating between pages
    const links = document.querySelectorAll('a:not([target="_blank"])');
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            // Only handle internal navigation
            if (this.href && this.href.startsWith(window.location.origin)) {
                e.preventDefault();
                
                // Show loading screen
                if (loadingScreen) {
                    loadingScreen.classList.remove('hidden');
                }
                
                // Navigate after a brief delay to show loading animation
                setTimeout(() => {
                    window.location.href = this.href;
                }, 300);
            }
        });
    });
}