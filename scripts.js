 // Timeline Booking System - Removed all form content, only timeline visible
let currentStep = 1;
const totalSteps = 4;
function updateTimeline() {
    // Update progress bar
    const progress = (currentStep / totalSteps) * 100;
    document.getElementById('timelineProgress').style.width = progress + '%';
    // Update step circles
    document.querySelectorAll('.timeline-step').forEach((step, index) => {
        const stepNum = index + 1;
        step.classList.remove('active', 'completed');
        
        if (stepNum < currentStep) {
            step.classList.add('completed');
        } else if (stepNum === currentStep) {
            step.classList.add('active');
        }
    });
}
// Auto-advance timeline for demo
setInterval(() => {
    currentStep++;
    if (currentStep > totalSteps) {
        currentStep = 1;
    }
    updateTimeline();
}, 3000);
// Tab Switching
function switchTab(index) {
    const tabs = document.querySelectorAll('.tab-btn');
    const contents = document.querySelectorAll('.tab-content');
    
    tabs.forEach((tab, i) => {
        tab.classList.toggle('active', i === index);
    });
    
    contents.forEach((content, i) => {
        content.classList.toggle('active', i === index);
    });
}
// Carousel
const carousel = document.getElementById('carousel');
function slideCarousel(direction) {
    const scrollAmount = 410;
    carousel.scrollBy({
        left: direction * scrollAmount,
        behavior: 'smooth'
    });
}
// Auto-slide carousel
setInterval(() => {
    const maxScroll = carousel.scrollWidth - carousel.clientWidth;
    if (carousel.scrollLeft >= maxScroll - 10) {
        carousel.scrollTo({ left: 0, behavior: 'smooth' });
    } else {
        carousel.scrollBy({ left: 410, behavior: 'smooth' });
    }
}, 5000);
// Floating Card Toggle
function toggleCard(card) {
    card.classList.toggle('expanded');
}
// Close floating cards when clicking outside
document.addEventListener('click', (e) => {
    const tripCard = document.querySelector('.trip-card');
    const chatCard = document.querySelector('.chat-card');
    
    if (!tripCard.contains(e.target) && tripCard.classList.contains('expanded')) {
        tripCard.classList.remove('expanded');
    }
    
    if (!chatCard.contains(e.target) && chatCard.classList.contains('expanded')) {
        chatCard.classList.remove('expanded');
    }
});
// Prevent event bubbling on floating cards
document.querySelectorAll('.float-card').forEach(card => {
    card.addEventListener('click', (e) => {
        e.stopPropagation();
    });
});
// Smooth scroll for navigation
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});
// Add animation on scroll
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
// Observe service cards, testimonials, and offer cards
document.querySelectorAll('.service-card, .testimonial-card, .offer-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = 'all 0.6s ease';
    observer.observe(card);
});
 // Get elements
const hamburger = document.getElementById('hamburger');
const offcanvas = document.getElementById('offcanvas');
const offcanvasOverlay = document.getElementById('offcanvasOverlay');
const offcanvasLinks = document.querySelectorAll('.offcanvas-menu a');
// Toggle offcanvas
function toggleOffcanvas() {
    hamburger.classList.toggle('active');
    offcanvas.classList.toggle('active');
    offcanvasOverlay.classList.toggle('active');
    
    // Prevent body scroll when offcanvas is open
    if (offcanvas.classList.contains('active')) {
        document.body.style.overflow = 'hidden';
    } else {
        document.body.style.overflow = '';
    }
}
// Close offcanvas
function closeOffcanvas() {
    hamburger.classList.remove('active');
    offcanvas.classList.remove('active');
    offcanvasOverlay.classList.remove('active');
    document.body.style.overflow = '';
}
// Event listeners
hamburger.addEventListener('click', toggleOffcanvas);
offcanvasOverlay.addEventListener('click', closeOffcanvas);
// Close offcanvas when clicking on a menu item
offcanvasLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        closeOffcanvas();
        
        // Smooth scroll to section
        setTimeout(() => {
            if (targetSection) {
                targetSection.scrollIntoView({ behavior: 'smooth' });
            }
        }, 300);
    });
});
// Close offcanvas on escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeOffcanvas();
    }
});
// Close offcanvas on window resize (if it goes to desktop view)
window.addEventListener('resize', () => {
    if (window.innerWidth > 768) {
        closeOffcanvas();
    }
});