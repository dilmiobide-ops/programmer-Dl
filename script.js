// ============================================
// DOM Ready
// ============================================
document.addEventListener('DOMContentLoaded', function () {

    // ============================================
    // Preloader
    // ============================================
    const preloader = document.getElementById('preloader');
    window.addEventListener('load', function () {
        setTimeout(function () {
            preloader.classList.add('loaded');
        }, 300);
    });
    // Fallback in case 'load' already fired or takes too long
    setTimeout(function () {
        if (preloader) preloader.classList.add('loaded');
    }, 2500);

    // ============================================
    // Dark / Light Mode Toggle
    // ============================================
    const themeToggle = document.getElementById('themeToggle');
    const htmlEl = document.documentElement;

    themeToggle.addEventListener('click', function () {
        const isLight = htmlEl.getAttribute('data-theme') === 'light';
        if (isLight) {
            htmlEl.removeAttribute('data-theme');
            localStorage.setItem('theme', 'dark');
        } else {
            htmlEl.setAttribute('data-theme', 'light');
            localStorage.setItem('theme', 'light');
        }
    });

    // ============================================
    // Typing Effect
    // ============================================
    const typedTextEl = document.getElementById('typedText');
    const words = ['Developer', 'Designer', 'Freelancer', 'Programmer'];
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typeSpeed = 100;

    function typeEffect() {
        const currentWord = words[wordIndex];

        if (isDeleting) {
            typedTextEl.textContent = currentWord.substring(0, charIndex - 1);
            charIndex--;
            typeSpeed = 50;
        } else {
            typedTextEl.textContent = currentWord.substring(0, charIndex + 1);
            charIndex++;
            typeSpeed = 100;
        }

        if (!isDeleting && charIndex === currentWord.length) {
            typeSpeed = 2000; // pause at end
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            wordIndex = (wordIndex + 1) % words.length;
            typeSpeed = 400; // pause before next word
        }

        setTimeout(typeEffect, typeSpeed);
    }

    typeEffect();

    // ============================================
    // Mobile Navigation
    // ============================================
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');

    // Create overlay element
    const overlay = document.createElement('div');
    overlay.classList.add('nav-overlay');
    document.body.appendChild(overlay);

    function toggleNav() {
        navToggle.classList.toggle('active');
        navMenu.classList.toggle('open');
        overlay.classList.toggle('active');
        document.body.style.overflow = navMenu.classList.contains('open') ? 'hidden' : '';
    }

    navToggle.addEventListener('click', toggleNav);
    overlay.addEventListener('click', toggleNav);

    // Close nav on link click
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(function (link) {
        link.addEventListener('click', function () {
            if (navMenu.classList.contains('open')) {
                toggleNav();
            }
        });
    });

    // ============================================
    // Header Scroll Effect
    // ============================================
    const header = document.getElementById('header');
    const scrollTopBtn = document.getElementById('scrollTop');

    window.addEventListener('scroll', function () {
        // Header shadow
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        // Scroll to top button visibility
        if (window.scrollY > 400) {
            scrollTopBtn.classList.add('visible');
        } else {
            scrollTopBtn.classList.remove('visible');
        }

        // Animate skill bars when in view
        animateSkillBars();

        // Fade in animations
        animateFadeIn();
    });

    // ============================================
    // Scroll to Top
    // ============================================
    scrollTopBtn.addEventListener('click', function () {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // ============================================
    // Portfolio Filters
    // ============================================
    const filterBtns = document.querySelectorAll('.filter-btn');
    const portfolioItems = document.querySelectorAll('.portfolio-item');

    filterBtns.forEach(function (btn) {
        btn.addEventListener('click', function () {
            // Update active state
            filterBtns.forEach(function (b) { b.classList.remove('active'); });
            btn.classList.add('active');

            const filter = btn.getAttribute('data-filter');

            portfolioItems.forEach(function (item) {
                if (filter === 'all' || item.getAttribute('data-category') === filter) {
                    item.classList.remove('hidden');
                    item.style.animation = 'fadeInUp 0.5s ease forwards';
                } else {
                    item.classList.add('hidden');
                }
            });
        });
    });

    // ============================================
    // Skill Bars Animation
    // ============================================
    let skillsAnimated = false;

    function animateSkillBars() {
        if (skillsAnimated) return;

        const skillsSection = document.getElementById('skills');
        if (!skillsSection) return;

        const rect = skillsSection.getBoundingClientRect();
        const windowHeight = window.innerHeight;

        if (rect.top < windowHeight * 0.8) {
            const progressBars = document.querySelectorAll('.skill-progress');
            progressBars.forEach(function (bar) {
                const width = bar.getAttribute('data-width');
                bar.style.width = width + '%';
            });
            skillsAnimated = true;
        }
    }

    // ============================================
    // Fade In Animation on Scroll
    // ============================================
    // Add fade-in class to sections
    const sections = document.querySelectorAll('.section');
    sections.forEach(function (section) {
        section.classList.add('fade-in');
    });

    function animateFadeIn() {
        const fadeElements = document.querySelectorAll('.fade-in');
        fadeElements.forEach(function (el) {
            const rect = el.getBoundingClientRect();
            const windowHeight = window.innerHeight;

            if (rect.top < windowHeight * 0.85) {
                el.classList.add('visible');
            }
        });
    }

    // Initial check
    animateSkillBars();
    animateFadeIn();

    // ============================================
    // Contact Form
    // ============================================
    const contactForm = document.getElementById('contactForm');

    contactForm.addEventListener('submit', function (e) {
        e.preventDefault();

        const formData = new FormData(contactForm);
        const name = formData.get('name');
        const email = formData.get('email');
        const subject = formData.get('subject');
        const message = formData.get('message');

        // Simple validation
        if (!name || !email || !subject || !message) {
            showNotification('Please fill in all fields.', 'error');
            return;
        }

        // Email validation
        var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            showNotification('Please enter a valid email address.', 'error');
            return;
        }

        // Send the message straight into the Supabase database
        var submitBtn = contactForm.querySelector('.btn-submit');
        submitBtn.textContent = 'Sending...';
        submitBtn.disabled = true;

        if (typeof supabaseClient === 'undefined') {
            showNotification('Form is not connected yet. Please try again later.', 'error');
            submitBtn.textContent = 'Send Message';
            submitBtn.disabled = false;
            return;
        }

        supabaseClient
            .from('contact_messages')
            .insert([{ name: name, email: email, subject: subject, message: message }])
            .then(function (result) {
                submitBtn.textContent = 'Send Message';
                submitBtn.disabled = false;

                if (result.error) {
                    console.error(result.error);
                    showNotification('Something went wrong. Please try again.', 'error');
                    return;
                }

                showNotification('Your message has been sent successfully!', 'success');
                contactForm.reset();
            });
    });

    // ============================================
    // Notification System
    // ============================================
    function showNotification(message, type) {
        // Remove existing notification
        var existing = document.querySelector('.notification');
        if (existing) existing.remove();

        var notification = document.createElement('div');
        notification.className = 'notification';
        notification.style.cssText = 'position:fixed;top:20px;right:20px;padding:15px 25px;border-radius:8px;color:#fff;font-size:0.95rem;z-index:9999;animation:slideIn 0.3s ease;box-shadow:0 5px 20px rgba(0,0,0,0.3);max-width:350px;';

        if (type === 'success') {
            notification.style.background = '#1abc9c';
        } else {
            notification.style.background = '#e74c3c';
        }

        notification.textContent = message;
        document.body.appendChild(notification);

        setTimeout(function () {
            notification.style.opacity = '0';
            notification.style.transition = 'opacity 0.3s ease';
            setTimeout(function () {
                notification.remove();
            }, 300);
        }, 3000);
    }

    // ============================================
    // Smooth Scroll for anchor links
    // ============================================
    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            var targetId = this.getAttribute('href');
            var targetEl = document.querySelector(targetId);
            if (targetEl) {
                var offsetTop = targetEl.offsetTop - 60;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });

});

// Add fadeInUp animation dynamically
var styleSheet = document.createElement('style');
styleSheet.textContent = '@keyframes fadeInUp{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:translateY(0)}}@keyframes slideIn{from{opacity:0;transform:translateX(100px)}to{opacity:1;transform:translateX(0)}}';
document.head.appendChild(styleSheet);
