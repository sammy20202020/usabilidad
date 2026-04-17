// ===================================
// LABSYSTEM - MAIN NAVIGATION MODULE
// ===================================

// Global state
let currentPage = 'dashboard';
let navigationHistory = [];

// DOM Elements
const navLinks = document.querySelectorAll('nav a');
const mobileNavButtons = document.querySelectorAll('.mobile-nav button');

// Initialize navigation system
document.addEventListener('DOMContentLoaded', function() {
    // Set current page based on URL
    setCurrentPage();
    
    // Setup navigation
    setupNavigation();
    
    // Setup mobile navigation
    setupMobileNavigation();
    
    // Add page transitions
    addPageTransitions();
    
    // Setup interactive elements
    setupInteractiveElements();
});

// Set current page based on URL
function setCurrentPage() {
    const path = window.location.pathname;
    
    if (path.includes('dashboard.html')) {
        currentPage = 'dashboard';
    } else if (path.includes('laboratories.html')) {
        currentPage = 'laboratories';
    } else if (path.includes('lab-details.html')) {
        currentPage = 'lab-details';
    } else if (path.includes('booking-form.html')) {
        currentPage = 'booking-form';
    } else if (path.includes('my-bookings.html')) {
        currentPage = 'my-bookings';
    } else if (path.includes('equipment.html')) {
        currentPage = 'equipment';
    } else if (path.includes('equipment-request.html')) {
        currentPage = 'equipment-request';
    } else if (path.includes('resources.html')) {
        currentPage = 'resources';
    } else if (path.includes('inventory.html')) {
        currentPage = 'inventory';
    }
    
    updateActiveNavigation();
}

// Setup navigation
function setupNavigation() {
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // Only handle internal navigation
            if (href && !href.startsWith('http') && !href.startsWith('#')) {
                e.preventDefault();
                
                // Add to history
                navigationHistory.push(currentPage);
                
                // Navigate with transition
                navigateToPage(href);
            }
        });
    });
}

// Setup mobile navigation
function setupMobileNavigation() {
    mobileNavButtons.forEach(button => {
        button.addEventListener('click', function() {
            const text = this.textContent.toLowerCase();
            
            switch(text) {
                case 'dash':
                    navigateToPage('dashboard.html');
                    break;
                case 'labs':
                    navigateToPage('laboratories.html');
                    break;
                case 'book':
                    navigateToPage('my-bookings.html');
                    break;
                case 'profile':
                    showNotification('Perfil en desarrollo', 'info');
                    break;
            }
        });
    });
}

// Navigate to page with transition
function navigateToPage(page) {
    // Add fade out effect
    document.body.classList.add('fade-out');
    
    setTimeout(() => {
        window.location.href = page;
    }, 300);
}

// Update active navigation state
function updateActiveNavigation() {
    // Update desktop navigation
    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        link.classList.remove('nav-active');
        
        if (href && href.includes(currentPage + '.html')) {
            link.classList.add('nav-active');
        }
    });
    
    // Update mobile navigation
    mobileNavButtons.forEach(button => {
        button.classList.remove('text-emerald-400');
        button.classList.add('text-neutral-500');
        
        const text = button.textContent.toLowerCase();
        if ((text.includes('dash') && currentPage === 'dashboard') ||
            (text.includes('labs') && currentPage === 'laboratories') ||
            (text.includes('book') && currentPage === 'my-bookings')) {
            button.classList.remove('text-neutral-500');
            button.classList.add('text-emerald-400');
        }
    });
}

// Add page transitions
function addPageTransitions() {
    // Add fade-in animation
    document.body.classList.add('fade-in');
    
    // Setup CSS for transitions
    const style = document.createElement('style');
    style.textContent = `
        .fade-out {
            opacity: 0;
            transform: translateY(20px);
            transition: all 0.3s ease-out;
        }
        
        .fade-in {
            opacity: 1;
            transform: translateY(0);
            transition: all 0.3s ease-in;
        }
        
        .page-transition {
            animation: pageSlide 0.4s ease-out;
        }
        
        @keyframes pageSlide {
            from {
                opacity: 0;
                transform: translateX(30px);
            }
            to {
                opacity: 1;
                transform: translateX(0);
            }
        }
    `;
    document.head.appendChild(style);
}

// Setup interactive elements
function setupInteractiveElements() {
    // Setup buttons with hover effects
    const buttons = document.querySelectorAll('button');
    buttons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            if (!this.disabled) {
                this.style.transform = 'scale(1.05)';
            }
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
        
        button.addEventListener('click', function() {
            if (!this.disabled) {
                this.style.transform = 'scale(0.95)';
                setTimeout(() => {
                    this.style.transform = 'scale(1)';
                }, 100);
            }
        });
    });
    
    // Setup card hover effects
    const cards = document.querySelectorAll('.group');
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-4px)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
    
    // Setup form inputs
    const inputs = document.querySelectorAll('input, textarea, select');
    inputs.forEach(input => {
        input.addEventListener('focus', function() {
            this.parentElement.classList.add('focused');
        });
        
        input.addEventListener('blur', function() {
            this.parentElement.classList.remove('focused');
        });
    });
}

// Show notification (global function)
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotifications = document.querySelectorAll('.notification');
    existingNotifications.forEach(n => n.remove());
    
    // Create notification
    const notification = document.createElement('div');
    notification.className = `notification fixed top-20 right-4 px-6 py-3 rounded-lg shadow-lg z-50 page-transition ${
        type === 'success' ? 'bg-primary-container text-on-primary-container' :
        type === 'error' ? 'bg-tertiary-container text-on-tertiary-container' :
        type === 'warning' ? 'bg-secondary-container text-on-secondary-container' :
        'bg-surface-container text-on-surface'
    }`;
    
    notification.innerHTML = `
        <div class="flex items-center gap-2">
            <span class="material-symbols-outlined text-sm">
                ${type === 'success' ? 'check_circle' : 
                  type === 'error' ? 'error' : 
                  type === 'warning' ? 'warning' : 'info'}
            </span>
            <span class="text-sm font-medium">${message}</span>
        </div>
    `;
    
    document.body.appendChild(notification);
    
    // Auto remove after 3 seconds
    setTimeout(() => {
        notification.style.opacity = '0';
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Utility function to format dates
function formatDate(date) {
    const options = { 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    };
    return new Date(date).toLocaleDateString('es-ES', options);
}

// Utility function to generate random data
function generateRandomId() {
    return Math.random().toString(36).substr(2, 9);
}

// Setup search functionality
function setupSearch() {
    const searchInputs = document.querySelectorAll('input[placeholder*="Search"]');
    
    searchInputs.forEach(input => {
        input.addEventListener('input', function(e) {
            const searchTerm = e.target.value.toLowerCase();
            const searchableElements = document.querySelectorAll('[data-searchable]');
            
            searchableElements.forEach(element => {
                const text = element.textContent.toLowerCase();
                const parent = element.closest('.searchable-parent') || element.parentElement;
                
                if (text.includes(searchTerm)) {
                    parent.style.display = '';
                } else {
                    parent.style.display = 'none';
                }
            });
        });
    });
}

// Initialize search when DOM is ready
document.addEventListener('DOMContentLoaded', setupSearch);

// Export functions for global access
window.labSystem = {
    navigateToPage,
    showNotification,
    formatDate,
    generateRandomId,
    currentPage
};
