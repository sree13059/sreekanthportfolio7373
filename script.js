// Sreekanth Portfolio - JavaScript for Multi-page Portfolio and Animations

document.addEventListener('DOMContentLoaded', function() {
    // Initialize AOS (Animate On Scroll)
    AOS.init({
        duration: 1000,
        easing: 'ease-in-out',
        once: true,
        mirror: false
    });

    // Initialize Bootstrap tooltips
    var tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
    var tooltipList = tooltipTriggerList.map(function (tooltipTriggerEl) {
        return new bootstrap.Tooltip(tooltipTriggerEl);
    });

    // Animate progress bars when about page is loaded
    if (window.location.pathname.includes('about.html')) {
        setTimeout(() => {
            animateProgressBars();
        }, 500);
    }

    // Add smooth scrolling for internal links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href && href !== '#') {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });

    // Add loading animation to skill cards
    const skillCards = document.querySelectorAll('.skill-card');
    skillCards.forEach((card, index) => {
        card.style.animationDelay = `${index * 0.1}s`;
        card.classList.add('loading');
    });

    // Add typing effect to hero title (optional enhancement)
    typeWriterEffect();

    // Initialize project filtering
    initProjectFiltering();

    // Initialize contact form validation
    initContactForm();

    // Initialize dynamic title cycling
    initDynamicTitle();
});

// SPA Navigation Function
function showSection(sectionName) {
    // Hide all sections
    const sections = document.querySelectorAll('.section-content');
    sections.forEach(section => {
        section.classList.add('d-none');
        section.classList.remove('animate__fadeIn');
    });

    // Remove active class from all nav links
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.classList.remove('active');
    });

    // Show the selected section with animation
    const targetSection = document.getElementById(sectionName + '-section');
    const targetNavLink = document.getElementById(sectionName + '-nav');

    if (targetSection && targetNavLink) {
        // Add fade in animation
        setTimeout(() => {
            targetSection.classList.remove('d-none');
            targetSection.classList.add('animate__animated', 'animate__fadeIn');
        }, 100);

        // Set active nav link
        targetNavLink.classList.add('active');

        // Scroll to top smoothly
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });

        // Re-initialize AOS for the new section
        setTimeout(() => {
            AOS.refresh();
        }, 200);

        // If showing about section, animate progress bars
        if (sectionName === 'about') {
            setTimeout(() => {
                animateProgressBars();
            }, 500);
        }

        // Update page title
        updatePageTitle(sectionName);
    }
}

// Animate Progress Bars
function animateProgressBars() {
    const progressBars = document.querySelectorAll('.progress-bar');
    progressBars.forEach((bar, index) => {
        const width = bar.style.width;
        bar.style.width = '0%';
        
        setTimeout(() => {
            bar.style.width = width;
        }, index * 200 + 300);
    });
}

// Update Page Title
function updatePageTitle(section) {
    const titles = {
        'home': 'Sreekanth - Portfolio',
        'about': 'About - Sreekanth Portfolio'
    };
    document.title = titles[section] || 'Sreekanth - Portfolio';
}

// Typing Effect for Hero Title (Optional Enhancement)
function typeWriterEffect() {
    const heroTitle = document.querySelector('.hero-content h1');
    if (!heroTitle) return;

    const originalText = heroTitle.innerHTML;
    const textToType = "Hello, I'm <span class=\"text-warning\">Sreekanth</span>";
    
    // Only apply typing effect on larger screens
    if (window.innerWidth > 768) {
        heroTitle.innerHTML = '';
        let i = 0;
        const speed = 100;

        function typeWriter() {
            if (i < textToType.length) {
                if (textToType.charAt(i) === '<') {
                    // Handle HTML tags
                    let tagEnd = textToType.indexOf('>', i);
                    heroTitle.innerHTML += textToType.substring(i, tagEnd + 1);
                    i = tagEnd + 1;
                } else {
                    heroTitle.innerHTML += textToType.charAt(i);
                    i++;
                }
                setTimeout(typeWriter, speed);
            }
        }

        // Start typing effect after a delay
        setTimeout(typeWriter, 1000);
    }
}

// Navbar scroll effect
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.backgroundColor = 'rgba(255, 255, 255, 0.95)';
        navbar.style.boxShadow = '0 2px 20px rgba(0,0,0,0.1)';
    } else {
        navbar.style.backgroundColor = 'rgba(255, 255, 255, 1)';
        navbar.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
    }
});

// Add parallax effect to hero section
window.addEventListener('scroll', function() {
    const heroSection = document.querySelector('.hero-banner');
    if (heroSection) {
        const scrolled = window.pageYOffset;
        const rate = scrolled * -0.5;
        heroSection.style.transform = `translateY(${rate}px)`;
    }
});

// Add hover effects to timeline items
document.addEventListener('DOMContentLoaded', function() {
    const timelineItems = document.querySelectorAll('.timeline-item');
    
    timelineItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.style.transform = 'translateX(10px)';
        });
        
        item.addEventListener('mouseleave', function() {
            this.style.transform = 'translateX(0)';
        });
    });
});

// Add click animation to buttons
document.addEventListener('click', function(e) {
    if (e.target.classList.contains('btn')) {
        e.target.style.transform = 'scale(0.95)';
        setTimeout(() => {
            e.target.style.transform = '';
        }, 150);
    }
});

// Smooth reveal animation for sections
function revealSection(entries, observer) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate__animated', 'animate__fadeInUp');
            observer.unobserve(entry.target);
        }
    });
}

// Create intersection observer for scroll animations
if (window.IntersectionObserver) {
    const observer = new IntersectionObserver(revealSection, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    // Observe elements that should animate on scroll
    document.querySelectorAll('.skill-card, .timeline-item, .about-content').forEach(el => {
        observer.observe(el);
    });
}

// Add loading state management
window.addEventListener('load', function() {
    document.body.classList.add('loaded');
    
    // Remove any loading spinners or overlays
    const loadingElements = document.querySelectorAll('.loading-overlay');
    loadingElements.forEach(el => {
        el.style.opacity = '0';
        setTimeout(() => {
            el.remove();
        }, 500);
    });
});

// Handle responsive navigation
document.addEventListener('DOMContentLoaded', function() {
    const navbarToggler = document.querySelector('.navbar-toggler');
    const navbarCollapse = document.querySelector('.navbar-collapse');
    
    // Close mobile menu when clicking on nav links
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', function() {
            if (navbarCollapse.classList.contains('show')) {
                navbarToggler.click();
            }
        });
    });
});

// Add custom cursor effect (optional enhancement)
function addCustomCursor() {
    const cursor = document.createElement('div');
    cursor.className = 'custom-cursor';
    cursor.style.cssText = `
        position: fixed;
        width: 20px;
        height: 20px;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        border-radius: 50%;
        pointer-events: none;
        z-index: 9999;
        transition: transform 0.1s ease;
        opacity: 0;
    `;
    document.body.appendChild(cursor);

    document.addEventListener('mousemove', (e) => {
        cursor.style.left = e.clientX - 10 + 'px';
        cursor.style.top = e.clientY - 10 + 'px';
        cursor.style.opacity = '0.7';
    });

    document.addEventListener('mouseenter', () => {
        cursor.style.opacity = '0.7';
    });

    document.addEventListener('mouseleave', () => {
        cursor.style.opacity = '0';
    });

    // Scale cursor on hover over interactive elements
    document.querySelectorAll('a, button, .btn').forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursor.style.transform = 'scale(1.5)';
        });
        el.addEventListener('mouseleave', () => {
            cursor.style.transform = 'scale(1)';
        });
    });
}

// Initialize custom cursor on desktop devices
if (window.innerWidth > 1024) {
    addCustomCursor();
}

// Performance optimization: Debounce scroll events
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

// Apply debouncing to scroll events
const debouncedScrollHandler = debounce(function() {
    // Scroll-based animations and effects
    const scrolled = window.pageYOffset;
    
    // Update navbar appearance
    const navbar = document.querySelector('.navbar');
    if (scrolled > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
}, 10);

window.addEventListener('scroll', debouncedScrollHandler);

// Project Filtering Function
function initProjectFiltering() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectItems = document.querySelectorAll('.project-item');

    if (filterButtons.length === 0) return; // Not on projects page

    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            const filter = this.getAttribute('data-filter');
            
            // Update active button
            filterButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            
            // Filter projects
            projectItems.forEach(item => {
                const categories = item.getAttribute('data-category');
                
                if (filter === 'all' || categories.includes(filter)) {
                    item.style.display = 'block';
                    item.classList.add('animate__animated', 'animate__fadeIn');
                } else {
                    item.style.display = 'none';
                }
            });
        });
    });
}

// Contact Form Validation and Handling with EmailJS
function initContactForm() {
    const contactForm = document.getElementById('contactForm');

    if (!contactForm) return; // Not on contact page

    // Initialize EmailJS
    emailjs.init('GrRfV9oAy5rsTxHKW'); // Replace with your actual EmailJS public key

    contactForm.addEventListener('submit', function(event) {
        event.preventDefault();
        event.stopPropagation();

        if (contactForm.checkValidity()) {
            // Form is valid, send email via EmailJS
            sendEmail();
        } else {
            // Form is invalid, show validation errors
            contactForm.classList.add('was-validated');
        }
    });

    // Real-time validation
    const inputs = contactForm.querySelectorAll('input, select, textarea');
    inputs.forEach(input => {
        input.addEventListener('blur', function() {
            if (this.checkValidity()) {
                this.classList.remove('is-invalid');
                this.classList.add('is-valid');
            } else {
                this.classList.remove('is-valid');
                this.classList.add('is-invalid');
            }
        });
    });
}

// Send email using EmailJS
function sendEmail() {
    const form = document.getElementById('contactForm');
    const submitBtn = form.querySelector('button[type="submit"]');

    // Show loading state
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<span class="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>Sending...';

    // Prepare email parameters
    const templateParams = {
        from_name: document.getElementById('firstName').value + ' ' + document.getElementById('lastName').value,
        from_email: document.getElementById('email').value,
        phone: document.getElementById('phone').value || 'Not provided',
        company: document.getElementById('company').value || 'Not provided',
        message: document.getElementById('message').value,
        newsletter: document.getElementById('newsletter').checked ? 'Yes' : 'No',
        to_email: 'sree13049@gmail.com'
    };

    // Send email
    emailjs.send('service_mj1gf5r', 'template_am13ric', templateParams)
        .then(function(response) {
            console.log('SUCCESS!', response.status, response.text);
            showFormSuccess();
        }, function(error) {
            console.log('FAILED...', error);
            showFormError();
        })
        .finally(function() {
            // Reset button state
            submitBtn.disabled = false;
            submitBtn.innerHTML = '<i class="bi bi-send me-2"></i>Get In Touch';
        });
}

// Show form success message
function showFormSuccess() {
    const form = document.getElementById('contactForm');
    const successMessage = document.createElement('div');
    successMessage.className = 'alert alert-success alert-dismissible fade show mt-3';
    successMessage.innerHTML = `
        <i class="bi bi-check-circle-fill me-2"></i>
        <strong>Thank you!</strong> Your message has been sent successfully. I'll get back to you soon!
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;

    form.insertAdjacentElement('afterend', successMessage);
    form.reset();
    form.classList.remove('was-validated');

    // Remove success message after 5 seconds
    setTimeout(() => {
        if (successMessage.parentNode) {
            successMessage.remove();
        }
    }, 5000);
}

// Show form error message
function showFormError() {
    const form = document.getElementById('contactForm');
    const errorMessage = document.createElement('div');
    errorMessage.className = 'alert alert-danger alert-dismissible fade show mt-3';
    errorMessage.innerHTML = `
        <i class="bi bi-exclamation-triangle-fill me-2"></i>
        <strong>Sorry!</strong> There was an error sending your message. Please try again or contact me directly at sree13049@gmail.com.
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;

    form.insertAdjacentElement('afterend', errorMessage);

    // Remove error message after 5 seconds
    setTimeout(() => {
        if (errorMessage.parentNode) {
            errorMessage.remove();
        }
    }, 5000);
}

// Enhanced project card hover effects
document.addEventListener('DOMContentLoaded', function() {
    const projectCards = document.querySelectorAll('.project-card');
    
    projectCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px)';
            this.style.boxShadow = '0 20px 40px rgba(0,0,0,0.15)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
            this.style.boxShadow = '';
        });
    });
});

// Service card animations
document.addEventListener('DOMContentLoaded', function() {
    const serviceCards = document.querySelectorAll('.service-card');
    
    serviceCards.forEach((card, index) => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
});

// Process step animations for services page
document.addEventListener('DOMContentLoaded', function() {
    const processSteps = document.querySelectorAll('.process-step');

    if (processSteps.length > 0) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate__animated', 'animate__fadeInUp');
                }
            });
        }, { threshold: 0.1 });

        processSteps.forEach(step => {
            observer.observe(step);
        });
    }
});

// Dynamic Title Cycling
function initDynamicTitle() {
    const dynamicTitle = document.getElementById('dynamic-title');

    if (!dynamicTitle) return; // Not on home page

    const titles = [
        'MERN Full Stack Developer',
        'React & Node.js Expert',
        'Full Stack Development Specialist',
        'JavaScript Professional'
    ];

    let currentIndex = 0;

    function updateTitle() {
        dynamicTitle.style.opacity = '0';
        setTimeout(() => {
            dynamicTitle.textContent = titles[currentIndex];
            dynamicTitle.style.opacity = '1';
            currentIndex = (currentIndex + 1) % titles.length;
        }, 500);
    }

    // Start cycling after initial load
    setTimeout(() => {
        setInterval(updateTitle, 3000); // Change every 3 seconds
    }, 2000);
}