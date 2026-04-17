// ===================================
// LABSYSTEM - BOOKING MODULE
// ===================================

// Booking state
let currentBooking = {
    labId: null,
    labName: null,
    date: null,
    startTime: null,
    endTime: null,
    purpose: null,
    students: null,
    description: null,
    status: 'pending'
};

// DOM Elements
const bookingForm = document.getElementById('bookingForm');
const timeSlots = document.querySelectorAll('.time-slot');
const calendarGrid = document.querySelectorAll('.calendar-day');

// Initialize booking system
document.addEventListener('DOMContentLoaded', function() {
    if (bookingForm) {
        setupBookingForm();
        setupTimeSlotSelection();
        setupCalendarInteraction();
    }
});

// Setup booking form
function setupBookingForm() {
    bookingForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Collect form data
        currentBooking.purpose = document.querySelector('select').value;
        currentBooking.date = document.querySelector('input[type="date"]').value;
        currentBooking.students = document.querySelector('input[type="number"]').value;
        currentBooking.startTime = document.querySelectorAll('input[type="time"]')[0].value;
        currentBooking.endTime = document.querySelectorAll('input[type="time"]')[1].value;
        currentBooking.description = document.querySelector('textarea').value;
        
        // Get lab info from URL or stored data
        const urlParams = new URLSearchParams(window.location.search);
        currentBooking.labId = urlParams.get('labId') || 'QO-201';
        currentBooking.labName = urlParams.get('labName') || 'Química Orgánica';
        
        // Validate booking
        if (validateBooking()) {
            submitBooking();
        }
    });
}

// Setup time slot selection
function setupTimeSlotSelection() {
    const timeSlotElements = document.querySelectorAll('.bg-surface-variant');
    
    timeSlotElements.forEach(slot => {
        if (slot.classList.contains('hover:bg-primary/20')) {
            slot.addEventListener('click', function() {
                // Remove previous selection
                timeSlotElements.forEach(s => {
                    s.classList.remove('bg-primary/20', 'border-primary/40');
                    s.classList.add('bg-surface-variant');
                });
                
                // Add selection to clicked slot
                this.classList.remove('bg-surface-variant');
                this.classList.add('bg-primary/20', 'border-primary/40');
                
                // Extract time information
                const timeInfo = this.parentElement.querySelector('.text-xs').textContent;
                showNotification(`Horario seleccionado: ${timeInfo}`, 'success');
            });
        }
    });
}

// Setup calendar interaction
function setupCalendarInteraction() {
    const calendarDays = document.querySelectorAll('.calendar-day');
    
    calendarDays.forEach(day => {
        day.addEventListener('click', function() {
            const date = this.textContent;
            showNotification(`Fecha seleccionada: ${date}`, 'info');
            
            // Update date input if exists
            const dateInput = document.querySelector('input[type="date"]');
            if (dateInput) {
                // Convert to proper date format (simplified for demo)
                const currentMonth = new Date().getMonth();
                const currentYear = new Date().getFullYear();
                dateInput.value = `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}-${String(date).padStart(2, '0')}`;
            }
        });
    });
}

// Validate booking data
function validateBooking() {
    const errors = [];
    
    if (!currentBooking.purpose) errors.push('Selecciona un propósito');
    if (!currentBooking.date) errors.push('Selecciona una fecha');
    if (!currentBooking.startTime) errors.push('Selecciona hora de inicio');
    if (!currentBooking.endTime) errors.push('Selecciona hora de fin');
    if (!currentBooking.students || currentBooking.students < 1) errors.push('Especifica número de estudiantes');
    if (!currentBooking.description) errors.push('Agrega una descripción');
    
    // Validate time logic
    if (currentBooking.startTime && currentBooking.endTime) {
        if (currentBooking.startTime >= currentBooking.endTime) {
            errors.push('La hora de fin debe ser posterior a la hora de inicio');
        }
    }
    
    // Validate student count
    if (currentBooking.students > 24) {
        errors.push('El número máximo de estudiantes es 24');
    }
    
    if (errors.length > 0) {
        showNotification(errors.join(', '), 'error');
        return false;
    }
    
    return true;
}

// Submit booking
function submitBooking() {
    // Show loading state
    const submitButton = document.querySelector('button[type="submit"]');
    const originalText = submitButton.innerHTML;
    submitButton.innerHTML = '<span class="material-symbols-outlined animate-spin">refresh</span> Procesando...';
    submitButton.disabled = true;
    
    // Simulate API call
    setTimeout(() => {
        // Generate booking ID
        const bookingId = 'BK-' + Date.now().toString().slice(-6);
        
        // Save booking to localStorage
        const bookings = JSON.parse(localStorage.getItem('labSystemBookings') || '[]');
        const newBooking = {
            ...currentBooking,
            id: bookingId,
            createdAt: new Date().toISOString(),
            status: 'confirmed'
        };
        
        bookings.push(newBooking);
        localStorage.setItem('labSystemBookings', JSON.stringify(bookings));
        
        // Show success message
        showNotification(`¡Reserva confirmada! ID: ${bookingId}`, 'success');
        
        // Reset form
        bookingForm.reset();
        currentBooking = { ...currentBooking, status: 'pending' };
        
        // Restore button
        submitButton.innerHTML = originalText;
        submitButton.disabled = false;
        
        // Redirect to my bookings after delay
        setTimeout(() => {
            window.location.href = 'my-bookings.html';
        }, 2000);
    }, 1500);
}

// Get user bookings
function getUserBookings() {
    const bookings = JSON.parse(localStorage.getItem('labSystemBookings') || '[]');
    return bookings.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
}

// Cancel booking
function cancelBooking(bookingId) {
    const bookings = JSON.parse(localStorage.getItem('labSystemBookings') || '[]');
    const updatedBookings = bookings.map(booking => {
        if (booking.id === bookingId) {
            return { ...booking, status: 'cancelled' };
        }
        return booking;
    });
    
    localStorage.setItem('labSystemBookings', JSON.stringify(updatedBookings));
    showNotification('Reserva cancelada exitosamente', 'success');
    
    // Refresh the page
    setTimeout(() => {
        window.location.reload();
    }, 1000);
}

// Check booking conflicts
function checkBookingConflict(labId, date, startTime, endTime) {
    const bookings = JSON.parse(localStorage.getItem('labSystemBookings') || '[]');
    
    return bookings.some(booking => {
        return booking.labId === labId &&
               booking.date === date &&
               booking.status === 'confirmed' &&
               ((startTime >= booking.startTime && startTime < booking.endTime) ||
                (endTime > booking.startTime && endTime <= booking.endTime) ||
                (startTime <= booking.startTime && endTime >= booking.endTime));
    });
}

// Format booking for display
function formatBookingForDisplay(booking) {
    const statusColors = {
        confirmed: 'bg-primary-container text-on-primary-container',
        pending: 'bg-secondary-container text-on-secondary-container',
        cancelled: 'bg-tertiary-container text-on-tertiary-container'
    };
    
    const statusLabels = {
        confirmed: 'Confirmada',
        pending: 'Pendiente',
        cancelled: 'Cancelada'
    };
    
    return {
        ...booking,
        statusColor: statusColors[booking.status] || statusColors.pending,
        statusLabel: statusLabels[booking.status] || statusLabels.pending,
        formattedDate: formatDate(booking.date),
        formattedTime: `${booking.startTime} - ${booking.endTime}`
    };
}

// Export functions for global access
window.labSystemBooking = {
    submitBooking,
    getUserBookings,
    cancelBooking,
    checkBookingConflict,
    formatBookingForDisplay
};
