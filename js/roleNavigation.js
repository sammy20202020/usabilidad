// ===================================
// LABSYSTEM - ROLE-BASED NAVIGATION
// ===================================

// Navigation options by role
const roleNavigation = {
    student: [
        {
            icon: 'dashboard',
            text: 'Panel Principal',
            href: 'dashboard.html',
            active: true
        },
        {
            icon: 'biotech',
            text: 'Ver Laboratorios',
            href: 'laboratories.html'
        },
        {
            icon: 'event_available',
            text: 'Mis Reservas',
            href: 'my-bookings.html'
        },
        {
            icon: 'inventory_2',
            text: 'Solicitar Equipo',
            href: 'equipment-request.html'
        }
    ],
    professor: [
        {
            icon: 'dashboard',
            text: 'Panel Principal',
            href: 'dashboard.html',
            active: true
        },
        {
            icon: 'biotech',
            text: 'Ver Laboratorios',
            href: 'laboratories.html'
        },
        {
            icon: 'calendar_month',
            text: 'Reservar Laboratorio',
            href: 'booking-form.html'
        },
        {
            icon: 'event_available',
            text: 'Mis Reservas',
            href: 'my-bookings.html'
        }
    ],
    admin: [
        {
            icon: 'dashboard',
            text: 'Panel de Control',
            href: 'dashboard.html',
            active: true
        },
        {
            icon: 'biotech',
            text: 'Ver Laboratorios',
            href: 'laboratories.html'
        },
        {
            icon: 'event_available',
            text: 'Gestionar Reservas',
            href: 'my-bookings.html'
        },
        {
            icon: 'inventory',
            text: 'Gestionar Inventario',
            href: 'inventory.html'
        },
        {
            icon: 'inventory_2',
            text: 'Ver Equipos',
            href: 'equipment.html'
        }
    ],
    technician: [
        {
            icon: 'dashboard',
            text: 'Panel Técnico',
            href: 'dashboard.html',
            active: true
        },
        {
            icon: 'biotech',
            text: 'Ver Laboratorios',
            href: 'laboratories.html'
        },
        {
            icon: 'build',
            text: 'Registrar Mantenimiento',
            href: 'maintenance.html'
        },
        {
            icon: 'inventory_2',
            text: 'Ver Equipos',
            href: 'equipment.html'
        }
    ],
    coordinator: [
        {
            icon: 'dashboard',
            text: 'Panel de Coordinación',
            href: 'dashboard.html',
            active: true
        },
        {
            icon: 'assessment',
            text: 'Revisar Reportes',
            href: 'resources.html'
        },
        {
            icon: 'biotech',
            text: 'Ver Laboratorios',
            href: 'laboratories.html'
        }
    ]
};

// Initialize role-based navigation
class RoleNavigationManager {
    constructor() {
        this.currentUser = null;
        this.init();
    }
    
    init() {
        // Get current user from localStorage
        const savedUser = localStorage.getItem('labSystemUser');
        if (savedUser) {
            this.currentUser = JSON.parse(savedUser);
            this.loadRoleNavigation();
            this.updateUserProfile();
        }
    }
    
    // Load navigation options based on user role
    loadRoleNavigation() {
        const navContainer = document.getElementById('roleNavigation');
        if (!navContainer) return;

        // If no user, load default navigation
        if (!this.currentUser) {
            console.log('No user logged in, loading default navigation');
            const defaultItems = [
                { icon: 'dashboard', text: 'Dashboard', href: 'dashboard.html' },
                { icon: 'biotech', text: 'Laboratorios', href: 'laboratories.html' },
                { icon: 'event', text: 'Mis Reservas', href: 'my-bookings.html' },
                { icon: 'assessment', text: 'Recursos', href: 'resources.html' }
            ];
            navContainer.innerHTML = '';
            defaultItems.forEach(item => {
                const navItem = this.createNavItem(item);
                navContainer.appendChild(navItem);
            });
            return;
        }

        const role = this.currentUser.role;
        const permissions = this.currentUser.permissions;
        const navigationItems = roleNavigation[role] || [];

        console.log('Loading navigation for role:', role);
        console.log('Navigation items:', navigationItems);

        // Clear existing navigation
        navContainer.innerHTML = '';

        // Add navigation items based on role and permissions
        navigationItems.forEach(item => {
            console.log('Processing item:', item.text, 'href:', item.href);
            // Check if user has permission for this item
            if (!item.permission || permissions.includes('all') || permissions.includes(item.permission)) {
                const navItem = this.createNavItem(item);
                navContainer.appendChild(navItem);
                console.log('Added item:', item.text);
            } else {
                console.log('Skipped item due to permissions:', item.text);
            }
        });
    }
    
    // Create navigation item element
    createNavItem(item) {
        const div = document.createElement('div');
        const currentPage = window.location.pathname.split('/').pop().replace('.html', '');
        const itemPage = item.href.replace('.html', '').replace('../', '');
        const isActive = currentPage === itemPage;

        div.className = `flex items-center gap-3 py-2.5 px-4 rounded-lg transition-all duration-200 ${
            isActive
                ? 'bg-emerald-400/10 text-emerald-400 font-bold border-l-2 border-emerald-400'
                : 'text-neutral-500 hover:bg-neutral-800 hover:text-neutral-200'
        }`;

        div.innerHTML = `
            <span class="material-symbols-outlined ${isActive ? "'FILL' 1" : ''}">${item.icon}</span>
            <span>${item.text}</span>
        `;

        if (item.href) {
            div.style.cursor = 'pointer';
            div.onclick = () => {
                window.location.href = item.href;
            };
        }

        return div;
    }
    
    // Update user profile display in header
    updateUserProfile() {
        if (!this.currentUser) return;
        
        // Update user name
        const userNameElement = document.getElementById('userName');
        if (userNameElement) {
            userNameElement.textContent = this.currentUser.name;
        }
        
        // Update user role
        const userRoleElement = document.getElementById('userRole');
        if (userRoleElement) {
            userRoleElement.textContent = this.currentUser.roleName;
        }
        
        // Update user avatar
        const userAvatarElement = document.getElementById('userAvatar');
        if (userAvatarElement) {
            userAvatarElement.textContent = this.currentUser.avatar;
            userAvatarElement.className = `text-on-primary font-bold text-sm bg-gradient-to-br ${this.currentUser.color} rounded-full w-10 h-10 flex items-center justify-center`;
        }
    }
}

// Toggle side navigation (delegado en globalMenu.js cuando está cargado)
function toggleSideNav() {
    if (typeof window.toggleGlobalMenu === 'function') {
        window.toggleGlobalMenu();
        return;
    }
    const sideNav = document.getElementById('sideNav');
    const overlay = document.getElementById('navOverlay');
    if (sideNav && overlay) {
        sideNav.classList.toggle('hidden');
        overlay.classList.toggle('hidden');
    }
}

// Initialize navigation manager
const roleNavManager = new RoleNavigationManager();

// Export for global access
window.toggleSideNav = toggleSideNav;
window.roleNavManager = roleNavManager;
