

// Car details modal
function showCarDetails(name, price, specs) {
    alert(`${name}\nPrice: ${price}\nSpecs: ${specs}\n\nFeature: Detailed car view coming soon!`);
}

// Login form handling
function handleLogin(event) {
    event.preventDefault();
    
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const btn = document.getElementById('login-btn');
    
    // Clear previous errors
    document.getElementById('email-error').textContent = '';
    document.getElementById('password-error').textContent = '';
    
    // Validation
    let hasError = false;
    
    if (!email.includes('@') || !email.includes('.com')) {
        document.getElementById('email-error').textContent = 'Email must contain @ and .com';
        hasError = true;
    }
    
    if (password.length < 8) {
        document.getElementById('password-error').textContent = 'Password must be at least 8 characters';
        hasError = true;
    }
    
    if (hasError) return;
    
    // Simulate login
    btn.textContent = 'SIGNING IN...';
    btn.disabled = true;
    
    setTimeout(() => {
        alert(`Login Successful!\n\nWelcome back! Logged in as ${email}`);
        document.getElementById('login-form').reset();
        btn.textContent = 'SIGN IN';
        btn.disabled = false;
    }, 1500);
}

function createParticles() {
    // Placeholder for future particle effects
}

// Scroll animation for Porsche section
function initScrollAnimations() {
    const porscheSection = document.getElementById('porsche-section');
    const porscheText = document.getElementById('porsche-text');
    const porscheCar = document.getElementById('porsche-car');
    
    if (!porscheSection || !porscheText || !porscheCar) return;
    
    // Track if animation has already been triggered
    let animationTriggered = false;
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !animationTriggered) {
                // Trigger animation only once
                animationTriggered = true;
                
                // Staggered animations with smooth timing
                // Car slides in from left first
                setTimeout(() => {
                    porscheCar.classList.add('animate');
                }, 100);
                
                // Text slides in from right shortly after
                setTimeout(() => {
                    porscheText.classList.add('animate');
                }, 400);
                
                // Stop observing after animation is triggered
                observer.disconnect();
            }
        });
    }, {
        threshold: 0.2, // Trigger when 20% of the section is visible
        rootMargin: '0px 0px -80px 0px' // Trigger slightly before section comes into view
    });
    
    observer.observe(porscheSection);
}

// Filter functionality for models page
function initializeFilters() {
    const searchInput = document.getElementById('search-input');
    const brandFilter = document.getElementById('brand-filter');
    const priceFilter = document.getElementById('price-filter');
    
    if (!searchInput || !brandFilter || !priceFilter) return;
    
    // Add event listeners for real-time filtering
    searchInput.addEventListener('input', applyFilters);
    brandFilter.addEventListener('change', applyFilters);
    priceFilter.addEventListener('change', applyFilters);
}

function applyFilters() {
    const searchTerm = document.getElementById('search-input').value.toLowerCase();
    const selectedBrand = document.getElementById('brand-filter').value;
    const selectedPrice = document.getElementById('price-filter').value;
    
    const carCards = document.querySelectorAll('.car-card');
    let visibleCount = 0;
    
    carCards.forEach(card => {
        const carName = card.dataset.name.toLowerCase();
        const carBrand = card.dataset.brand;
        const carPrice = parseInt(card.dataset.price);
        
        let isVisible = true;
        
        // Search filter
        if (searchTerm && !carName.includes(searchTerm)) {
            isVisible = false;
        }
        
        // Brand filter
        if (selectedBrand !== 'all' && carBrand !== selectedBrand) {
            isVisible = false;
        }
        
        // Price filter
        if (selectedPrice !== 'all') {
            const [minPrice, maxPrice] = selectedPrice.split('-').map(p => parseInt(p));
            if (maxPrice && (carPrice < minPrice || carPrice > maxPrice)) {
                isVisible = false;
            } else if (!maxPrice && carPrice < minPrice) {
                isVisible = false;
            }
        }
        
        // Show/hide card
        if (isVisible) {
            card.classList.remove('hidden');
            visibleCount++;
        } else {
            card.classList.add('hidden');
        }
    });
    
    // Show no results message if needed
    showNoResultsMessage(visibleCount);
}

function showNoResultsMessage(count) {
    const modelsGrid = document.getElementById('models-grid');
    let noResultsMsg = document.querySelector('.no-results');
    
    if (count === 0) {
        if (!noResultsMsg) {
            noResultsMsg = document.createElement('div');
            noResultsMsg.className = 'no-results';
            noResultsMsg.innerHTML = `
                <h3>No cars found</h3>
                <p>Try adjusting your search criteria or clear all filters.</p>
            `;
            modelsGrid.appendChild(noResultsMsg);
        }
        noResultsMsg.style.display = 'block';
    } else {
        if (noResultsMsg) {
            noResultsMsg.style.display = 'none';
        }
    }
}

function clearAllFilters() {
    document.getElementById('search-input').value = '';
    document.getElementById('brand-filter').value = 'all';
    document.getElementById('price-filter').value = 'all';
    applyFilters();
}


// Initialize on page load
window.addEventListener('load', () => {
    createParticles();
    initScrollAnimations();
    initializeFilters();
});

// Also initialize scroll animations when returning to home page
function showPage(pageId) {
    document.querySelectorAll('.page').forEach(page => {
        page.classList.add('hidden');
    });
    
    document.getElementById(pageId + '-page').classList.remove('hidden');
    
    // Hide navigation bar for 3D models page, show for others
    const navContainer = document.querySelector('.nav-container');
    if (pageId === '3d-models') {
        navContainer.classList.add('hidden-nav');
    } else {
        navContainer.classList.remove('hidden-nav');
    }
    
    document.querySelectorAll('.nav-button').forEach(btn => {
        btn.classList.remove('active');
    });
    if (event && event.target) {
        event.target.classList.add('active');
    }
    
    if (pageId === 'home') {
        createParticles();
        setTimeout(initScrollAnimations, 100);
    } else if (pageId === 'models') {
        setTimeout(initializeFilters, 100);
    } else if (pageId === '3d-models') {
        setTimeout(init3DViewer, 200);
    }
}

// Main 3D Interface Functions - NEW
let currentModelIndex3D = 0;
let currentColor3D = 'original';

// Updated car models with optimized camera distances for best visibility
const carModelsMain = [
    {
        name: "BMW M4",
        description: "ADRO Bodykit Edition",
        model: "3d models/bmw_m4_adro_bodykit.glb",
        cameraDistance: "4.5m"
    },
    {
        name: "BMW M8",
        description: "Competition Widebody",
        model: "3d models/bmw_m8_competition_widebody.glb", 
        cameraDistance: "5m"
    },
    {
        name: "Porsche 911 GT3",
        description: "Track-Focused Beast",
        model: "3d models/porsche_911_gt3.glb",
        cameraDistance: "0.05m"
    },
    {
        name: "Porsche GT3 Touring",
        description: "992 Edition",
        model: "3d models/2022_porsche_911_gt3_touring_992.glb",
        cameraDistance: "0.05m"
    },
    {
        name: "Toyota GR Supra",
        description: "Legendary Sports Car", 
        model: "3d models/toyota_gr_supra.glb",
        cameraDistance: "5.5m"
    },
    {
        name: "Pagani Imola",
        description: "Hypercar Excellence",
        model: "3d models/2021_pagani_imola.glb",
        cameraDistance: "0.05m"
    }
];

const colorFiltersMain = {
    'original': 'none',
    'red': 'hue-rotate(0deg) saturate(1.8) brightness(1.1) contrast(1.1)',
    'blue': 'hue-rotate(240deg) saturate(1.5) brightness(1.0) contrast(1.1)',
    'white': 'brightness(1.8) saturate(0.3) contrast(0.9)',
    'black': 'brightness(0.4) saturate(1.2) contrast(1.3)',
    'silver': 'brightness(1.3) saturate(0.5) contrast(1.0) hue-rotate(200deg)',
    'gold': 'hue-rotate(45deg) saturate(1.6) brightness(1.3) contrast(1.1)',
    'green': 'hue-rotate(120deg) saturate(1.4) brightness(0.9) contrast(1.1)'
};

function loadModel3D() {
    const modelViewer = document.getElementById('premium-car-model');
    const loading = document.getElementById('loading3D');
    const modelStatus = document.getElementById('model-status-main');
    
    if (!modelViewer) return;
    
    const model = carModelsMain[currentModelIndex3D];
    
    if (loading) loading.style.display = 'block';
    if (modelStatus) modelStatus.textContent = 'Loading...';
    
    const carName = document.getElementById('current-car-name');
    const carDesc = document.getElementById('current-car-desc');
    const modelCounter = document.getElementById('model-counter-main');
    
    if (carName) carName.textContent = model.name;
    if (carDesc) carDesc.textContent = model.description;
    if (modelCounter) modelCounter.textContent = `${currentModelIndex3D + 1} of ${carModelsMain.length}`;
    
    modelViewer.src = model.model;
    modelViewer.cameraOrbit = `0deg 75deg ${model.cameraDistance}`;
}

function nextModel3D() {
    currentModelIndex3D = (currentModelIndex3D + 1) % carModelsMain.length;
    loadModel3D();
}

function previousModel3D() {
    currentModelIndex3D = (currentModelIndex3D - 1 + carModelsMain.length) % carModelsMain.length;
    loadModel3D();
}

function toggleColorPicker3D() {
    const dropdown = document.getElementById('colorDropdown3D');
    if (dropdown) {
        dropdown.classList.toggle('show');
    }
}

function changeColor3D(color) {
    const modelViewer = document.getElementById('premium-car-model');
    if (!modelViewer) return;
    
    currentColor3D = color;
    modelViewer.style.filter = colorFiltersMain[color];
    
    document.querySelectorAll('.color-option-main').forEach(opt => opt.classList.remove('active'));
    const activeOption = document.querySelector(`.color-option-main.color-${color}`);
    if (activeOption) activeOption.classList.add('active');
    
    const dropdown = document.getElementById('colorDropdown3D');
    if (dropdown) dropdown.classList.remove('show');
}

function init3DViewer() {
    const modelViewer = document.getElementById('premium-car-model');
    if (!modelViewer) return;
    
    currentModelIndex3D = 0;
    currentColor3D = 'original';
    loadModel3D();
    
    modelViewer.addEventListener('load', () => {
        const model = carModelsMain[currentModelIndex3D];
        const loading = document.getElementById('loading3D');
        const modelStatus = document.getElementById('model-status-main');
        
        if (loading) loading.style.display = 'none';
        if (modelStatus) modelStatus.textContent = 'Loaded';
        
        setTimeout(() => {
            modelViewer.cameraOrbit = `0deg 75deg ${model.cameraDistance}`;
            modelViewer.style.filter = colorFiltersMain[currentColor3D];
        }, 200);
    });
    
    modelViewer.addEventListener('error', (e) => {
        const loading = document.getElementById('loading3D');
        const modelStatus = document.getElementById('model-status-main');
        
        if (loading) loading.style.display = 'none';
        if (modelStatus) modelStatus.textContent = 'Failed to load';
        console.error('Model loading failed:', e);
    });
}
