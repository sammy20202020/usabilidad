// ===================================
// LABSYSTEM - MENU COMPONENT GLOBAL
// ===================================

// Función para cargar el menú en cualquier página
function loadMenuComponent() {
    // Verificar si el menú ya está cargado
    if (document.getElementById('sideNav')) {
        console.log('Menu already loaded');
        return;
    }
    
    // Crear un div temporal para cargar el HTML del menú
    fetch('../components/menu.html')
        .then(response => response.text())
        .then(html => {
            // Insertar el menú al inicio del body
            document.body.insertAdjacentHTML('afterbegin', html);
            
            // Esperar un poco y configurar eventos
            setTimeout(() => {
                // Configurar eventos del menú
                setupMenuEvents();
                
                // Inicializar la navegación por roles
                initializeRoleNavigation();
                
                // Actualizar perfil del usuario
                updateUserProfile();
                
                console.log('Menu loaded successfully');
            }, 100);
        })
        .catch(error => {
            console.error('Error loading menu component:', error);
            // Si falla el fetch, crear el menú inline
            createMenuInline();
        });
}

// Configurar eventos del menú
function setupMenuEvents() {
    const menuToggle = document.getElementById('menuToggle');
    const menuClose = document.getElementById('menuClose');
    const navOverlay = document.getElementById('navOverlay');
    
    if (menuToggle) {
        menuToggle.addEventListener('click', openSideNav);
    }
    
    if (menuClose) {
        menuClose.addEventListener('click', closeSideNav);
    }
    
    // Cerrar menú con tecla Escape
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            closeSideNav();
        }
    });
}

// Abrir menú lateral
function openSideNav() {
    const sideNav = document.getElementById('sideNav');
    const overlay = document.getElementById('navOverlay');
    
    if (sideNav && overlay) {
        sideNav.classList.remove('-translate-x-full');
        overlay.classList.remove('hidden');
        document.body.style.overflow = 'hidden'; // Prevenir scroll
    }
}

// Cerrar menú lateral
function closeSideNav() {
    const sideNav = document.getElementById('sideNav');
    const overlay = document.getElementById('navOverlay');
    
    if (sideNav && overlay) {
        sideNav.classList.add('-translate-x-full');
        overlay.classList.add('hidden');
        document.body.style.overflow = ''; // Restaurar scroll
    }
}

// Toggle side navigation (función de compatibilidad)
function toggleSideNav() {
    const sideNav = document.getElementById('sideNav');
    if (sideNav) {
        if (sideNav.classList.contains('-translate-x-full')) {
            openSideNav();
        } else {
            closeSideNav();
        }
    }
}

// Inicializar navegación por roles
function initializeRoleNavigation() {
    // Obtener usuario actual
    const savedUser = localStorage.getItem('labSystemUser');
    if (!savedUser) return;
    
    const currentUser = JSON.parse(savedUser);
    const navContainer = document.getElementById('roleNavigation');
    
    if (!navContainer) return;
    
    // Opciones de navegación por rol
    const roleNavigation = {
        student: [
            { icon: 'dashboard', text: 'Panel Principal', href: 'dashboard.html', active: true },
            { icon: 'biotech', text: 'Ver Laboratorios', href: 'laboratories.html', permission: 'view_labs' },
            { icon: 'event_available', text: 'Mis Reservas', href: 'my-bookings.html', permission: 'view_bookings' },
            { icon: 'inventory_2', text: 'Solicitar Equipo', href: 'equipment.html', permission: 'request_equipment' }
        ],
        professor: [
            { icon: 'dashboard', text: 'Panel Principal', href: 'dashboard.html', active: true },
            { icon: 'biotech', text: 'Reservar Laboratorios', href: 'laboratories.html', permission: 'book_labs' },
            { icon: 'calendar_month', text: 'Programar Prácticas', href: 'schedule-practices.html', permission: 'schedule_practices' },
            { icon: 'groups', text: 'Gestionar Grupos', href: 'manage-groups.html', permission: 'manage_groups' }
        ],
        admin: [
            { icon: 'dashboard', text: 'Panel de Control', href: 'dashboard.html', active: true },
            { icon: 'fact_check', text: 'Aprobar Reservas', href: 'approve-bookings.html', permission: 'approve_bookings' },
            { icon: 'inventory', text: 'Gestionar Inventario', href: 'inventory.html', permission: 'manage_inventory' },
            { icon: 'add_box', text: 'Registrar Equipos', href: 'register-equipment.html', permission: 'register_equipment' }
        ],
        technician: [
            { icon: 'dashboard', text: 'Panel Técnico', href: 'dashboard.html', active: true },
            { icon: 'build', text: 'Registrar Mantenimiento', href: 'maintenance.html', permission: 'register_maintenance' },
            { icon: 'check_circle', text: 'Confirmar Disponibilidad', href: 'equipment-status.html', permission: 'confirm_availability' },
            { icon: 'inventory_2', text: 'Gestionar Equipos', href: 'equipment.html', permission: 'manage_equipment' }
        ],
        coordinator: [
            { icon: 'dashboard', text: 'Panel de Coordinación', href: 'dashboard.html', active: true },
            { icon: 'assessment', text: 'Revisar Reportes', href: 'resources.html', permission: 'review_reports' },
            { icon: 'bar_chart', text: 'Supervisar Recursos', href: 'dashboard.html', permission: 'supervise_resources' }
        ]
    };
    
    const role = currentUser.role;
    const permissions = currentUser.permissions;
    const navigationItems = roleNavigation[role] || [];
    
    // Limpiar navegación existente
    navContainer.innerHTML = '';
    
    // Agregar elementos de navegación
    navigationItems.forEach(item => {
        if (!item.permission || permissions.includes('all') || permissions.includes(item.permission)) {
            const navItem = createNavItem(item);
            navContainer.appendChild(navItem);
        }
    });
}

// Crear elemento de navegación
function createNavItem(item) {
    const div = document.createElement('div');
    const isActive = window.location.pathname.includes(item.href.split('.')[0]);
    
    div.className = `flex items-center gap-3 py-2.5 px-4 rounded-lg transition-all duration-200 cursor-pointer ${
        isActive 
            ? 'bg-emerald-400/10 text-emerald-400 font-bold border-l-2 border-emerald-400' 
            : 'text-neutral-500 hover:bg-neutral-800 hover:text-neutral-200'
    }`;
    
    div.innerHTML = `
        <span class="material-symbols-outlined ${isActive ? "'FILL' 1" : ''}">${item.icon}</span>
        <span>${item.text}</span>
    `;
    
    div.onclick = () => {
        if (item.href) {
            window.location.href = item.href;
        }
    };
    
    return div;
}

// Actualizar perfil del usuario
function updateUserProfile() {
    const savedUser = localStorage.getItem('labSystemUser');
    if (!savedUser) return;
    
    const currentUser = JSON.parse(savedUser);
    
    // Actualizar nombre
    const userNameElement = document.getElementById('userName');
    if (userNameElement) {
        userNameElement.textContent = currentUser.name;
    }
    
    // Actualizar rol
    const userRoleElement = document.getElementById('userRole');
    if (userRoleElement) {
        userRoleElement.textContent = currentUser.roleName;
    }
    
    // Actualizar avatar
    const userAvatarElement = document.getElementById('userAvatar');
    if (userAvatarElement) {
        userAvatarElement.textContent = currentUser.avatar;
        userAvatarElement.className = `text-on-primary font-bold text-sm bg-gradient-to-br ${currentUser.color} rounded-full w-10 h-10 flex items-center justify-center`;
    }
}

// Toggle side navigation
function toggleSideNav() {
    const sideNav = document.getElementById('sideNav');
    const overlay = document.getElementById('navOverlay');
    
    if (sideNav && overlay) {
        sideNav.classList.toggle('-translate-x-full');
        overlay.classList.toggle('hidden');
    }
}

// Crear menú inline si el fetch falla
function createMenuInline() {
    console.log('Creating menu inline...');
    
    const menuHTML = `
    <!-- Header con Toggle de Menú -->
    <header class="bg-neutral-950/90 backdrop-blur-xl border-b border-outline-variant/20 sticky top-0 z-40">
        <div class="flex items-center justify-between px-6 h-16">
            <div class="flex items-center gap-4">
                <button id="menuToggle" class="text-emerald-400 hover:text-emerald-300 transition-colors p-2 rounded-lg hover:bg-emerald-400/10">
                    <span class="material-symbols-outlined text-xl">menu</span>
                </button>
                <span class="text-xl font-bold text-emerald-400 font-headline tracking-tighter">LabSystem</span>
            </div>
            <div class="flex items-center gap-4">
                <button class="text-emerald-400 hover:text-emerald-300 transition-colors">
                    <span class="material-symbols-outlined">science</span>
                </button>
                <button class="text-emerald-400 hover:text-emerald-300 transition-colors relative">
                    <span class="material-symbols-outlined">notifications</span>
                    <span class="absolute top-0 right-0 w-2 h-2 bg-tertiary rounded-full"></span>
                </button>
                <div class="flex items-center gap-3 pl-4 border-l border-outline-variant/30">
                    <div class="text-right hidden sm:block">
                        <p class="text-sm font-bold leading-none" id="userName">Usuario</p>
                        <p class="text-xs text-on-surface-variant leading-none mt-1" id="userRole">Rol</p>
                    </div>
                    <div class="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center border border-primary/20">
                        <span class="text-on-primary font-bold text-sm" id="userAvatar">U</span>
                    </div>
                </div>
                <button onclick="localStorage.clear(); window.location.href='../index.html';" class="text-tertiary hover:text-tertiary-dim transition-colors duration-200 flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-tertiary/10">
                    <span class="material-symbols-outlined">logout</span>
                    <span class="hidden sm:inline text-sm">Cerrar Sesión</span>
                </button>
            </div>
        </div>
    </header>

    <!-- Menú Desplegable -->
    <aside id="sideNav" class="fixed left-0 top-16 h-[calc(100vh-4rem)] w-64 bg-neutral-900 border-r border-neutral-800/50 transform -translate-x-full transition-transform duration-300 z-30">
        <div class="flex flex-col h-full">
            <div class="p-6 border-b border-neutral-800/50">
                <div class="flex items-center justify-between">
                    <div>
                        <h2 class="text-emerald-400 font-bold text-lg font-headline tracking-tight">Menú de Navegación</h2>
                        <p class="text-[10px] text-neutral-500 font-label uppercase tracking-widest">LabSystem v1.0</p>
                    </div>
                    <button id="menuClose" class="text-neutral-400 hover:text-neutral-200 transition-colors">
                        <span class="material-symbols-outlined">close</span>
                    </button>
                </div>
            </div>
            <nav class="flex-1 p-4 space-y-2 overflow-y-auto" id="roleNavigation"></nav>
            <div class="p-4 border-t border-neutral-800/50 space-y-2">
                <button class="w-full py-2 px-4 bg-primary text-on-primary font-bold rounded-lg shadow-lg shadow-primary/10 flex items-center justify-center gap-2 hover:brightness-110 transition-all">
                    <span class="material-symbols-outlined text-sm">add_circle</span>
                    Nueva Acción
                </button>
            </div>
        </div>
    </aside>

    <!-- Overlay para cerrar menú -->
    <div id="navOverlay" class="fixed inset-0 bg-black/50 z-20 hidden" onclick="closeSideNav()"></div>
    `;
    
    // Insertar al inicio del body
    document.body.insertAdjacentHTML('afterbegin', menuHTML);
    
    // Configurar eventos
    setTimeout(() => {
        setupMenuEvents();
        initializeRoleNavigation();
        updateUserProfile();
        console.log('Inline menu created successfully');
    }, 100);
}

// Inicializar cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', function() {
    // Cargar componente del menú
    loadMenuComponent();
    
    // Configurar botón de menú para móvil (fallback)
    setTimeout(() => {
        const menuToggle = document.getElementById('menuToggle');
        if (menuToggle) {
            menuToggle.addEventListener('click', toggleSideNav);
        }
    }, 200);
});

// Exportar funciones para uso global
window.toggleSideNav = toggleSideNav;
window.openSideNav = openSideNav;
window.closeSideNav = closeSideNav;
window.loadMenuComponent = loadMenuComponent;
