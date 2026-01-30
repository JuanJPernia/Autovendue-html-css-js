/* ============================================
   AUTO VENDUE - JAVASCRIPT
   Funcionalidad interactiva y lógica
   ============================================ */

// ============================================
// DATOS DE VEHÍCULOS (Simulados)
// ============================================

const vehicles = [
    {
        id: 1,
        marca: 'HONDA',
        modelo: 'CR-V',
        tipo: 'SUV',
        precio: 8500,
        año: 2020,
        imagen: 'https://images.unsplash.com/photo-1552519507-da3effff991c?w=400&h=300&fit=crop',
        descripcion: 'SUV compacta en excelente estado'
    },
    {
        id: 2,
        marca: 'FORD',
        modelo: 'F-150',
        tipo: 'PICKUP',
        precio: 12000,
        año: 2019,
        imagen: 'https://images.unsplash.com/photo-1533473359331-35acda7ce3f1?w=400&h=300&fit=crop',
        descripcion: 'Pickup potente y confiable'
    },
    {
        id: 3,
        marca: 'TOYOTA',
        modelo: 'Civic',
        tipo: 'SEDAN',
        precio: 7200,
        año: 2021,
        imagen: 'https://images.unsplash.com/photo-1552519507-da3effff991c?w=400&h=300&fit=crop',
        descripcion: 'Sedán económico y eficiente'
    },
    {
        id: 4,
        marca: 'JEEP',
        modelo: 'Wrangler',
        tipo: 'SUV',
        precio: 15000,
        año: 2022,
        imagen: 'https://images.unsplash.com/photo-1552519507-da3effff991c?w=400&h=300&fit=crop',
        descripcion: 'Jeep Wrangler aventurero'
    },
    {
        id: 5,
        marca: 'ACURA',
        modelo: 'TLX',
        tipo: 'SEDAN',
        precio: 9500,
        año: 2020,
        imagen: 'https://images.unsplash.com/photo-1552519507-da3effff991c?w=400&h=300&fit=crop',
        descripcion: 'Sedán de lujo con tecnología avanzada'
    },
    {
        id: 6,
        marca: 'GMC',
        modelo: 'Sierra',
        tipo: 'PICKUP',
        precio: 13500,
        año: 2021,
        imagen: 'https://images.unsplash.com/photo-1533473359331-35acda7ce3f1?w=400&h=300&fit=crop',
        descripcion: 'Pickup GMC robusta'
    },
    {
        id: 7,
        marca: 'INFINITI',
        modelo: 'QX50',
        tipo: 'SUV',
        precio: 11000,
        año: 2020,
        imagen: 'https://images.unsplash.com/photo-1552519507-da3effff991c?w=400&h=300&fit=crop',
        descripcion: 'SUV de lujo con características premium'
    },
    {
        id: 8,
        marca: 'HONDA',
        modelo: 'Accord',
        tipo: 'SEDAN',
        precio: 6800,
        año: 2019,
        imagen: 'https://images.unsplash.com/photo-1552519507-da3effff991c?w=400&h=300&fit=crop',
        descripcion: 'Sedán confiable y económico'
    }
];

// ============================================
// VARIABLES GLOBALES
// ============================================

let filteredVehicles = [...vehicles];
let currentFilters = {
    price: null,
    type: null,
    make: null
};

// ============================================
// INICIALIZACIÓN
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    initializeEventListeners();
    populateSearchSelects();
});

// ============================================
// EVENT LISTENERS
// ============================================

function initializeEventListeners() {
    // Menu Toggle
    const menuToggle = document.getElementById('menuToggle');
    const navLinks = document.getElementById('navLinks');
    
    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });
    }

    // Cerrar menú al hacer clic en un enlace
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
        });
    });

    // Floating Chat
    const floatingChat = document.getElementById('floatingChat');
    if (floatingChat) {
        floatingChat.addEventListener('click', toggleChat);
    }

    // Chat Input
    const chatInput = document.getElementById('chatInput');
    if (chatInput) {
        chatInput.addEventListener('keypress', handleChatKeypress);
    }
}

// ============================================
// SEARCH FUNCTIONALITY
// ============================================

function populateSearchSelects() {
    const makes = [...new Set(vehicles.map(v => v.marca))];
    const makeSelect = document.getElementById('searchMake');
    
    makes.forEach(make => {
        const option = document.createElement('option');
        option.value = make;
        option.textContent = make;
        makeSelect.appendChild(option);
    });

    // Actualizar modelos cuando cambia la marca
    makeSelect.addEventListener('change', updateModelSelect);
}

function updateModelSelect() {
    const makeSelect = document.getElementById('searchMake');
    const modelSelect = document.getElementById('searchModel');
    const selectedMake = makeSelect.value;

    // Limpiar opciones previas
    modelSelect.innerHTML = '<option value="">Seleccionar</option>';

    if (selectedMake) {
        const models = [...new Set(
            vehicles
                .filter(v => v.marca === selectedMake)
                .map(v => v.modelo)
        )];

        models.forEach(model => {
            const option = document.createElement('option');
            option.value = model;
            option.textContent = model;
            modelSelect.appendChild(option);
        });
    }
}

function handleSearch() {
    const make = document.getElementById('searchMake').value;
    const model = document.getElementById('searchModel').value;
    const minPrice = parseInt(document.getElementById('minPrice').value) || 0;
    const maxPrice = parseInt(document.getElementById('maxPrice').value) || Infinity;

    filteredVehicles = vehicles.filter(v => {
        return (
            (!make || v.marca === make) &&
            (!model || v.modelo === model) &&
            v.precio >= minPrice &&
            v.precio <= maxPrice
        );
    });

    displayResults();
}

// ============================================
// FILTER FUNCTIONALITY
// ============================================

function filterByPrice(maxPrice) {
    currentFilters.price = maxPrice;
    applyFilters();
}

function filterByType(type) {
    currentFilters.type = type;
    applyFilters();
}

function filterByMake(make) {
    currentFilters.make = make;
    applyFilters();
}

function applyFilters() {
    filteredVehicles = vehicles.filter(v => {
        const priceMatch = !currentFilters.price || v.precio <= currentFilters.price;
        const typeMatch = !currentFilters.type || v.tipo === currentFilters.type;
        const makeMatch = !currentFilters.make || v.marca === currentFilters.make;
        
        return priceMatch && typeMatch && makeMatch;
    });

    displayResults();
}

function displayResults() {
    const resultsSection = document.getElementById('results');
    const resultsContainer = document.getElementById('resultsContainer');

    if (filteredVehicles.length === 0) {
        resultsContainer.innerHTML = '<p style="grid-column: 1/-1; text-align: center; padding: 2rem;">No se encontraron vehículos con esos criterios.</p>';
        showToast('No se encontraron vehículos', 'error');
    } else {
        resultsContainer.innerHTML = filteredVehicles.map(vehicle => createVehicleCard(vehicle)).join('');
        showToast(`Se encontraron ${filteredVehicles.length} vehículos`, 'success');
    }

    resultsSection.style.display = 'block';
    resultsSection.scrollIntoView({ behavior: 'smooth' });
}

function createVehicleCard(vehicle) {
    return `
        <div class="vehicle-card">
            <div class="vehicle-image" style="background-image: url('${vehicle.imagen}');"></div>
            <div class="vehicle-info">
                <h3>${vehicle.marca} ${vehicle.modelo}</h3>
                <div class="vehicle-specs">
                    <span>${vehicle.año}</span>
                    <span>•</span>
                    <span>${vehicle.tipo}</span>
                </div>
                <div class="vehicle-price">$${vehicle.precio.toLocaleString()}</div>
                <p class="vehicle-description">${vehicle.descripcion}</p>
                <button class="btn btn-primary" onclick="contactAboutVehicle('${vehicle.marca} ${vehicle.modelo}')">
                    Contactar
                </button>
            </div>
        </div>
    `;
}

function contactAboutVehicle(vehicleName) {
    const messageField = document.getElementById('message');
    messageField.value = `Me interesa el ${vehicleName}. `;
    messageField.focus();
    document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
}

// ============================================
// CONTACT FORM
// ============================================

function handleContactSubmit(event) {
    event.preventDefault();

    const firstName = document.getElementById('firstName').value;
    const lastName = document.getElementById('lastName').value;
    const phone = document.getElementById('phone').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;
    const terms = document.getElementById('terms').checked;

    if (!terms) {
        showToast('Debes aceptar los términos y condiciones', 'error');
        return;
    }

    // Aquí iría la lógica para enviar el formulario a tu backend
    console.log({
        firstName,
        lastName,
        phone,
        email,
        message,
        timestamp: new Date().toISOString()
    });

    showToast('¡Mensaje enviado exitosamente! Nos pondremos en contacto pronto.', 'success');
    event.target.reset();
}

// ============================================
// CHAT FUNCTIONALITY
// ============================================

function toggleChat() {
    const chatWidget = document.getElementById('chatWidget');
    chatWidget.classList.toggle('active');
}

function handleChatKeypress(event) {
    if (event.key === 'Enter') {
        sendChatMessage();
    }
}

function sendChatMessage() {
    const chatInput = document.getElementById('chatInput');
    const message = chatInput.value.trim();

    if (!message) return;

    // Agregar mensaje del usuario
    addChatMessage(message, 'user');
    chatInput.value = '';

    // Simular respuesta del bot
    setTimeout(() => {
        const responses = [
            '¡Gracias por tu mensaje! Un agente se pondrá en contacto contigo pronto.',
            '¿Te interesa algún vehículo en particular? Podemos ayudarte a encontrar el perfecto.',
            'Nuestro horario de atención es de lunes a viernes de 9am a 6pm.',
            '¿Necesitas financiamiento? Tenemos excelentes opciones disponibles.',
            'Puedes visitar nuestro showroom en 7151 Clinton Hwy, Powell, TN 37849'
        ];
        const randomResponse = responses[Math.floor(Math.random() * responses.length)];
        addChatMessage(randomResponse, 'bot');
    }, 500);
}

function addChatMessage(text, sender) {
    const chatMessages = document.getElementById('chatMessages');
    const messageDiv = document.createElement('div');
    messageDiv.className = `chat-message ${sender}`;
    messageDiv.innerHTML = `<p>${escapeHtml(text)}</p>`;
    chatMessages.appendChild(messageDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function escapeHtml(text) {
    const map = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;'
    };
    return text.replace(/[&<>"']/g, m => map[m]);
}

// ============================================
// TOAST NOTIFICATIONS
// ============================================

function showToast(message, type = 'success') {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.className = `toast show ${type}`;

    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// ============================================
// UTILITY FUNCTIONS
// ============================================

// Smooth scroll para navegación
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && document.querySelector(href)) {
            e.preventDefault();
            document.querySelector(href).scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// Animaciones al scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

document.querySelectorAll('.cta-card, .vehicle-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'all 0.6s ease-out';
    observer.observe(el);
});
