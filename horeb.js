// ========== GALLERY JSON DATA ==========
const galleryData = {
    images: [
        { url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTHl02Ves-ug5hYtplqE50-CEEdOSHjdhWw2Fc6f-EPNA&s=10", title: "Large White Pigs", desc: "Large White " },
        { url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSjP6ybIyTOav295uSvarPBNHKisP2OTdx_VLyU2qI9dA&s=10", title: "Flemish Giant", desc: "Gentle giant rabbits" },
        {url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTVLaWF2ti3pPJppogbiR0OMD228Gkv5kDCHdMvpPBkUQ&s=10", title:"layers"},
        { url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQex7W7bLcMEltODy3FnIwQC30bjAEPMF_E06Umc_gi8Q&s=10", title: "Layer Birds", desc: "Premium egg layers" }
    ]
};

// ========== PAGE DEFINITIONS (HOME, GALLERY, ABOUT, EXCLUSIVE, CONTACT) ==========
const pages = {
    home: {
        title: "Home",
        render: () => `
            <section class="hero">
                <div class="container hero-grid">
                    <div class="hero-content">
                        <h1>Pure heritage from <span class="hero-highlight">Nyakabirizi</span> — Horeb Animal Farm</h1>
                        <p>Premium livestock, ethical breeding, and farm-fresh products in the heart of Bushenyi.</p>
                        <a href="#" data-page="contact" class="btn-primary">🐄 Plan your visit →</a>
                        <div class="hero-stats">
                            <div class="stat"><div class="stat-number">200+</div><span>Animals</span></div>
                            <div class="stat"><div class="stat-number">12+</div><span>Years</span></div>
                            <div class="stat"><div class="stat-number">100%</div><span>Local</span></div>
                        </div>
                    </div>
                    <div class="hero-image"></div>
                </div>
            </section>
            <div class="container">
                <h2 class="section-title">Our Specialized Farms</h2>
                <div class="section-sub">Click any card to explore – tap the animal name to feel its presence!</div>
                <div class="farm-cards-grid" id="farmCardsGrid">
                    ${generateFarmCards()}
                </div>
                <h2 class="section-title">Farm highlight</h2>
                <div class="carousel-3d" id="carousel3d">
                    <div class="carousel-container" id="carouselContainer"></div>
                </div>
                <div class="carousel-controls">
                    <button class="carousel-btn" id="prevBtn"><i class="fas fa-chevron-left"></i></button>
                    <button class="carousel-btn" id="nextBtn"><i class="fas fa-chevron-right"></i></button>
                </div>
            </div>
        `
    },
    gallery: {
        title: "Gallery",
        render: () => `
            <div class="container" style="padding: 50px 0;">
                <h2 class="section-title">Farm Gallery 📸</h2>
                <div class="gallery-grid" id="galleryGrid"></div>
            </div>
        `
    },
    about: { title: "About", render: () => `<div class="container"><h2 class="section-title">About Horeb Farm</h2><div class="about-highlight"><p>Family-owned since 2012...</p></div></div>` },
    exclusive: { title: "Exclusive Services", render: () => `<div class="container"><h2 class="section-title">Exclusive Services</h2><div class="exclusive-grid">...</div></div>` },
    contact: { title: "Contact", render: () => `<div class="container"><h2 class="section-title">Contact Us</h2><div class="contact-wrapper">...</div></div>` }
};

// Helper: generate farm cards with name trigger for "presence"
function generateFarmCards() {
    const farms = [
        { id: "rabbit", name: "Flemish Giant Rabbits", icon: "🐇", color: "rabbit-bg", desc: "World's largest rabbit breed" },
        { id: "poultry", name: "Layer Birds", icon: "🐔", color: "poultry-bg", desc: "Premium egg layers" },
        { id: "pig", name: "Large White Pigs", icon: "🐖", color: "pig-bg", desc: "Fast growth, premium meat" },
        { id: "veterinary_Team", name: "Meet the Vet team", icon: "", color: "", desc: "For Health Assistance" }
    ];
    return farms.map(f => `
        <div class="farm-card" data-farm="${f.id}">
            <div class="farm-card-img ${f.color}"><i class="fas ${f.icon === '🐇' ? 'fa-rabbit' : f.icon === '🐔' ? 'fa-drumstick-bite' : f.icon === '🐖' ? 'fa-piggy-bank' : f.icon === '🐄' ? 'fa-cow' : 'fa-goat'}"></i></div>
            <div class="farm-card-content">
                <h3><span class="animal-name-trigger" data-farm="${f.id}">${f.name}</span></h3>
                <p>${f.desc}</p>
                <span class="exclusive-badge">Explore →</span>
            </div>
        </div>
    `).join('');
}

// Animal detail page with 40vh hero image
function renderAnimalPage(animalId) {
    const animals = {
        rabbit: { name: "Flemish Giant Rabbits", heroImg: "", desc: "Gentle giants, perfect for meat and breeding.", features: ["Pure Flemish Giant", "4-8 kg adult weight", "Docile temperament"] },
        poultry: { name: "Layer Birds", heroImg: "", desc: "High egg production", features: ["ISA Brown", "300+ eggs/Day", "Vaccinated"] },
        pig: { name: "Large White Pigs", heroImg: "", desc: "Fast growth, superior meat.", features: ["Pure Large White", "High fertility", "Excellent feed conversion"] },
        veterinary_Team: { name: "Meet the Vet team", heroImg: "", desc: "For Health Assistance", features: ["health services", "medic support"] }
    };
    const a = animals[animalId];
    if (!a) return "<div>Not found</div>";
    return `
        <div class="animal-hero" style="background-image: linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.5)), url('${a.heroImg}');">
            <h1>${a.name}</h1>
        </div>
        <div class="container" style="padding: 2rem 0;">
            <div class="card-border-draw"><p>${a.desc}</p><ul>${a.features.map(f => `<li>✓ ${f}</li>`).join('')}</ul></div>
            <a href="#" data-page="home" class="btn-outline" style="margin-top: 2rem;">← Back Home</a>
        </div>
    `;
}

// 3D Carousel logic
// 3D Carousel logic with auto-rotate
let currentAngle = 0;
let carouselInterval = null;

function init3DCarousel() {
    const container = document.getElementById('carouselContainer');
    if (!container) return;
    
    const images = galleryData.images.slice(0, 6);
    const angleStep = 360 / images.length;
    container.innerHTML = '';
    
    images.forEach((img, i) => {
        const div = document.createElement('div');
        div.className = 'carousel-item';
        div.style.backgroundImage = `url('${img.url}')`;
        div.style.transform = `rotateY(${i * angleStep}deg) translateZ(280px)`;
        container.appendChild(div);
    });
    
    function rotate() {
        container.style.transform = `rotateY(${currentAngle}deg)`;
    }
    
    // Auto-rotate every 3 seconds
    function startAutoRotate() {
        if (carouselInterval) clearInterval(carouselInterval);
        carouselInterval = setInterval(() => {
            currentAngle += angleStep;
            rotate();
        }, 3000);
    }
    
    // Stop auto-rotate temporarily when user interacts, then restart
    function resetAutoRotate() {
        if (carouselInterval) {
            clearInterval(carouselInterval);
            startAutoRotate();
        }
    }
    
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    
    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            currentAngle -= angleStep;
            rotate();
            resetAutoRotate();
        });
    }
    
    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            currentAngle += angleStep;
            rotate();
            resetAutoRotate();
        });
    }
    
    // Start auto-rotation
    startAutoRotate();
    rotate();
}

// Dark mode toggle
function initTheme() {
    const saved = localStorage.getItem('theme');
    if (saved === 'dark') document.body.classList.add('dark');
    document.getElementById('themeToggle')?.addEventListener('click', () => {
        document.body.classList.toggle('dark');
        localStorage.setItem('theme', document.body.classList.contains('dark') ? 'dark' : 'light');
    });
}

// Render page and attach all interactions
function renderPage(pageId) {
    const container = document.getElementById('page-container');
    if (!pages[pageId]) pageId = 'home';
    container.innerHTML = pages[pageId].render();
    document.title = `Horeb Farm | ${pages[pageId].title}`;
    if (pageId === 'home') {
        init3DCarousel();
        attachFarmCardEvents();
        attachNamePresenceEvents();
    } else if (pageId === 'gallery') {
        const grid = document.getElementById('galleryGrid');
        if (grid) {
            grid.innerHTML = galleryData.images.map(img => `
                <div class="card-border-draw"><div class="gallery-img" style="background-image: url('${img.url}');"></div><h3>${img.title}</h3><p>${img.desc}</p></div>
            `).join('');
        }
    }
    attachLinkListeners();
}

function attachFarmCardEvents() {
    document.querySelectorAll('.farm-card').forEach(card => {
        card.addEventListener('click', (e) => {
            if (e.target.classList.contains('animal-name-trigger')) return;
            const farmId = card.getAttribute('data-farm');
            if (farmId) {
                const container = document.getElementById('page-container');
                container.innerHTML = renderAnimalPage(farmId);
                attachLinkListeners();
                window.scrollTo(0,0);
            }
        });
    });
}

function attachNamePresenceEvents() {
    document.querySelectorAll('.animal-name-trigger').forEach(trigger => {
        trigger.addEventListener('click', (e) => {
            e.stopPropagation();
            const card = trigger.closest('.farm-card');
            card.classList.add('presence-effect');
            setTimeout(() => card.classList.remove('presence-effect'), 600);
        });
    });
}

function attachLinkListeners() {
    document.querySelectorAll('[data-page]').forEach(link => {
        link.removeEventListener('click', link._listener);
        const listener = (e) => {
            e.preventDefault();
            const page = link.getAttribute('data-page');
            if (page && pages[page]) {
                renderPage(page);
                window.location.hash = page;
            }
        };
        link._listener = listener;
        link.addEventListener('click', listener);
    });
}

window.addEventListener('load', () => {
    initTheme();
    renderPage(window.location.hash.slice(1) || 'home');
});
window.addEventListener('hashchange', () => renderPage(window.location.hash.slice(1) || 'home'));