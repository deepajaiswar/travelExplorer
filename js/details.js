/**
 * Place Explorer - Details Script
 * Handles rendering of individual place details
 */

// DOM Elements
const detailsCard = document.getElementById('details-card');
const errorState = document.getElementById('error-state');

/**
 * Escapes HTML special characters to prevent XSS
 */
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

/**
 * Renders the place details
 */
function renderDetails(place) {
    detailsCard.innerHTML = `
        <header class="details-header">
            <div class="details-meta">
                <span class="place-category ${place.category}">${place.category}</span>
                <div class="place-rating">
                    <span class="rating-star">★</span>
                    <span>${place.rating.toFixed(1)}</span>
                </div>
            </div>
            <h1 class="details-name">${escapeHtml(place.name)}</h1>
        </header>
        <div class="details-body">
            <section>
                <h2 class="details-section-title">About</h2>
                <p class="details-description">${escapeHtml(place.description)}</p>
            </section>
        </div>
    `;
    
    // Update page title
    document.title = `${place.name} - Place Explorer`;
}

/**
 * Shows error state when place is not found
 */
function showError() {
    detailsCard.style.display = 'none';
    errorState.classList.add('visible');
}

/**
 * Initialize page
 */
function init() {
    const storedPlace = localStorage.getItem('selectedPlace');
    
    if (!storedPlace) {
        showError();
        return;
    }
    
    try {
        const place = JSON.parse(storedPlace);
        
        if (!place || !place.name) {
            showError();
            return;
        }
        
        renderDetails(place);
    } catch (e) {
        showError();
    }
}

// Run initialization
init();
