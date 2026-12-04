// Wait for DOM to load
document.addEventListener('DOMContentLoaded', function() {
    initContactForm();
    initFaqAccordion();
    initSmoothScroll();
    initFarmInterestPrefill();
});

// Contact Form Handler with FormSubmit integration
function initContactForm() {
    const form = document.getElementById('contactForm');
    if (!form) {
        console.error('Contact form not found');
        return;
    }

    // Remove any existing submit listeners to avoid duplicates
    form.removeEventListener('submit', form._submitHandler);
    
    // Create the submit handler
    const submitHandler = function(e) {
        e.preventDefault();
        
        // Get form values
        const fullName = document.getElementById('fullName').value.trim();
        const email = document.getElementById('email').value.trim();
        const phone = document.getElementById('phone').value.trim();
        const subject = document.getElementById('subject').value;
        const message = document.getElementById('message').value.trim();
        const feedbackDiv = document.getElementById('formFeedback');
        
        // Validation
        if (!fullName || !email || !subject || !message) {
            showFeedback('Please fill in all required fields (*)', 'error');
            return;
        }
        
        if (!isValidEmail(email)) {
            showFeedback('Please enter a valid email address', 'error');
            return;
        }
        
        // Show loading state
        const submitBtn = form.querySelector('.submit-btn');
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
        submitBtn.disabled = true;
        
        // Show sending message
        showFeedback('📤 Sending your message...', 'info');
        
        // Prepare form data for FormSubmit
        const formData = new FormData();
        formData.append('name', fullName);
        formData.append('email', email);
        formData.append('phone', phone);
        formData.append('subject', subject);
        formData.append('message', message);
        formData.append('_subject', '📬 New Inquiry from Horeb Farm Website');
        formData.append('_captcha', 'false');
        formData.append('_template', 'table');
        
        // Send to FormSubmit
        fetch('https://formsubmit.co/ajax/horebanimalfarm@gmail.com', {
            method: 'POST',
            body: formData
        })
        .then(response => {
            if (response.ok) {
                showFeedback('✅ Thank you ' + fullName + '! Your message has been sent successfully. We\'ll get back to you within 24 hours.', 'success');
                form.reset();
                
                // Clear any stored farm interest
                localStorage.removeItem('selectedFarm');
            } else {
                throw new Error('Network response was not ok');
            }
        })
        .catch(error => {
            console.error('Error:', error);
            showFeedback('❌ Oops! Something went wrong. Please try again or call us directly at +256 760478737.', 'error');
        })
        .finally(() => {
            // Reset button state
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
            
            // Clear feedback after 5 seconds on success
            setTimeout(function() {
                const currentFeedback = document.getElementById('formFeedback');
                if (currentFeedback && currentFeedback.classList.contains('success')) {
                    currentFeedback.innerHTML = '';
                    currentFeedback.className = 'form-feedback';
                }
            }, 5000);
        });
    };
    
    // Store the handler and add event listener
    form._submitHandler = submitHandler;
    form.addEventListener('submit', submitHandler);
}

// Alternative: Traditional form submission (page reloads)
// Uncomment this version if you prefer page reload instead of AJAX
/*
function initContactFormTraditional() {
    const form = document.getElementById('contactForm');
    if (!form) return;
    
    // Set the reply-to email dynamically
    const emailInput = document.getElementById('email');
    const replytoInput = document.getElementById('replytoEmail');
    
    if (emailInput && replytoInput) {
        emailInput.addEventListener('input', function() {
            replytoInput.value = this.value;
        });
        if (replytoInput) replytoInput.value = emailInput.value;
    }
    
    form.addEventListener('submit', function(e) {
        const submitBtn = this.querySelector('.submit-btn');
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
        submitBtn.disabled = true;
        // Form will submit naturally to FormSubmit
    });
}
*/

// Email validation helper
function isValidEmail(email) {
    var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Show feedback message
function showFeedback(message, type) {
    var feedbackDiv = document.getElementById('formFeedback');
    if (!feedbackDiv) return;
    
    feedbackDiv.innerHTML = message;
    feedbackDiv.className = 'form-feedback ' + type;
    
    // Auto-hide info messages after 3 seconds
    if (type === 'info') {
        setTimeout(function() {
            if (feedbackDiv.innerHTML === message) {
                feedbackDiv.innerHTML = '';
                feedbackDiv.className = 'form-feedback';
            }
        }, 3000);
    }
}

// FAQ Accordion Functionality
function initFaqAccordion() {
    var faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(function(item) {
        var question = item.querySelector('.faq-question');
        
        // Remove existing listener to avoid duplicates
        question.removeEventListener('click', question._clickHandler);
        
        const clickHandler = function() {
            item.classList.toggle('active');
        };
        
        question._clickHandler = clickHandler;
        question.addEventListener('click', clickHandler);
    });
}

// Smooth scroll for anchor links
function initSmoothScroll() {
    var anchors = document.querySelectorAll('a[href^="#"]');
    
    anchors.forEach(function(anchor) {
        anchor.removeEventListener('click', anchor._scrollHandler);
        
        const scrollHandler = function(e) {
            var targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            var target = document.querySelector(targetId);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        };
        
        anchor._scrollHandler = scrollHandler;
        anchor.addEventListener('click', scrollHandler);
    });
}

// Pre-fill form if coming from farm card (from horeb.js)
function initFarmInterestPrefill() {
    const selectedFarm = localStorage.getItem('selectedFarm');
    if (selectedFarm) {
        const messageBox = document.getElementById('message');
        const subjectSelect = document.getElementById('subject');
        const fullNameInput = document.getElementById('fullName');
        
        const farmMessages = {
            'rabbit': "I'm very interested in your Flemish Giant Rabbits. Please send me more information about pricing, availability, and breeding options.\n\nI would like to know:\n- Current prices for breeding stock\n- Availability of weaned rabbits\n- Care and feeding requirements",
            
            'poultry': "I'm interested in your Layer Hens. Please share details about pricing, egg production rates, and availability.\n\nI would like to know:\n- Price per hen\n- Expected egg production per week\n- Vaccination status",
            
            'pig': "I'm interested in your Large White Pigs. Please share information about pricing, growth rates, and breeding stock availability.\n\nI would like to know:\n- Price for weaners and growers\n- Average daily weight gain\n- Feed conversion ratio",
            
            'cattle': "I'm interested in your Ankole and Friesian cattle. Please send me more information about your dairy and beef options.\n\nI would like to know:\n- Available breeds and prices\n- Milk production estimates\n- Health and vaccination records",
            
            'goat': "I'm interested in your Boer Goats. Please share pricing and availability information.\n\nI would like to know:\n- Price for breeding stock\n- Weight at maturity\n- Disease resistance information"
        };
        
        const farmSubjects = {
            'rabbit': 'Livestock Purchase',
            'poultry': 'Livestock Purchase',
            'pig': 'Livestock Purchase',
            'cattle': 'Livestock Purchase',
            'goat': 'Livestock Purchase'
        };
        
        if (messageBox && farmMessages[selectedFarm]) {
            messageBox.value = farmMessages[selectedFarm];
            
            // Auto-select subject based on farm type
            if (subjectSelect && farmSubjects[selectedFarm]) {
                subjectSelect.value = farmSubjects[selectedFarm];
            }
            
            // Highlight the message box to draw attention
            messageBox.style.borderColor = '#b85c1a';
            messageBox.style.boxShadow = '0 0 0 3px rgba(184,92,26,0.2)';
            messageBox.style.transition = 'all 0.3s ease';
            
            // Scroll to message box
            setTimeout(function() {
                messageBox.scrollIntoView({
                    behavior: 'smooth',
                    block: 'center'
                });
            }, 300);
            
            // Remove highlight after 3 seconds
            setTimeout(function() {
                messageBox.style.borderColor = '';
                messageBox.style.boxShadow = '';
            }, 3000);
        }
        
        // Optional: Pre-fill name if available (you can set this from horeb.js)
        // Clear the stored farm after using
        localStorage.removeItem('selectedFarm');
    }
}

// Add CSS for info feedback style
const style = document.createElement('style');
style.textContent = `
    .form-feedback.info {
        color: #b85c1a;
        background: rgba(184,92,26,0.1);
        padding: 10px;
        border-radius: 12px;
        margin-top: 10px;
    }
    .form-feedback.success {
        color: #2d6a2b;
        background: rgba(45,106,43,0.1);
        padding: 10px;
        border-radius: 12px;
        margin-top: 10px;
    }
    .form-feedback.error {
        color: #d9534f;
        background: rgba(217,83,79,0.1);
        padding: 10px;
        border-radius: 12px;
        margin-top: 10px;
    }
`;
document.head.appendChild(style);