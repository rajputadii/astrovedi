// ===================================
// Navigation & Smooth Scrolling
// ===================================

// Mobile menu toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');

hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    const isExpanded = hamburger.getAttribute('aria-expanded') === 'true';
    hamburger.setAttribute('aria-expanded', !isExpanded);
});

// Close mobile menu when clicking a link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        hamburger.setAttribute('aria-expanded', 'false');
    });
});

// Active section highlighting on scroll
const sections = document.querySelectorAll('section[id]');

function highlightNavigation() {
    const scrollY = window.pageYOffset;
    
    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 100;
        const sectionId = section.getAttribute('id');
        const navLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);
        
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            navLinks.forEach(link => link.classList.remove('active'));
            if (navLink) {
                navLink.classList.add('active');
            }
        }
    });
}

window.addEventListener('scroll', highlightNavigation);

// ===================================
// Contact Form Validation & Submission
// ===================================

const contactForm = document.getElementById('contactForm');
const formSuccess = document.getElementById('formSuccess');

// Email validation regex
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Validation functions
function validateField(field) {
    const value = field.value.trim();
    const fieldName = field.name;
    const errorElement = field.parentElement.querySelector('.error-message');
    
    // Clear previous error
    field.classList.remove('error');
    errorElement.classList.remove('show');
    errorElement.textContent = '';
    
    // Check if field is empty
    if (value === '') {
        showError(field, errorElement, `${capitalize(fieldName)} is required`);
        return false;
    }
    
    // Email specific validation
    if (fieldName === 'email' && !emailRegex.test(value)) {
        showError(field, errorElement, 'Please enter a valid email address');
        return false;
    }
    
    // Message minimum length
    if (fieldName === 'message' && value.length < 10) {
        showError(field, errorElement, 'Message must be at least 10 characters');
        return false;
    }
    
    return true;
}

function showError(field, errorElement, message) {
    field.classList.add('error');
    errorElement.textContent = message;
    errorElement.classList.add('show');
}

function capitalize(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
}

// Real-time validation on blur
const formInputs = contactForm.querySelectorAll('input, textarea');
formInputs.forEach(input => {
    input.addEventListener('blur', () => {
        validateField(input);
    });
    
    // Clear error on input
    input.addEventListener('input', () => {
        if (input.classList.contains('error')) {
            input.classList.remove('error');
            const errorElement = input.parentElement.querySelector('.error-message');
            errorElement.classList.remove('show');
        }
    });
});

// Form submission
contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Validate all fields
    let isValid = true;
    formInputs.forEach(input => {
        if (!validateField(input)) {
            isValid = false;
        }
    });
    
    // If all fields are valid, simulate form submission
    if (isValid) {
        // Get form data
        const formData = {
            name: document.getElementById('name').value.trim(),
            email: document.getElementById('email').value.trim(),
            message: document.getElementById('message').value.trim(),
            timestamp: new Date().toISOString()
        };
        
        // Save to localStorage for admin dashboard
        const inquiries = JSON.parse(localStorage.getItem('contactInquiries') || '[]');
        inquiries.unshift(formData); // Add to beginning of array
        localStorage.setItem('contactInquiries', JSON.stringify(inquiries));
        
        // Log form data (in production, this would be sent to a server)
        console.log('Form submitted:', formData);
        
        // Hide form and show success message
        contactForm.style.display = 'none';
        formSuccess.style.display = 'block';
        
        // Reset form
        contactForm.reset();
        
        // Scroll to success message
        formSuccess.scrollIntoView({ behavior: 'smooth', block: 'center' });
        
        // Reset form display after 5 seconds
        setTimeout(() => {
            contactForm.style.display = 'flex';
            formSuccess.style.display = 'none';
        }, 5000);
    } else {
        // Scroll to first error
        const firstError = contactForm.querySelector('.error');
        if (firstError) {
            firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
            firstError.focus();
        }
    }
});

// ===================================
// Scroll Animations (Optional Enhancement)
// ===================================

// Add fade-in animation for sections on scroll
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

// Observe all sections except hero
document.querySelectorAll('section:not(.hero)').forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(30px)';
    section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(section);
});

// ===================================
// Smooth Scroll Polyfill for older browsers
// ===================================

// This is already handled by CSS scroll-behavior: smooth
// But we can add programmatic smooth scrolling for better control

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        
        if (targetElement) {
            const headerOffset = 80;
            const elementPosition = targetElement.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
            
            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// ===================================
// Reviews Management
// ===================================

function loadReviews() {
    const reviews = JSON.parse(localStorage.getItem('customerReviews') || '[]');
    const reviewsGrid = document.getElementById('reviewsGrid');
    
    // Filter only approved reviews
    const approvedReviews = reviews.filter(review => review.approved);
    
    if (approvedReviews.length === 0) {
        reviewsGrid.innerHTML = `
            <div class="empty-reviews">
                <span class="empty-reviews-icon">💬</span>
                <p>No reviews yet. Be the first to share your experience!</p>
            </div>
        `;
        return;
    }
    
    reviewsGrid.innerHTML = approvedReviews.map(review => {
        const stars = '⭐'.repeat(review.rating);
        return `
            <div class="review-card">
                <div class="review-header">
                    <span class="review-author">${review.name}</span>
                    <span class="review-rating">${stars}</span>
                </div>
                <p class="review-text">${review.text}</p>
                <span class="review-date">${formatReviewDate(review.timestamp)}</span>
            </div>
        `;
    }).join('');
}

function formatReviewDate(timestamp) {
    const date = new Date(timestamp);
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
}

// Review form submission
const reviewForm = document.getElementById('reviewForm');
const reviewSuccess = document.getElementById('reviewSuccess');

reviewForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const reviewData = {
        name: document.getElementById('reviewName').value.trim(),
        rating: parseInt(document.getElementById('reviewRating').value),
        text: document.getElementById('reviewText').value.trim(),
        timestamp: new Date().toISOString(),
        approved: false // Reviews need admin approval
    };
    
    // Save to localStorage
    const reviews = JSON.parse(localStorage.getItem('customerReviews') || '[]');
    reviews.unshift(reviewData);
    localStorage.setItem('customerReviews', JSON.stringify(reviews));
    
    // Show success message
    reviewForm.style.display = 'none';
    reviewSuccess.style.display = 'block';
    
    // Reset form
    reviewForm.reset();
    
    // Reset display after 5 seconds
    setTimeout(() => {
        reviewForm.style.display = 'flex';
        reviewSuccess.style.display = 'none';
    }, 5000);
});

// ===================================
// Initialize on page load
// ===================================

document.addEventListener('DOMContentLoaded', () => {
    // Set initial active nav link
    highlightNavigation();
    
    // Load reviews
    loadReviews();
    
    // Add loaded class to body for any CSS animations
    document.body.classList.add('loaded');
});
