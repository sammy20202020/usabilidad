// ===================================
// LABSYSTEM - MENÚ GLOBAL DESPLEGABLE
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

// Función global para crear el menú desplegable en cualquier página
function createGlobalMenu() {
    // Verificar si ya existe
    if (document.getElementById('sideNav')) {
        console.log('Global menu already exists');
        setupGlobalMenuEvents();
        return;
    }

    // Crear el HTML del menú global
    const menuHTML = `
    <!-- Header Global con Toggle de Menú -->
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
                <button id="logoutBtn" class="text-tertiary hover:text-tertiary-dim transition-colors duration-200 flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-tertiary/10">
                    <span class="material-symbols-outlined">logout</span>
                    <span class="hidden sm:inline text-sm">Cerrar Sesión</span>
                </button>
            </div>
        </div>
    </header>

    <!-- Menú Desplegable Global -->
    <aside id="sideNav" class="fixed left-0 top-16 h-[calc(100vh-4rem)] w-64 bg-neutral-900 border-r border-neutral-800/50 z-30 hidden" style="transform: translateX(-100%); transition: transform 0.3s ease;">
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
            <nav class="flex-1 p-4 space-y-2 overflow-y-auto" id="roleNavigation">
                <!-- Las opciones se cargarán dinámicamente según el rol -->
            </nav>
            <div class="p-4 border-t border-neutral-800/50 space-y-2">
                <button class="w-full py-2 px-4 bg-primary text-on-primary font-bold rounded-lg shadow-lg shadow-primary/10 flex items-center justify-center gap-2 hover:brightness-110 transition-all">
                    <span class="material-symbols-outlined text-sm">add_circle</span>
                    Nueva Acción
                </button>
                <div class="space-y-1">
                    <a class="flex items-center gap-3 px-3 py-2 text-neutral-500 hover:bg-neutral-800 hover:text-neutral-200 transition-all duration-200 text-sm" href="#">
                        <span class="material-symbols-outlined text-[20px]">settings</span>
                        <span>Configuración</span>
                    </a>
                    <a class="flex items-center gap-3 px-3 py-2 text-neutral-500 hover:bg-neutral-800 hover:text-neutral-200 transition-all duration-200 text-sm" href="#">
                        <span class="material-symbols-outlined text-[20px]">help_outline</span>
                        <span>Ayuda</span>
                    </a>
                </div>
            </div>
        </div>
    </aside>

    <!-- Overlay Global para cerrar menú -->
    <div id="navOverlay" class="fixed inset-0 bg-black/50 z-20 hidden"></div>
    `;

    // Insertar al inicio del body
    document.body.insertAdjacentHTML('afterbegin', menuHTML);
    
    // Configurar eventos y cargar contenido
    setTimeout(() => {
        setupGlobalMenuEvents();
        loadGlobalRoleNavigation();
        updateGlobalUserProfile();
        console.log('Global menu created successfully');
    }, 100);
}

function isGlobalMenuOpen() {
    const sideNav = document.getElementById('sideNav');
    return !!(sideNav && !sideNav.classList.contains('hidden'));
}

function openGlobalMenuPanel() {
    const sideNav = document.getElementById('sideNav');
    const navOverlay = document.getElementById('navOverlay');
    if (!sideNav || !navOverlay) return;
    sideNav.classList.remove('hidden');
    navOverlay.classList.remove('hidden');
    sideNav.classList.remove('md:hidden');
    navOverlay.classList.remove('md:hidden');
    sideNav.style.transform = 'translateX(0)';
    navOverlay.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

function closeGlobalMenuPanel() {
    const sideNav = document.getElementById('sideNav');
    const navOverlay = document.getElementById('navOverlay');
    if (!sideNav || !navOverlay) return;
    sideNav.style.transform = 'translateX(-100%)';
    navOverlay.style.display = 'none';
    sideNav.classList.add('hidden');
    navOverlay.classList.add('hidden');
    document.body.style.overflow = '';
}

// Configurar eventos globales del menú (idempotente por elemento; evita clics duplicados)
function setupGlobalMenuEvents() {
    const menuToggle = document.getElementById('menuToggle');
    const menuClose = document.getElementById('menuClose');
    const navOverlay = document.getElementById('navOverlay');
    const logoutBtn = document.getElementById('logoutBtn');

    if (menuToggle && !menuToggle.dataset.labMenuBound) {
        menuToggle.dataset.labMenuBound = '1';
        menuToggle.addEventListener('click', function() {
            if (isGlobalMenuOpen()) {
                closeGlobalMenuPanel();
            } else {
                openGlobalMenuPanel();
            }
        });
    }

    if (menuClose && !menuClose.dataset.labMenuBound) {
        menuClose.dataset.labMenuBound = '1';
        menuClose.addEventListener('click', closeGlobalMenuPanel);
    }

    if (navOverlay && !navOverlay.dataset.labMenuBound) {
        navOverlay.dataset.labMenuBound = '1';
        navOverlay.addEventListener('click', closeGlobalMenuPanel);
    }

    if (logoutBtn && !logoutBtn.dataset.labMenuBound) {
        logoutBtn.dataset.labMenuBound = '1';
        logoutBtn.addEventListener('click', function() {
            localStorage.clear();
            const basePath = getBasePath();
            window.location.href = basePath === '' ? '../index.html' : 'index.html';
        });
    }

    if (!window._labSystemEscapeMenuBound) {
        window._labSystemEscapeMenuBound = true;
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape' && isGlobalMenuOpen()) {
                closeGlobalMenuPanel();
            }
        });
    }
}

// Cargar navegación por rol global
function loadGlobalRoleNavigation() {
    console.log('=== LOADING ROLE NAVIGATION ===');
    
    const navContainer = document.getElementById('roleNavigation');
    console.log('Nav container found:', !!navContainer);
    
    if (!navContainer) {
        console.log('ERROR: Nav container not found!');
        return;
    }
    
    // SIEMPRE cargar opciones por defecto primero
    const defaultItems = [
        { icon: 'dashboard', text: 'Panel Principal', href: 'dashboard.html', active: true },
        { icon: 'biotech', text: 'Ver Laboratorios', href: 'laboratories.html' },
        { icon: 'event_available', text: 'Mis Reservas', href: 'my-bookings.html' },
        { icon: 'inventory_2', text: 'Solicitar Equipo', href: 'equipment-request.html' }
    ];
    
    console.log('Loading default items:', defaultItems);
    
    // Limpiar y agregar items
    navContainer.innerHTML = '';
    
    defaultItems.forEach((item, index) => {
        console.log(`Creating item ${index + 1}:`, item);
        
        const currentPage = window.location.pathname.split('/').pop().replace('.html', '');
        const itemPage = item.href.replace('.html', '').replace('../', '');
        const isActive = currentPage === itemPage;
        
        console.log(`Page comparison: ${currentPage} vs ${itemPage} = ${isActive}`);

        // Determinar la ruta correcta según el contexto
        const basePath = getBasePath();
        let finalHref = basePath + item.href;
        console.log('Base path:', basePath, 'Final href:', finalHref);
        
        const link = document.createElement('a');
        link.href = finalHref;
        link.className = `flex items-center gap-3 py-2.5 px-4 rounded-lg transition-all duration-200 cursor-pointer select-none no-underline ${
            isActive 
                ? 'bg-emerald-400/10 text-emerald-400 font-bold border-l-2 border-emerald-400' 
                : 'text-neutral-500 hover:bg-neutral-800 hover:text-neutral-200'
        }`;
        
        link.innerHTML = `
            <span class="material-symbols-outlined ${isActive ? "'FILL' 1" : ''}">${item.icon}</span>
            <span>${item.text}</span>
        `;
        
        navContainer.appendChild(link);
        console.log(`Item ${index + 1} added to menu`);
    });
    
    console.log('=== DEFAULT MENU LOADED SUCCESSFULLY ===');
}

// Cargar navegación específica del rol
function loadRoleSpecificMenu(savedUser) {
    const currentUser = JSON.parse(savedUser);
    console.log('Loading role-specific menu for:', currentUser.role);
    
    const roleNavigation = {
        student: [
            { icon: 'dashboard', text: 'Panel Principal', href: 'dashboard.html', active: true },
            { icon: 'biotech', text: 'Ver Laboratorios', href: 'laboratories.html' },
            { icon: 'event_available', text: 'Mis Reservas', href: 'my-bookings.html' },
            { icon: 'inventory_2', text: 'Solicitar Equipo', href: 'equipment-request.html' }
        ],
        professor: [
            { icon: 'dashboard', text: 'Panel Principal', href: 'dashboard.html', active: true },
            { icon: 'biotech', text: 'Ver Laboratorios', href: 'laboratories.html' },
            { icon: 'calendar_month', text: 'Reservar Laboratorio', href: 'booking-form.html' },
            { icon: 'event_available', text: 'Mis Reservas', href: 'my-bookings.html' }
        ],
        admin: [
            { icon: 'dashboard', text: 'Panel de Control', href: 'dashboard.html', active: true },
            { icon: 'biotech', text: 'Ver Laboratorios', href: 'laboratories.html' },
            { icon: 'event_available', text: 'Gestionar Reservas', href: 'my-bookings.html' },
            { icon: 'inventory', text: 'Gestionar Inventario', href: 'inventory.html' },
            { icon: 'inventory_2', text: 'Ver Equipos', href: 'equipment.html' }
        ],
        technician: [
            { icon: 'dashboard', text: 'Panel Técnico', href: 'dashboard.html', active: true },
            { icon: 'biotech', text: 'Ver Laboratorios', href: 'laboratories.html' },
            { icon: 'build', text: 'Registrar Mantenimiento', href: 'maintenance.html' },
            { icon: 'inventory_2', text: 'Ver Equipos', href: 'equipment.html' }
        ],
        coordinator: [
            { icon: 'dashboard', text: 'Panel de Coordinación', href: 'dashboard.html', active: true },
            { icon: 'assessment', text: 'Revisar Reportes', href: 'resources.html' },
            { icon: 'biotech', text: 'Ver Laboratorios', href: 'laboratories.html' }
        ]
    };
    
    const role = currentUser.role;
    const navigationItems = roleNavigation[role] || [];
    
    console.log('Role:', role);
    console.log('Role items:', navigationItems);
    
    if (navigationItems.length > 0) {
        // Reemplazar el menú con las opciones específicas del rol
        const navContainer = document.getElementById('roleNavigation');
        navContainer.innerHTML = '';
        
        navigationItems.forEach((item, index) => {
            console.log(`Creating role item ${index + 1}:`, item);
            
            const currentPage = window.location.pathname.split('/').pop().replace('.html', '');
            const itemPage = item.href.replace('.html', '').replace('../', '');
            const isActive = currentPage === itemPage;

            // Determinar la ruta correcta según el contexto
            const basePath = getBasePath();
            let finalHref = basePath + item.href;
            console.log(`Base path: ${basePath}, Final href for ${item.text}: ${finalHref}`);
            
            const link = document.createElement('a');
            link.href = finalHref;
            link.className = `flex items-center gap-3 py-2.5 px-4 rounded-lg transition-all duration-200 cursor-pointer select-none no-underline ${
                isActive 
                    ? 'bg-emerald-400/10 text-emerald-400 font-bold border-l-2 border-emerald-400' 
                    : 'text-neutral-500 hover:bg-neutral-800 hover:text-neutral-200'
            }`;
            
            link.innerHTML = `
                <span class="material-symbols-outlined ${isActive ? "'FILL' 1" : ''}">${item.icon}</span>
                <span>${item.text}</span>
            `;
            
            navContainer.appendChild(link);
        });
        
        console.log('=== ROLE-SPECIFIC MENU LOADED ===');
    } else {
        console.log('No specific items for role, keeping default menu');
    }
}

// Actualizar perfil de usuario global
function updateGlobalUserProfile() {
    const savedUser = localStorage.getItem('labSystemUser');
    if (!savedUser) return;
    
    const currentUser = JSON.parse(savedUser);
    
    const userNameElement = document.getElementById('userName');
    if (userNameElement) {
        userNameElement.textContent = currentUser.name;
    }
    
    const userRoleElement = document.getElementById('userRole');
    if (userRoleElement) {
        userRoleElement.textContent = currentUser.roleName;
    }
    
    const userAvatarElement = document.getElementById('userAvatar');
    if (userAvatarElement) {
        userAvatarElement.textContent = currentUser.avatar;
        userAvatarElement.className = `text-on-primary font-bold text-sm bg-gradient-to-br ${currentUser.color} rounded-full w-10 h-10 flex items-center justify-center`;
    }
}

// Funciones globales para control del menú
window.openGlobalMenu = openGlobalMenuPanel;

window.closeGlobalMenu = closeGlobalMenuPanel;

window.toggleGlobalMenu = function() {
    if (isGlobalMenuOpen()) {
        closeGlobalMenuPanel();
    } else {
        openGlobalMenuPanel();
    }
};

// Función para limpiar y recargar
function clearAndReloadMenu() {
    console.log('=== CLEARING MENU AND RELOADING ===');

    // Limpiar el menú existente
    const navContainer = document.getElementById('roleNavigation');
    if (navContainer) {
        navContainer.innerHTML = '';
    }

    // Recargar el menú desde cero
    setTimeout(() => {
        loadGlobalRoleNavigation();
        console.log('=== MENU RELOADED ===');
    }, 100);
}

// Inicializar cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', function() {
    console.log('=== DOM READY - INITIALIZING MENU ===');

    // Configurar eventos del menú
    const sideNav = document.getElementById('sideNav');
    if (sideNav) {
        console.log('Menu exists, setting up events');
        setupGlobalMenuEvents();
    }

    // Cargar navegación del rol
    const savedUser = localStorage.getItem('labSystemUser');
    if (savedUser) {
        loadRoleSpecificMenu(savedUser);
    } else {
        loadGlobalRoleNavigation();
    }
});

// Exportar para uso global
window.createGlobalMenu = createGlobalMenu;
window.loadGlobalRoleNavigation = loadGlobalRoleNavigation;
window.updateGlobalUserProfile = updateGlobalUserProfile;
window.clearAndReloadMenu = clearAndReloadMenu;
window.setupGlobalMenuEvents = setupGlobalMenuEvents;
