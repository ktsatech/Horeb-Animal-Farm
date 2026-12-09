// ========== HEADER SHRINK ON SCROLL ==========
function initHeaderShrink() {
    const header = document.querySelector('header');
    if (!header) return;

    // Throttle scroll event for performance
    let ticking = false;
    
    function checkScroll() {
        if (window.scrollY > 120) {
            header.classList.add('header-scrolled');
        } else if (window.scrollY < 20) {
            header.classList.remove('header-scrolled');
        }
        ticking = false;
    }
    
    window.addEventListener('scroll', function() {
        if (!ticking) {
            requestAnimationFrame(checkScroll);
            ticking = true;
        }
    });
    
    // Run once on load
    checkScroll();
}

// Optional: Footer shrink when near bottom
function initFooterShrink() {
    const footer = document.querySelector('footer');
    if (!footer) return;
    
    window.addEventListener('scroll', function() {
        const scrollPosition = window.scrollY + window.innerHeight;
        const pageHeight = document.documentElement.scrollHeight;
        
        // When within 150px of bottom
        if (scrollPosition > pageHeight - 150) {
            footer.classList.add('footer-scrolled');
        } else {
            footer.classList.remove('footer-scrolled');
        }
    });
}

// Initialize both on DOM load
document.addEventListener('DOMContentLoaded', function() {
    initHeaderShrink();
    // initFooterShrink(); // Uncomment if you want footer shrink too
});