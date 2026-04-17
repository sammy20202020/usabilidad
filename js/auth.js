// ===================================
// LABSYSTEM - AUTHENTICATION MODULE
// ===================================

// Función para calcular la ruta base según el contexto
function getBasePath() {
    const path = window.location.pathname;

    // Si ya estamos dentro de /pages/
    if (path.includes('/pages/')) {
        return '';
    }

    // Si estamos en raíz (index, login, etc)
    return 'pages/';
}

// User session management
let currentUser = null;
let isAuthenticated = false;

// DOM Elements
const loginForm = document.getElementById('loginForm');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const passwordToggle = document.getElementById('passwordToggle');
const profileModal = document.getElementById('profileModal');

// Initialize auth system
document.addEventListener('DOMContentLoaded', function() {
    // Check if user is already logged in
    checkAuthStatus();
    
    // Setup login form
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }
    
    // Setup password toggle
    if (passwordToggle) {
        passwordToggle.addEventListener('click', togglePassword);
    }
    
    // Setup profile selection buttons
    const profileOptions = document.querySelectorAll('.profile-option');
    profileOptions.forEach(option => {
        option.addEventListener('click', function() {
            const role = this.getAttribute('data-role');
            const email = this.getAttribute('data-email');
            selectProfile(role, email);
        });
    });
});

// Check authentication status
function checkAuthStatus() {
    const savedUser = localStorage.getItem('labSystemUser');
    const currentPage = window.location.pathname;

    if (savedUser) {
        currentUser = JSON.parse(savedUser);
        isAuthenticated = true;

        // Redirect to dashboard if on login page
        if (currentPage.includes('index.html') || currentPage === '/') {
            window.location.href = getBasePath() + 'dashboard.html';
        }
    } else {
        // Redirect to login if not authenticated and not on login page
        if (!currentPage.includes('index.html') && currentPage !== '/') {
            const basePath = getBasePath();
            window.location.href = basePath === '' ? '../index.html' : 'index.html';
        }
    }
}

// Handle login
function handleLogin(e) {
    e.preventDefault();
    
    const email = emailInput.value.trim();
    const password = passwordInput.value.trim();
    
    // Simulate authentication (in real app, this would be an API call)
    if (simulateLogin(email, password)) {
        // Save pending login email and show profile selection modal
        localStorage.setItem('pendingLoginEmail', email);
        
        showNotification('Credenciales válidas. Selecciona tu perfil.', 'success');
        
        // Show profile selection modal
        if (profileModal) {
            profileModal.classList.remove('hidden');
            profileModal.style.display = 'flex';
        }
    } else {
        showNotification('Credenciales incorrectas. Intenta nuevamente.', 'error');
        shakeForm();
    }
}

// Select profile from modal
function selectProfile(role, email) {
    const userProfile = getUserProfileByRole(role);
    const roleConfig = roleConfigurations[role];
    
    if (userProfile && roleConfig) {
        // Save user session with complete profile
        currentUser = {
            ...userProfile,
            role: role,
            roleName: roleConfig.roleName,
            permissions: roleConfig.permissions,
            color: roleConfig.color,
            loginTime: new Date().toISOString()
        };
        
        localStorage.setItem('labSystemUser', JSON.stringify(currentUser));
        localStorage.removeItem('pendingLoginEmail');
        isAuthenticated = true;
        
        showNotification('¡Perfil seleccionado con éxito!', 'success');

        // Hide modal and redirect to dashboard
        if (profileModal) {
            profileModal.classList.add('hidden');
        }
        
        setTimeout(() => {
            window.location.href = getBasePath() + 'dashboard.html';
        }, 500);
    }
}

// User profiles database - all users can access any profile
const userProfiles = {
    'carlos@universidad.edu': {
        id: 'user_001',
        name: 'Carlos López',
        email: 'carlos@universidad.edu',
        avatar: 'CL'
    },
    'martinez@universidad.edu': {
        id: 'user_002', 
        name: 'Dr. Martínez',
        email: 'martinez@universidad.edu',
        avatar: 'DM'
    },
    'ana@lab.edu': {
        id: 'user_003',
        name: 'Ana García', 
        email: 'ana@lab.edu',
        avatar: 'AG'
    },
    'roberto@lab.edu': {
        id: 'user_004',
        name: 'Roberto Silva',
        email: 'roberto@lab.edu',
        avatar: 'RS'
    },
    'coordinador@universidad.edu': {
        id: 'user_005',
        name: 'Dr. Elena Morales',
        email: 'coordinador@universidad.edu',
        avatar: 'EM'
    }
};

// Role configurations
const roleConfigurations = {
    student: {
        roleName: 'Estudiante',
        permissions: ['view_labs', 'book_labs', 'view_bookings', 'request_equipment'],
        color: 'from-primary to-secondary'
    },
    professor: {
        roleName: 'Profesor',
        permissions: ['view_labs', 'book_labs', 'schedule_practices', 'manage_groups'],
        color: 'from-secondary to-tertiary'
    },
    admin: {
        roleName: 'Administrador de Laboratorio',
        permissions: ['approve_bookings', 'reject_bookings', 'manage_inventory', 'register_equipment', 'view_all'],
        color: 'from-tertiary to-error'
    },
    technician: {
        roleName: 'Técnico de Laboratorio',
        permissions: ['register_maintenance', 'confirm_availability', 'manage_equipment', 'view_labs'],
        color: 'from-surface-container-highest to-outline'
    },
    coordinator: {
        roleName: 'Coordinador Académico',
        permissions: ['review_reports', 'supervise_resources', 'view_statistics', 'view_all_usage'],
        color: 'from-primary-dim to-secondary-dim'
    }
};

// Simulate login validation
function simulateLogin(email, password) {
    // Only accept admin user
    if (email.toLowerCase() === 'admin' && password === '12345') {
        return true;
    }
    
    return false;
}

// Get user profile by email
function getUserProfile(email) {
    // Always return admin profile for 'admin' user
    if (email.toLowerCase() === 'admin') {
        return userProfiles['ana@lab.edu'];
    }
    return userProfiles[email.toLowerCase()];
}

// Get user profile by role
function getUserProfileByRole(role) {
    // Return a profile based on the selected role
    const roleProfiles = {
        student: userProfiles['carlos@universidad.edu'],
        professor: userProfiles['martinez@universidad.edu'],
        admin: userProfiles['ana@lab.edu'],
        technician: userProfiles['roberto@lab.edu'],
        coordinator: userProfiles['coordinador@universidad.edu']
    };
    
    return roleProfiles[role] || userProfiles['ana@lab.edu'];
}

// Toggle password visibility
function togglePassword() {
    const type = passwordInput.type === 'password' ? 'text' : 'password';
    passwordInput.type = type;
    
    // Update icon
    if (type === 'text') {
        passwordToggle.textContent = 'visibility_off';
    } else {
        passwordToggle.textContent = 'visibility';
    }
}

// Logout function
function logout() {
    localStorage.removeItem('labSystemUser');
    currentUser = null;
    isAuthenticated = false;

    // Redirección dinámica al login
    const basePath = getBasePath();
    window.location.href = basePath === '' ? '../index.html' : 'index.html';
}

// Simple logout function for onclick
function simpleLogout() {
    localStorage.removeItem('labSystemUser');
    const basePath = getBasePath();
    window.location.href = basePath === '' ? '../index.html' : 'index.html';
}

// Get current user
function getCurrentUser() {
    return currentUser;
}

// Check if authenticated
function isUserAuthenticated() {
    return isAuthenticated;
}

// Show notification
function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `fixed top-20 right-4 px-6 py-3 rounded-lg shadow-lg z-50 fade-in ${
        type === 'success' ? 'bg-primary-container text-on-primary-container' :
        type === 'error' ? 'bg-tertiary-container text-on-tertiary-container' :
        'bg-surface-container text-on-surface'
    }`;
    notification.innerHTML = `
        <div class="flex items-center gap-2">
            <span class="material-symbols-outlined text-sm">
                ${type === 'success' ? 'check_circle' : type === 'error' ? 'error' : 'info'}
            </span>
            <span class="text-sm font-medium">${message}</span>
        </div>
    `;
    
    document.body.appendChild(notification);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.remove();
    }, 3000);
}

// Shake form animation
function shakeForm() {
    if (loginForm) {
        loginForm.classList.add('animate-pulse');
        setTimeout(() => {
            loginForm.classList.remove('animate-pulse');
        }, 500);
    }
}

// Export functions for global access
window.labSystemAuth = {
    logout,
    getCurrentUser,
    isUserAuthenticated,
    showNotification,
    selectProfile
};
