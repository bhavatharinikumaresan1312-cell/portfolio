/* ============================================
   PORTFOLIO - JAVASCRIPT
   ============================================ */

// ============================================
// 1. SMOOTH SCROLLING NAVIGATION
// ============================================

// Smooth scroll behavior for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
            
            // Close mobile menu if open
            closeMobileMenu();
        }
    });
});

// ============================================
// 2. MOBILE MENU TOGGLE
// ============================================

const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
let mobileMenuOpen = false;

// Toggle mobile menu on hamburger click
if (hamburger) {
    hamburger.addEventListener('click', function() {
        toggleMobileMenu();
    });
}

// Function to toggle mobile menu
function toggleMobileMenu() {
    mobileMenuOpen = !mobileMenuOpen;
    
    if (mobileMenuOpen) {
        // Create and show mobile menu
        createMobileMenu();
        hamburger.classList.add('active');
    } else {
        closeMobileMenu();
    }
}

// Function to create mobile menu
function createMobileMenu() {
    if (!document.querySelector('.mobile-menu-overlay')) {
        // Create overlay
        const overlay = document.createElement('div');
        overlay.className = 'mobile-menu-overlay';
        
        // Create menu items
        const mobileMenu = document.createElement('div');
        mobileMenu.className = 'mobile-menu';
        
        const navItems = [
            { href: '#home', text: 'Home' },
            { href: '#about', text: 'About' },
            { href: '#skills', text: 'Skills' },
            { href: '#projects', text: 'Projects' },
            { href: '#contact', text: 'Contact' }
        ];
        
        navItems.forEach(item => {
            const link = document.createElement('a');
            link.href = item.href;
            link.textContent = item.text;
            link.className = 'mobile-menu-link';
            link.addEventListener('click', () => {
                closeMobileMenu();
            });
            mobileMenu.appendChild(link);
        });
        
        document.body.appendChild(overlay);
        document.body.appendChild(mobileMenu);
        
        // Close menu when overlay is clicked
        overlay.addEventListener('click', closeMobileMenu);
    }
}

// Function to close mobile menu
function closeMobileMenu() {
    mobileMenuOpen = false;
    
    const overlay = document.querySelector('.mobile-menu-overlay');
    const mobileMenu = document.querySelector('.mobile-menu');
    
    if (overlay) overlay.remove();
    if (mobileMenu) mobileMenu.remove();
    
    if (hamburger) {
        hamburger.classList.remove('active');
    }
}

// Close mobile menu on window resize
window.addEventListener('resize', function() {
    if (window.innerWidth > 768 && mobileMenuOpen) {
        closeMobileMenu();
    }
});

// ============================================
// 3. INTERSECTION OBSERVER FOR ANIMATIONS
// ============================================

// Observe elements for fade-in animation on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            // Add animation class
            entry.target.style.opacity = '1';
            entry.target.style.animationPlayState = 'running';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe all sections, cards, and animated elements
document.querySelectorAll('section, .project-card, .skill-category, .contact-item, .stat-card').forEach(el => {
    el.style.opacity = '0';
    el.style.animation = 'fadeInUp 0.6s ease-in-out forwards';
    el.style.animationPlayState = 'paused';
    observer.observe(el);
});

// ============================================
// 4. NAVBAR SCROLL EFFECT
// ============================================

const navbar = document.querySelector('.navbar');
let lastScrollTop = 0;

window.addEventListener('scroll', function() {
    let scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    
    // Add shadow to navbar when scrolled
    if (scrollTop > 50) {
        navbar.style.boxShadow = '0 2px 10px rgba(59, 130, 246, 0.2)';
    } else {
        navbar.style.boxShadow = 'none';
    }
    
    lastScrollTop = scrollTop;
});

// ============================================
// 5. ACTIVE NAVIGATION LINK
// ============================================

// Update active navigation link based on scroll position
window.addEventListener('scroll', function() {
    const sections = document.querySelectorAll('section');
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        const sectionHeight = section.offsetHeight;
        const scrollPosition = document.documentElement.scrollTop;
        
        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
            // Remove active class from all links
            document.querySelectorAll('.nav-link').forEach(link => {
                link.style.color = '';
            });
            
            // Add active class to current section link
            const activeLink = document.querySelector(`.nav-link[href="#${section.id}"]`);
            if (activeLink) {
                activeLink.style.color = 'var(--accent-color)';
            }
        }
    });
});

// ============================================
// 6. PAGE LOAD ANIMATIONS
// ============================================

// Trigger fade-in on page load
window.addEventListener('load', function() {
    document.body.style.opacity = '1';
    
    // Stagger animations for hero elements
    const heroElements = document.querySelectorAll('.hero-title, .hero-subtitle, .hero-description, .hero-buttons');
    heroElements.forEach((el, index) => {
        el.style.animation = `fadeInUp 0.8s ease-in-out ${index * 0.1}s forwards`;
        el.style.opacity = '0';
    });
});

// ============================================
// 7. FORM HANDLING (if needed)
// ============================================
// 8. RESUME DOWNLOAD HANDLER
// ============================================

// Enhanced resume download functionality
const downloadBtn = document.querySelector('.btn-primary');
if (downloadBtn) {
    downloadBtn.addEventListener('click', function(e) {
        // Resume file path
        const resumeUrl = 'Resume.pdf';
        const resumeName = 'Bhavatharini_Resume.pdf';
        
        // Check if resume file exists and download
        fetch(resumeUrl, { method: 'HEAD' })
            .then(response => {
                if (response.ok) {
                    // File exists, create download link
                    const link = document.createElement('a');
                    link.href = resumeUrl;
                    link.download = resumeName;
                    document.body.appendChild(link);
                    link.click();
                    document.body.removeChild(link);
                    
                    // Show success message
                    showNotification('Resume downloaded successfully!', 'success');
                    console.log('✅ Resume downloaded: ' + resumeName);
                } else {
                    // File not found
                    showNotification('Resume file not found. Please add Resume.pdf to the folder.', 'error');
                    console.warn('❌ Resume.pdf file not found in portfolio folder');
                }
            })
            .catch(error => {
                // If fetch fails, try direct download anyway (works in most browsers)
                const link = document.createElement('a');
                link.href = resumeUrl;
                link.download = resumeName;
                document.body.appendChild(link);
                link.click();
                document.body.removeChild(link);
                console.log('📥 Download initiated for: ' + resumeName);
            });
    });
}

// Notification system
function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.className = 'notification ' + type;
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        background: ${type === 'success' ? '#10b981' : '#ef4444'};
        color: white;
        padding: 15px 25px;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
        z-index: 10000;
        animation: slideIn 0.3s ease-out;
        font-family: 'Poppins', sans-serif;
        font-weight: 500;
    `;
    
    document.body.appendChild(notification);
    
    // Auto remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease-out';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Add animation styles for notifications
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// ============================================
// 8. EMAIL LINK HANDLER
// ============================================

document.querySelectorAll('a[href^="mailto:"]').forEach(link => {
    link.addEventListener('click', function(e) {
        // Optional: Add analytics or logging here
        console.log('Email link clicked');
    });
});

// ============================================
// 9. EXTERNAL LINK TARGET
// ============================================

// Open external links in new tab
document.querySelectorAll('a[href^="http"]').forEach(link => {
    link.setAttribute('target', '_blank');
    link.setAttribute('rel', 'noopener noreferrer');
});

// ============================================
// 10. SCROLL TO TOP BUTTON (Optional)
// ============================================

// Create scroll-to-top button functionality
const scrollToTopBtn = document.createElement('button');
scrollToTopBtn.className = 'scroll-to-top';
scrollToTopBtn.innerHTML = '↑';
scrollToTopBtn.style.cssText = `
    position: fixed;
    bottom: 30px;
    right: 30px;
    width: 50px;
    height: 50px;
    background: linear-gradient(135deg, #3b82f6, #8b5cf6);
    color: white;
    border: none;
    border-radius: 50%;
    font-size: 24px;
    cursor: pointer;
    display: none;
    z-index: 999;
    transition: all 300ms ease-in-out;
    box-shadow: 0 4px 15px rgba(59, 130, 246, 0.4);
`;

document.body.appendChild(scrollToTopBtn);

window.addEventListener('scroll', function() {
    if (window.pageYOffset > 300) {
        scrollToTopBtn.style.display = 'flex';
        scrollToTopBtn.style.alignItems = 'center';
        scrollToTopBtn.style.justifyContent = 'center';
    } else {
        scrollToTopBtn.style.display = 'none';
    }
});

scrollToTopBtn.addEventListener('click', function() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// ============================================
// 11. CONSOLE MESSAGE (Just for fun!)
// ============================================

console.log('%cWelcome to My Portfolio! 👋', 'font-size: 20px; color: #3b82f6; font-weight: bold;');
console.log('%cLooking for talented developers? Let\'s connect! 🚀', 'font-size: 14px; color: #10b981;');

// ============================================
// 12. KEYBOARD SHORTCUTS
// ============================================

// Add keyboard shortcuts for navigation
document.addEventListener('keydown', function(event) {
    // Press 'H' to go home
    if (event.key.toLowerCase() === 'h' && !isInputField(event.target)) {
        document.querySelector('#home').scrollIntoView({ behavior: 'smooth' });
    }
    // Press 'C' to go to contact
    if (event.key.toLowerCase() === 'c' && !isInputField(event.target)) {
        document.querySelector('#contact').scrollIntoView({ behavior: 'smooth' });
    }
});

// Helper function to check if target is an input field
function isInputField(target) {
    return target.tagName === 'INPUT' || target.tagName === 'TEXTAREA';
}

// ============================================
// 13. ANIMATED STATISTICS COUNTER
// ============================================

// Function to animate numbers
function animateValue(element, start, end, duration) {
    let startTimestamp = null;
    const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        const value = Math.floor(progress * (end - start) + start);
        element.textContent = value + (element.textContent.includes('+') ? '+' : element.textContent.includes('%') ? '%' : '');
        if (progress < 1) {
            window.requestAnimationFrame(step);
        }
    };
    window.requestAnimationFrame(step);
}

// Observe stats section and animate numbers
const statsObserver = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const statNumbers = entry.target.querySelectorAll('.stat-number');
            statNumbers.forEach(stat => {
                const target = parseInt(stat.getAttribute('data-target'));
                animateValue(stat, 0, target, 2000);
            });
            statsObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

const statsSection = document.querySelector('.stats');
if (statsSection) {
    statsObserver.observe(statsSection);
}

// ============================================
// END OF JAVASCRIPT
// ============================================
