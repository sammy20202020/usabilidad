// ===================================
// LABSYSTEM - PERMISSIONS MODULE
// ===================================

// Permission-based UI controller
class PermissionManager {
    constructor() {
        this.currentUser = null;
        this.init();
    }
    
    init() {
        // Get current user from localStorage
        const savedUser = localStorage.getItem('labSystemUser');
        if (savedUser) {
            this.currentUser = JSON.parse(savedUser);
            this.applyPermissions();
        }
    }
    
    // Check if user has specific permission
    hasPermission(permission) {
        if (!this.currentUser) return false;
        
        // Admin has all permissions
        if (this.currentUser.permissions.includes('all')) return true;
        
        return this.currentUser.permissions.includes(permission);
    }
    
    // Apply permissions to UI elements
    applyPermissions() {
        if (!this.currentUser) return;
        
        // Hide/show navigation items based on permissions
        this.updateNavigation();
        
        // Update dashboard content based on role
        this.updateDashboard();
        
        // Configure page-specific permissions
        this.configurePagePermissions();
    }
    
    // Update navigation menu based on permissions
    updateNavigation() {
        const navItems = document.querySelectorAll('[data-permission]');
        
        navItems.forEach(item => {
            const requiredPermission = item.getAttribute('data-permission');
            if (!this.hasPermission(requiredPermission)) {
                item.style.display = 'none';
            } else {
                item.style.display = '';
            }
        });
    }
    
    // Update dashboard based on user role
    updateDashboard() {
        if (!window.location.pathname.includes('dashboard.html')) return;
        
        // Update welcome message
        const welcomeElement = document.querySelector('h1');
        if (welcomeElement) {
            welcomeElement.textContent = `Bienvenido, ${this.currentUser.name}`;
        }
        
        // Update role display
        const roleElements = document.querySelectorAll('[data-role-display]');
        roleElements.forEach(element => {
            element.textContent = this.currentUser.roleName;
        });
        
        // Update user avatar
        const avatarElements = document.querySelectorAll('[data-avatar]');
        avatarElements.forEach(element => {
            element.textContent = this.currentUser.avatar;
            element.className = `text-on-primary font-bold text-sm bg-gradient-to-br ${this.currentUser.color} rounded-full w-10 h-10 flex items-center justify-center`;
        });
        
        // Show/hide dashboard sections based on permissions
        this.updateDashboardSections();
    }
    
    // Update dashboard sections based on role
    updateDashboardSections() {
        const sections = {
            'student-stats': this.hasPermission('view_bookings'),
            'professor-tools': this.hasPermission('manage_bookings'),
            'admin-panel': this.hasPermission('all'),
            'research-tools': this.hasPermission('advanced_equipment'),
            'technician-tools': this.hasPermission('manage_equipment')
        };
        
        Object.entries(sections).forEach(([sectionId, show]) => {
            const section = document.getElementById(sectionId);
            if (section) {
                section.style.display = show ? 'block' : 'none';
            }
        });
    }
    
    // Configure page-specific permissions
    configurePagePermissions() {
        const currentPage = window.location.pathname;
        
        // Labs page permissions
        if (currentPage.includes('laboratories.html')) {
            this.configureLabsPage();
        }
        
        // Bookings page permissions
        if (currentPage.includes('my-bookings.html')) {
            this.configureBookingsPage();
        }
        
        // Equipment page permissions
        if (currentPage.includes('equipment.html')) {
            this.configureEquipmentPage();
        }
        
        // Inventory page permissions
        if (currentPage.includes('inventory.html')) {
            this.configureInventoryPage();
        }
    }
    
    // Configure laboratories page
    configureLabsPage() {
        // Show management tools for professors and admins
        const managementTools = document.querySelectorAll('[data-management-tool]');
        managementTools.forEach(tool => {
            tool.style.display = this.hasPermission('manage_labs') ? 'block' : 'none';
        });
        
        // Update booking buttons
        const bookingButtons = document.querySelectorAll('[data-booking-btn]');
        bookingButtons.forEach(btn => {
            if (!this.hasPermission('book_labs')) {
                btn.disabled = true;
                btn.textContent = 'Sin permiso';
            }
        });
    }
    
    // Configure bookings page
    configureBookingsPage() {
        // Show approval section for professors
        const approvalSection = document.getElementById('approval-section');
        if (approvalSection) {
            approvalSection.style.display = this.hasPermission('manage_bookings') ? 'block' : 'none';
        }
        
        // Show all bookings for admins, only own for others
        const allBookingsSection = document.getElementById('all-bookings');
        if (allBookingsSection) {
            allBookingsSection.style.display = this.hasPermission('all') ? 'block' : 'none';
        }
    }
    
    // Configure equipment page
    configureEquipmentPage() {
        // Show advanced equipment for researchers
        const advancedEquipment = document.querySelectorAll('[data-advanced-equipment]');
        advancedEquipment.forEach(equipment => {
            equipment.style.display = this.hasPermission('advanced_equipment') ? 'block' : 'none';
        });
        
        // Show management tools for technicians
        const managementTools = document.querySelectorAll('[data-equipment-management]');
        managementTools.forEach(tool => {
            tool.style.display = this.hasPermission('manage_equipment') ? 'block' : 'none';
        });
    }
    
    // Configure inventory page
    configureInventoryPage() {
        // Show inventory only for admins and technicians
        const inventoryContent = document.getElementById('inventory-content');
        if (inventoryContent) {
            const hasInventoryAccess = this.hasPermission('inventory') || this.hasPermission('all');
            inventoryContent.style.display = hasInventoryAccess ? 'block' : 'none';
            
            if (!hasInventoryAccess) {
                // Show access denied message
                inventoryContent.innerHTML = `
                    <div class="text-center py-12">
                        <span class="material-symbols-outlined text-6xl text-on-surface-variant mb-4">lock</span>
                        <h3 class="text-xl font-bold mb-2">Acceso Restringido</h3>
                        <p class="text-on-surface-variant">No tienes permisos para ver el inventario.</p>
                    </div>
                `;
            }
        }
    }
    
    // Check page access and redirect if needed
    checkPageAccess() {
        const currentPage = window.location.pathname;
        
        // Inventory page access check
        if (currentPage.includes('inventory.html')) {
            if (!this.hasPermission('inventory') && !this.hasPermission('all')) {
                window.location.href = 'dashboard.html';
                return false;
            }
        }
        
        return true;
    }
    
    // Get user role for display
    getUserRole() {
        return this.currentUser ? this.currentUser.roleName : 'Invitado';
    }
    
    // Get user permissions list
    getUserPermissions() {
        return this.currentUser ? this.currentUser.permissions : [];
    }
}

// Initialize permission manager
const permissionManager = new PermissionManager();

// Export for global access
window.permissionManager = permissionManager;
