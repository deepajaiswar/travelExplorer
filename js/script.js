/**
 * Place Explorer - Main Script
 * Handles search, filtering, and card rendering for the index page
 */

const placesData = [
	{
		id: 1,
		name: "The Golden Fork",
		category: "food",
		rating: 4.8,
		description: "An upscale dining experience featuring seasonal farm-to-table cuisine. The rotating menu showcases locally sourced ingredients prepared with modern French techniques. The intimate atmosphere and attentive service make it perfect for special occasions."
	},
	{
		id: 2,
		name: "Nomad's Rest Cafe",
		category: "cafe",
		rating: 4.6,
		description: "A cozy neighborhood cafe with exposed brick walls and vintage furniture. Known for exceptional single-origin pour-overs and house-made pastries. The quiet ambiance makes it ideal for remote work or catching up with friends."
	},
	{
		id: 3,
		name: "Kyoto Gardens",
		category: "travel",
		rating: 4.9,
		description: "Serene traditional Japanese gardens featuring meticulously maintained zen rock gardens, koi ponds, and seasonal cherry blossoms. Walking paths wind through bamboo groves and past ancient temples. A peaceful escape from urban life."
	},
	{
		id: 4,
		name: "Spice Route Kitchen",
		category: "food",
		rating: 4.5,
		description: "Authentic South Asian cuisine prepared with traditional spices imported directly from Kerala. The menu spans regional specialties from across the subcontinent. Vegetarian options are extensive and flavorful."
	},
	{
		id: 5,
		name: "Brew & Leaf",
		category: "cafe",
		rating: 4.7,
		description: "Specialty coffee roasters and premium loose-leaf tea purveyors. The minimalist Scandinavian interior creates a calm environment. Regular cupping sessions and brewing workshops for enthusiasts."
	},
	{
		id: 6,
		name: "Amalfi Coast Trail",
		category: "travel",
		rating: 4.8,
		description: "A stunning coastal hiking path connecting picturesque Italian villages perched on dramatic cliffs. The route offers panoramic Mediterranean views, hidden coves, and terraced lemon groves. Best experienced in spring or fall."
	},
	{
		id: 7,
		name: "Ember & Ash",
		category: "food",
		rating: 4.4,
		description: "Wood-fired cooking at its finest, from slow-smoked meats to charred vegetables and flame-kissed desserts. The open kitchen centers around a custom-built hearth. Craft cocktails feature smoke-infused spirits."
	},
	{
		id: 8,
		name: "Chapter One Books & Coffee",
		category: "cafe",
		rating: 4.5,
		description: "An independent bookshop combined with a thoughtfully curated coffee bar. Browse shelves of fiction and poetry while sipping expertly crafted espresso. Regular author readings and book club meetings."
	},
	{
		id: 9,
		name: "Northern Lights Base Camp",
		category: "travel",
		rating: 4.9,
		description: "Remote wilderness lodges in Finnish Lapland offering prime aurora viewing. Glass-roofed cabins let you watch the lights from bed. Daytime activities include husky sledding, ice fishing, and sauna experiences."
	},
	{
		id: 10,
		name: "Mariscos Del Mar",
		category: "food",
		rating: 4.6,
		description: "Fresh seafood prepared in the Baja California tradition. The daily catch is displayed on ice for diners to select. Ceviche, fish tacos, and grilled whole fish are standouts. Casual beachside atmosphere."
	},
	{
		id: 11,
		name: "The Typing Room",
		category: "cafe",
		rating: 4.3,
		description: "A writer-focused workspace cafe with private nooks and communal tables. Strong coffee, ambient music, and a no-phone policy create focused energy. Memberships include locker storage and printing access."
	},
	{
		id: 12,
		name: "Patagonia Glacier Trek",
		category: "travel",
		rating: 4.7,
		description: "Multi-day guided expeditions across the stunning ice fields of southern Argentina. Walk on ancient glaciers, camp beneath granite spires, and witness calving icebergs. Challenging terrain rewards with unforgettable vistas."
	}
];

// DOM Elements
const searchInput = document.getElementById('search-input');
const categoryFilters = document.getElementById('category-filters');
const placesGrid = document.getElementById('places-grid');
const resultsCount = document.getElementById('results-count');
const emptyState = document.getElementById('empty-state');

// State
let activeCategory = 'all';
let searchQuery = '';

/**
 * Creates HTML for a single place card
 */
function createPlaceCard(place) {
	const card = document.createElement('article');
	card.className = 'place-card';
	card.setAttribute('role', 'button');
	card.setAttribute('tabindex', '0');
	card.setAttribute('aria-label', `View details for ${place.name}`);
	
	card.innerHTML = `
		<div class="place-card-header">
			<h2 class="place-name">${escapeHtml(place.name)}</h2>
			<div class="place-rating">
				<span class="rating-star">★</span>
				<span>${place.rating.toFixed(1)}</span>
			</div>
		</div>
		<span class="place-category ${place.category}">${place.category}</span>
		<p class="place-preview">${escapeHtml(place.description)}</p>
	`;
	
	// Navigation handlers
	const navigateToDetails = () => {
		localStorage.setItem('selectedPlace', JSON.stringify(place));
		window.location.href = 'details.html';
	};
	
	card.addEventListener('click', navigateToDetails);
	card.addEventListener('keydown', (e) => {
		if (e.key === 'Enter' || e.key === ' ') {
			e.preventDefault();
			navigateToDetails();
		}
	});
	
	return card;
}

/**
 * Escapes HTML special characters to prevent XSS
 */
function escapeHtml(text) {
	const div = document.createElement('div');
	div.textContent = text;
	return div.innerHTML;
}

/**
 * Filters places based on current search query and category
 */
function getFilteredPlaces() {
	return placesData.filter(place => {
		const matchesCategory = activeCategory === 'all' || place.category === activeCategory;
		const matchesSearch = place.name.toLowerCase().includes(searchQuery.toLowerCase());
		return matchesCategory && matchesSearch;
	});
}

/**
 * Renders the places grid with current filters applied
 */
function renderPlaces() {
	const filtered = getFilteredPlaces();
	
	// Clear grid
	placesGrid.innerHTML = '';
	
	// Update results count
	const countText = filtered.length === 1 ? '1 place' : `${filtered.length} places`;
	resultsCount.textContent = countText;
	
	// Toggle empty state
	if (filtered.length === 0) {
		emptyState.classList.add('visible');
		placesGrid.style.display = 'none';
	} else {
		emptyState.classList.remove('visible');
		placesGrid.style.display = 'grid';
		
		filtered.forEach(place => {
			placesGrid.appendChild(createPlaceCard(place));
		});
	}
}

/**
 * Handles category filter button clicks
 */
function handleCategoryClick(e) {
	const button = e.target.closest('.filter-btn');
	if (!button) return;
	
	// Update active state
	categoryFilters.querySelectorAll('.filter-btn').forEach(btn => {
		btn.classList.remove('active');
	});
	button.classList.add('active');
	
	// Update filter and re-render
	activeCategory = button.dataset.category;
	renderPlaces();
}

/**
 * Handles search input with debouncing
 */
function handleSearchInput(e) {
	searchQuery = e.target.value.trim();
	renderPlaces();
}

/**
 * Debounce utility function
 */
function debounce(func, wait) {
	let timeout;
	return function executedFunction(...args) {
		const later = () => {
			clearTimeout(timeout);
			func(...args);
		};
		clearTimeout(timeout);
		timeout = setTimeout(later, wait);
	};
}

// Event Listeners
categoryFilters.addEventListener('click', handleCategoryClick);
searchInput.addEventListener('input', debounce(handleSearchInput, 200));

// Initial render
renderPlaces();
