// Wait for DOM to load
document.addEventListener('DOMContentLoaded', () => {
    loadGalleryData();
    attachFilterEvents();
});

let currentImages = []; // store all images after fetch

// Fetch images from external JSON file
function loadGalleryData() {
    fetch('images.json')
        .then(response => {
            if (!response.ok) throw new Error('Failed to load images.json');
            return response.json();
        })
        .then(data => {
            currentImages = data.images;
            renderGallery('all');
        })
        .catch(error => {
            console.error('Error loading JSON:', error);
            const grid = document.getElementById('galleryGrid');
            if (grid) {
                grid.innerHTML = `<div class="no-results">⚠️ Could not load images. Please make sure images.json exists in the same folder.</div>`;
            }
        });
}

// Render gallery based on selected filter
function renderGallery(filter) {
    const grid = document.getElementById('galleryGrid');
    if (!grid) return;

    let filteredImages = currentImages;
    if (filter !== "all") {
        filteredImages = currentImages.filter(img => img.category === filter);
    }

    if (filteredImages.length === 0) {
        grid.innerHTML = `<div class="no-results">No images found for this category 😢</div>`;
        return;
    }

    grid.innerHTML = filteredImages.map(img => `
        <div class="gallery-card">
            <div class="card-img-wrapper">
                <div class="gallery-img" style="background-image: url('${img.url}');"></div>
            </div>
            <div class="card-info">
                <h3>${escapeHtml(img.title)}</h3>
                <p>${escapeHtml(img.description)}</p>
                <span class="category-badge">
                    ${img.category === 'rabbit' ? '🐇 Rabbit' : img.category === 'layer' ? '🐔 Layer Hen' : '🐖 Pig'}
                </span>
            </div>
        </div>
    `).join('');
}

// Simple XSS protection
function escapeHtml(str) {
    return str.replace(/[&<>]/g, function(m) {
        if (m === '&') return '&amp;';
        if (m === '<') return '&lt;';
        if (m === '>') return '&gt;';
        return m;
    });
}

// Attach filter button events
function attachFilterEvents() {
    const buttons = document.querySelectorAll('.filter-btn');
    buttons.forEach(btn => {
        btn.addEventListener('click', () => {
            const filter = btn.getAttribute('data-filter');
            renderGallery(filter);
            
            // Update active class
            buttons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
        });
    });
}