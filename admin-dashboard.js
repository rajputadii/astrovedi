// Admin Dashboard Script

// Check if user is logged in
if (sessionStorage.getItem('adminLoggedIn') !== 'true') {
    window.location.href = 'admin-login.html';
}

// Initialize default data structure
const initializeDefaultData = () => {
    if (!localStorage.getItem('websiteServices')) {
        const defaultServices = [
            {
                icon: '🌟',
                name: 'Birth Chart Reading',
                description: 'Comprehensive analysis of your natal chart revealing your personality, strengths, challenges, and life purpose.',
                duration: 90,
                price: 499
            },
            {
                icon: '💫',
                name: 'Relationship Compatibility',
                description: 'In-depth synastry analysis to understand relationship dynamics and potential for harmony with your partner.',
                duration: 120,
                price: 499
            },
            {
                icon: '🌙',
                name: 'Career Guidance',
                description: 'Astrological insights into your professional path, ideal career choices, and timing for major decisions.',
                duration: 60,
                price: 299
            },
            {
                icon: '🔮',
                name: 'Annual Forecast',
                description: 'Year-ahead predictions covering all life areas including career, relationships, health, and finances.',
                duration: 90,
                price: 499
            },
            {
                icon: '⭐',
                name: 'Transit Analysis',
                description: 'Understanding current planetary movements and their impact on your personal chart and life events.',
                duration: 45,
                price: 299
            },
            {
                icon: '✨',
                name: 'Spiritual Consultation',
                description: 'Guidance on spiritual growth, meditation practices, and aligning with your higher purpose.',
                duration: 60,
                price: 299
            }
        ];
        localStorage.setItem('websiteServices', JSON.stringify(defaultServices));
    }

    if (!localStorage.getItem('websiteContent')) {
        const defaultContent = {
            hero: {
                title: 'AstroVedi',
                tagline: 'Unlock the Wisdom of the Stars',
                subtitle: 'Professional Astrology Guidance for Your Life\'s Journey'
            },
            about: {
                heading: 'About the Astrologer',
                bio1: 'Welcome to AstroVedi. With over 15 years of experience in Vedic and Western astrology, I\'ve dedicated my life to helping individuals understand their cosmic blueprint and navigate life\'s challenges with celestial wisdom.',
                bio2: 'My journey into astrology began with a profound personal experience that revealed the intricate connection between celestial movements and human consciousness. Since then, I\'ve studied under renowned masters and have provided guidance to thousands of clients worldwide.',
                qualifications: 'Certified Vedic Astrologer (CVA),Advanced Diploma in Western Astrology,Specialization in Birth Chart Analysis,Expert in Relationship Compatibility,15+ Years of Professional Practice'
            },
            contact: {
                email: 'info@astrovedi.com',
                facebook: '#',
                instagram: '#',
                twitter: '#',
                youtube: '#'
            }
        };
        localStorage.setItem('websiteContent', JSON.stringify(defaultContent));
    }
};

// Navigation
const navItems = document.querySelectorAll('.nav-item');
const contentSections = document.querySelectorAll('.content-section');
const pageTitle = document.getElementById('pageTitle');

navItems.forEach(item => {
    item.addEventListener('click', (e) => {
        e.preventDefault();
        
        navItems.forEach(nav => nav.classList.remove('active'));
        item.classList.add('active');
        
        contentSections.forEach(section => section.classList.remove('active'));
        
        const sectionId = item.getAttribute('data-section') + '-section';
        const targetSection = document.getElementById(sectionId);
        if (targetSection) {
            targetSection.classList.add('active');
            const sectionName = item.textContent.trim();
            pageTitle.textContent = sectionName;
        }
    });
});

// Logout functionality
const logoutBtn = document.getElementById('logoutBtn');
logoutBtn.addEventListener('click', () => {
    if (confirm('Are you sure you want to logout?')) {
        sessionStorage.removeItem('adminLoggedIn');
        sessionStorage.removeItem('adminUsername');
        window.location.href = 'admin-login.html';
    }
});

// ===================================
// Services Management
// ===================================

function loadServices() {
    const services = JSON.parse(localStorage.getItem('websiteServices') || '[]');
    const tbody = document.getElementById('servicesTableBody');
    
    if (services.length === 0) {
        tbody.innerHTML = '<tr><td colspan="6" style="text-align: center; padding: 40px;">No services found</td></tr>';
        return;
    }
    
    tbody.innerHTML = services.map((service, index) => `
        <tr>
            <td style="font-size: 1.5rem;">${service.icon}</td>
            <td>${service.name}</td>
            <td style="max-width: 300px;">${service.description}</td>
            <td>${service.duration} minutes</td>
            <td>₹${service.price}</td>
            <td>
                <button class="btn-edit" onclick="editService(${index})">Edit</button>
                <button class="btn-delete" onclick="deleteService(${index})">Delete</button>
            </td>
        </tr>
    `).join('');
}

function openAddServiceModal() {
    document.getElementById('modalTitle').textContent = 'Add Service';
    document.getElementById('serviceForm').reset();
    document.getElementById('serviceIndex').value = '';
    document.getElementById('serviceModal').classList.add('active');
}

function editService(index) {
    const services = JSON.parse(localStorage.getItem('websiteServices') || '[]');
    const service = services[index];
    
    document.getElementById('modalTitle').textContent = 'Edit Service';
    document.getElementById('serviceIndex').value = index;
    document.getElementById('serviceIcon').value = service.icon;
    document.getElementById('serviceName').value = service.name;
    document.getElementById('serviceDescription').value = service.description;
    document.getElementById('serviceDuration').value = service.duration;
    document.getElementById('servicePrice').value = service.price;
    
    document.getElementById('serviceModal').classList.add('active');
}

function closeServiceModal() {
    document.getElementById('serviceModal').classList.remove('active');
}

function deleteService(index) {
    if (confirm('Are you sure you want to delete this service?')) {
        const services = JSON.parse(localStorage.getItem('websiteServices') || '[]');
        services.splice(index, 1);
        localStorage.setItem('websiteServices', JSON.stringify(services));
        loadServices();
        alert('Service deleted successfully!');
    }
}

// Service form submission
document.getElementById('serviceForm').addEventListener('submit', (e) => {
    e.preventDefault();
    
    const services = JSON.parse(localStorage.getItem('websiteServices') || '[]');
    const index = document.getElementById('serviceIndex').value;
    
    const serviceData = {
        icon: document.getElementById('serviceIcon').value,
        name: document.getElementById('serviceName').value,
        description: document.getElementById('serviceDescription').value,
        duration: parseInt(document.getElementById('serviceDuration').value),
        price: parseInt(document.getElementById('servicePrice').value)
    };
    
    if (index === '') {
        services.push(serviceData);
    } else {
        services[parseInt(index)] = serviceData;
    }
    
    localStorage.setItem('websiteServices', JSON.stringify(services));
    loadServices();
    closeServiceModal();
    alert('Service saved successfully!');
});

// ===================================
// Content Management
// ===================================

function loadContentEditor() {
    const content = JSON.parse(localStorage.getItem('websiteContent') || '{}');
    
    // Hero content
    if (content.hero) {
        document.getElementById('heroTitle').value = content.hero.title || '';
        document.getElementById('heroTagline').value = content.hero.tagline || '';
        document.getElementById('heroSubtitle').value = content.hero.subtitle || '';
    }
    
    // About content
    if (content.about) {
        document.getElementById('aboutHeading').value = content.about.heading || '';
        document.getElementById('aboutBio1').value = content.about.bio1 || '';
        document.getElementById('aboutBio2').value = content.about.bio2 || '';
        document.getElementById('aboutQualifications').value = content.about.qualifications || '';
    }
    
    // Contact content
    if (content.contact) {
        document.getElementById('contactEmail').value = content.contact.email || '';
        document.getElementById('facebookUrl').value = content.contact.facebook || '';
        document.getElementById('instagramUrl').value = content.contact.instagram || '';
        document.getElementById('twitterUrl').value = content.contact.twitter || '';
        document.getElementById('youtubeUrl').value = content.contact.youtube || '';
    }
}

function saveHeroContent() {
    const content = JSON.parse(localStorage.getItem('websiteContent') || '{}');
    
    content.hero = {
        title: document.getElementById('heroTitle').value,
        tagline: document.getElementById('heroTagline').value,
        subtitle: document.getElementById('heroSubtitle').value
    };
    
    localStorage.setItem('websiteContent', JSON.stringify(content));
    alert('Hero content saved! Refresh the main website to see changes.');
}

function saveAboutContent() {
    const content = JSON.parse(localStorage.getItem('websiteContent') || '{}');
    
    content.about = {
        heading: document.getElementById('aboutHeading').value,
        bio1: document.getElementById('aboutBio1').value,
        bio2: document.getElementById('aboutBio2').value,
        qualifications: document.getElementById('aboutQualifications').value
    };
    
    localStorage.setItem('websiteContent', JSON.stringify(content));
    alert('About content saved! Refresh the main website to see changes.');
}

function saveContactContent() {
    const content = JSON.parse(localStorage.getItem('websiteContent') || '{}');
    
    content.contact = {
        email: document.getElementById('contactEmail').value,
        facebook: document.getElementById('facebookUrl').value,
        instagram: document.getElementById('instagramUrl').value,
        twitter: document.getElementById('twitterUrl').value,
        youtube: document.getElementById('youtubeUrl').value
    };
    
    localStorage.setItem('websiteContent', JSON.stringify(content));
    alert('Contact info saved! Refresh the main website to see changes.');
}

// ===================================
// Inquiries Management
// ===================================

function loadInquiries() {
    const inquiries = JSON.parse(localStorage.getItem('contactInquiries') || '[]');
    const inquiriesList = document.getElementById('inquiriesList');
    const inquiryCount = document.getElementById('inquiryCount');
    
    inquiryCount.textContent = inquiries.length;
    
    if (inquiries.length === 0) {
        inquiriesList.innerHTML = `
            <div class="empty-state">
                <span class="empty-icon">📭</span>
                <p>No inquiries yet</p>
            </div>
        `;
        return;
    }
    
    inquiriesList.innerHTML = inquiries.map((inquiry, index) => `
        <div class="inquiry-card">
            <div class="inquiry-header">
                <div class="inquiry-info">
                    <h3>${inquiry.name}</h3>
                    <p>${inquiry.email}</p>
                </div>
                <span class="inquiry-time">${formatDate(inquiry.timestamp)}</span>
            </div>
            <p class="inquiry-message">${inquiry.message}</p>
            <div class="inquiry-actions">
                <button class="btn-edit" onclick="replyInquiry(${index})">Reply</button>
                <button class="btn-delete" onclick="deleteInquiry(${index})">Delete</button>
            </div>
        </div>
    `).join('');
}

function formatDate(timestamp) {
    const date = new Date(timestamp);
    const now = new Date();
    const diff = now - date;
    
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);
    
    if (minutes < 60) {
        return `${minutes} minute${minutes !== 1 ? 's' : ''} ago`;
    } else if (hours < 24) {
        return `${hours} hour${hours !== 1 ? 's' : ''} ago`;
    } else if (days < 7) {
        return `${days} day${days !== 1 ? 's' : ''} ago`;
    } else {
        return date.toLocaleDateString();
    }
}

function deleteInquiry(index) {
    if (confirm('Are you sure you want to delete this inquiry?')) {
        const inquiries = JSON.parse(localStorage.getItem('contactInquiries') || '[]');
        inquiries.splice(index, 1);
        localStorage.setItem('contactInquiries', JSON.stringify(inquiries));
        loadInquiries();
    }
}

function replyInquiry(index) {
    const inquiries = JSON.parse(localStorage.getItem('contactInquiries') || '[]');
    const inquiry = inquiries[index];
    
    const subject = `Re: Your inquiry to AstroVedi`;
    const body = `Dear ${inquiry.name},\n\nThank you for contacting AstroVedi.\n\n`;
    
    window.location.href = `mailto:${inquiry.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

function clearInquiries() {
    if (confirm('Are you sure you want to clear all inquiries? This action cannot be undone.')) {
        localStorage.removeItem('contactInquiries');
        loadInquiries();
    }
}

// ===================================
// Reviews Management
// ===================================

let currentReviewTab = 'pending';

function loadReviews() {
    const reviews = JSON.parse(localStorage.getItem('customerReviews') || '[]');
    const reviewsList = document.getElementById('reviewsList');
    
    // Update counts
    const pendingReviews = reviews.filter(r => !r.approved);
    const approvedReviews = reviews.filter(r => r.approved);
    
    document.getElementById('pendingCount').textContent = pendingReviews.length;
    document.getElementById('approvedCount').textContent = approvedReviews.length;
    document.getElementById('dashboardPendingReviews').textContent = pendingReviews.length;
    
    // Filter based on current tab
    const filteredReviews = currentReviewTab === 'pending' ? pendingReviews : approvedReviews;
    
    if (filteredReviews.length === 0) {
        reviewsList.innerHTML = `
            <div class="empty-state">
                <span class="empty-icon">⭐</span>
                <p>No ${currentReviewTab} reviews</p>
            </div>
        `;
        return;
    }
    
    reviewsList.innerHTML = filteredReviews.map((review, index) => {
        const originalIndex = reviews.findIndex(r => 
            r.name === review.name && 
            r.timestamp === review.timestamp
        );
        const stars = '⭐'.repeat(review.rating);
        const statusClass = review.approved ? 'approved' : 'pending';
        
        return `
            <div class="review-admin-card ${statusClass}">
                <div class="review-admin-header">
                    <div class="review-admin-info">
                        <h3>${review.name}</h3>
                        <span class="review-admin-rating">${stars} (${review.rating}/5)</span>
                    </div>
                    <span class="review-admin-date">${formatDate(review.timestamp)}</span>
                </div>
                <p class="review-admin-text">${review.text}</p>
                <div class="review-admin-actions">
                    ${!review.approved ? 
                        `<button class="btn-approve" onclick="approveReview(${originalIndex})">✓ Approve</button>` :
                        `<button class="btn-unapprove" onclick="unapproveReview(${originalIndex})">↩ Unapprove</button>`
                    }
                    <button class="btn-delete" onclick="deleteReview(${originalIndex})">Delete</button>
                </div>
            </div>
        `;
    }).join('');
}

function switchReviewTab(tab) {
    currentReviewTab = tab;
    
    // Update tab buttons
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');
    
    loadReviews();
}

function approveReview(index) {
    const reviews = JSON.parse(localStorage.getItem('customerReviews') || '[]');
    reviews[index].approved = true;
    localStorage.setItem('customerReviews', JSON.stringify(reviews));
    loadReviews();
    
    // Trigger reload on main website if open
    alert('Review approved! It will now be visible on the website.');
}

function unapproveReview(index) {
    const reviews = JSON.parse(localStorage.getItem('customerReviews') || '[]');
    reviews[index].approved = false;
    localStorage.setItem('customerReviews', JSON.stringify(reviews));
    loadReviews();
    alert('Review unapproved! It will be hidden from the website.');
}

function deleteReview(index) {
    if (confirm('Are you sure you want to delete this review?')) {
        const reviews = JSON.parse(localStorage.getItem('customerReviews') || '[]');
        reviews.splice(index, 1);
        localStorage.setItem('customerReviews', JSON.stringify(reviews));
        loadReviews();
    }
}

function clearAllReviews() {
    if (confirm('Are you sure you want to delete ALL reviews? This action cannot be undone.')) {
        localStorage.removeItem('customerReviews');
        loadReviews();
    }
}

// ===================================
// Initialize Dashboard
// ===================================

document.addEventListener('DOMContentLoaded', () => {
    initializeDefaultData();
    loadServices();
    loadInquiries();
    loadReviews();
    loadContentEditor();
    
    const username = sessionStorage.getItem('adminUsername') || 'Admin';
    document.querySelector('.user-name').textContent = username;
    
    // Update total services count
    const services = JSON.parse(localStorage.getItem('websiteServices') || '[]');
    document.getElementById('totalServices').textContent = services.length;
    
    setInterval(() => {
        loadInquiries();
        loadReviews();
    }, 30000);
});

// Make functions available globally
window.openAddServiceModal = openAddServiceModal;
window.editService = editService;
window.closeServiceModal = closeServiceModal;
window.deleteService = deleteService;
window.saveHeroContent = saveHeroContent;
window.saveAboutContent = saveAboutContent;
window.saveContactContent = saveContactContent;
window.deleteInquiry = deleteInquiry;
window.replyInquiry = replyInquiry;
window.clearInquiries = clearInquiries;
window.switchReviewTab = switchReviewTab;
window.approveReview = approveReview;
window.unapproveReview = unapproveReview;
window.deleteReview = deleteReview;
window.clearAllReviews = clearAllReviews;
