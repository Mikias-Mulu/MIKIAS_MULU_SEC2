

// Theme functionality
function initializeTheme() {
    const themeToggle = document.getElementById('themeToggle');
    const navThemeToggle = document.getElementById('navThemeToggle');
    
    // Check for saved theme or prefer color scheme
    const savedTheme = localStorage.getItem('theme') || 
                      (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    
    // Set initial theme
    setTheme(savedTheme);
    
    // Theme toggle events
    if (themeToggle) {
        themeToggle.addEventListener('click', toggleTheme);
    }
    
    if (navThemeToggle) {
        navThemeToggle.addEventListener('click', toggleTheme);
    }
    
    // Listen for system theme changes
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    mediaQuery.addEventListener('change', (e) => {
        // Only auto-switch if user hasn't manually set a preference
        if (!localStorage.getItem('theme')) {
            setTheme(e.matches ? 'dark' : 'light');
        }
    });
}

// Toggle between light and dark themes
function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme') || 
                        (document.body.classList.contains('dark-theme') ? 'dark' : 'light');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    setTheme(newTheme);
    
    // Dispatch custom event for theme change
    const themeChangeEvent = new CustomEvent('themeChanged', { 
        detail: { theme: newTheme } 
    });
    document.dispatchEvent(themeChangeEvent);
}

// Set theme
function setTheme(theme) {
    // Set data attribute for CSS
    document.documentElement.setAttribute('data-theme', theme);
    
    // Set class for backward compatibility
    if (theme === 'dark') {
        document.body.classList.add('dark-theme');
    } else {
        document.body.classList.remove('dark-theme');
    }
    
    // Save to localStorage
    localStorage.setItem('theme', theme);
    
    // Update all theme toggle icons
    updateThemeIcons(theme);
    
    // Update meta theme color
    updateMetaThemeColor(theme);
}

// Update all theme toggle icons
function updateThemeIcons(theme) {
    const themeIcons = document.querySelectorAll('#themeToggle i, #navThemeToggle i');
    
    themeIcons.forEach(icon => {
        if (icon) {
            icon.className = theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
        }
    });
    
    // Update title attributes
    const themeToggles = document.querySelectorAll('#themeToggle, #navThemeToggle');
    themeToggles.forEach(toggle => {
        if (toggle) {
            toggle.setAttribute('title', theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode');
        }
    });
}

// Update meta theme color for mobile browsers
function updateMetaThemeColor(theme) {
    let metaThemeColor = document.querySelector('meta[name="theme-color"]');
    
    if (!metaThemeColor) {
        metaThemeColor = document.createElement('meta');
        metaThemeColor.name = 'theme-color';
        document.head.appendChild(metaThemeColor);
    }
    
    // Set theme color based on current theme
    if (theme === 'dark') {
        metaThemeColor.content = '#121212'; // Dark background color
    } else {
        metaThemeColor.content = '#6a11cb'; // Primary color for light theme
    }
}

// Get current theme
function getCurrentTheme() {
    return document.documentElement.getAttribute('data-theme') || 
           (document.body.classList.contains('dark-theme') ? 'dark' : 'light');
}

// Check if dark theme is active
function isDarkTheme() {
    return getCurrentTheme() === 'dark';
}

// Add theme change listener
function onThemeChange(callback) {
    document.addEventListener('themeChanged', (event) => {
        callback(event.detail.theme);
    });
}

// Initialize theme when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeTheme();
    
    // Add smooth transition for theme changes
    const style = document.createElement('style');
    style.textContent = `
        body {
            transition: background-color 0.3s ease, color 0.3s ease;
        }
        .navbar, .card, .skill-category, .project-card, .contact-card, .ongoing-card {
            transition: background-color 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease;
        }
    `;
    document.head.appendChild(style);
});

// Export functions for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        initializeTheme,
        toggleTheme,
        setTheme,
        getCurrentTheme,
        isDarkTheme,
        onThemeChange
    };
    // theme.js - Universal Theme Functionality
document.addEventListener('DOMContentLoaded', function() {
    initializeTheme();
});

function initializeTheme() {
    const themeToggle = document.getElementById('themeToggle');
    const savedTheme = localStorage.getItem('theme') || 'light';
    
    // Set initial theme immediately
    setTheme(savedTheme);
    
    // Theme toggle event
    if (themeToggle) {
        themeToggle.addEventListener('click', function() {
            const currentTheme = document.body.classList.contains('dark-theme') ? 'dark' : 'light';
            const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
            setTheme(newTheme);
        });
    }
}

function setTheme(theme) {
    if (theme === 'dark') {
        document.body.classList.add('dark-theme');
        document.documentElement.setAttribute('data-theme', 'dark');
        updateThemeIcon('dark');
    } else {
        document.body.classList.remove('dark-theme');
        document.documentElement.setAttribute('data-theme', 'light');
        updateThemeIcon('light');
    }
    localStorage.setItem('theme', theme);
}

function updateThemeIcon(theme) {
    const themeIcons = document.querySelectorAll('#themeToggle i, .theme-toggle i');
    themeIcons.forEach(icon => {
        icon.className = theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
    });
}
}
