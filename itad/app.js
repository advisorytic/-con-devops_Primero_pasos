document.addEventListener('DOMContentLoaded', function() {
    // Mobile menu toggle
    const mobileMenuBtn = document.querySelector('.mobile-menu-toggle');
    const mobileMenu = document.createElement('div');
    mobileMenu.className = 'mobile-menu';
    
    // Clone desktop menu for mobile
    const desktopMenu = document.querySelector('.corporate-nav .main-menu').cloneNode(true);
    mobileMenu.appendChild(desktopMenu);
    document.body.appendChild(mobileMenu);
    
    mobileMenuBtn.addEventListener('click', function() {
        document.body.classList.toggle('mobile-menu-open');
        mobileMenu.classList.toggle('active');
        this.classList.toggle('open');
    });

    // Mobile dropdown menus
    const mobileDropdowns = mobileMenu.querySelectorAll('.menu-item-has-children');
    
    mobileDropdowns.forEach(dropdown => {
        const link = dropdown.querySelector('a');
        const subMenu = dropdown.querySelector('.sub-menu');
        const icon = dropdown.querySelector('.dropdown-icon');
        
        if (subMenu) {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                subMenu.classList.toggle('active');
                icon.classList.toggle('fa-chevron-up');
                icon.classList.toggle('fa-chevron-down');
            });
        }
    });

    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            // Close mobile menu if open
            if (mobileMenu.classList.contains('active')) {
                document.body.classList.remove('mobile-menu-open');
                mobileMenu.classList.remove('active');
                mobileMenuBtn.classList.remove('open');
            }
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            e.preventDefault();
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                const headerHeight = document.querySelector('.corporate-header').offsetHeight;
                const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Sticky header with scroll effect
    const header = document.querySelector('.corporate-header');
    let lastScroll = 0;
    
    window.addEventListener('scroll', function() {
        const currentScroll = window.pageYOffset;
        const heroHeight = document.querySelector('.corporate-hero').offsetHeight;
        
        if (currentScroll <= 0) {
            header.classList.remove('scroll-up');
            return;
        }
        
        if (currentScroll > lastScroll && currentScroll > heroHeight && !header.classList.contains('scroll-down')) {
            // Scroll down
            header.classList.remove('scroll-up');
            header.classList.add('scroll-down');
        } else if (currentScroll < lastScroll && header.classList.contains('scroll-down')) {
            // Scroll up
            header.classList.remove('scroll-down');
            header.classList.add('scroll-up');
        }
        
        lastScroll = currentScroll;
    });

    // Form submission with validation
    const contactForm = document.querySelector('.corporate-form');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Basic validation
            const requiredFields = this.querySelectorAll('[required]');
            let isValid = true;
            
            requiredFields.forEach(field => {
                if (!field.value.trim()) {
                    field.style.borderColor = '#dc3545';
                    isValid = false;
                } else {
                    field.style.borderColor = '#e9ecef';
                }
            });
            
            if (isValid) {
                // Here you would typically send the form data to a server
                const submitBtn = this.querySelector('button[type="submit"]');
                const originalText = submitBtn.innerHTML;
                
                // Simulate form submission
                submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Enviando...';
                submitBtn.disabled = true;
                
                setTimeout(() => {
                    submitBtn.innerHTML = '<i class="fas fa-check"></i> Enviado';
                    
                    // Show success message
                    const successMessage = document.createElement('div');
                    successMessage.className = 'form-success';
                    successMessage.innerHTML = '<i class="fas fa-check-circle"></i> Gracias por su mensaje. Nos pondremos en contacto con usted pronto.';
                    this.parentNode.insertBefore(successMessage, this.nextSibling);
                    
                    // Reset form after 3 seconds
                    setTimeout(() => {
                        this.reset();
                        submitBtn.innerHTML = originalText;
                        submitBtn.disabled = false;
                        successMessage.remove();
                    }, 3000);
                }, 1500);
            } else {
                // Show error message
                const errorMessage = document.createElement('div');
                errorMessage.className = 'form-error';
                errorMessage.innerHTML = '<i class="fas fa-exclamation-circle"></i> Por favor complete todos los campos requeridos.';
                
                const existingError = this.querySelector('.form-error');
                if (existingError) {
                    existingError.remove();
                }
                
                this.insertBefore(errorMessage, this.firstChild);
            }
        });
    }

    // Add animation to elements when they come into view
    const animateOnScroll = function() {
        const elements = document.querySelectorAll('.service-card, .industry-card');
        
        elements.forEach(element => {
            const elementPosition = element.getBoundingClientRect().top;
            const windowHeight = window.innerHeight;
            
            if (elementPosition < windowHeight - 100) {
                element.classList.add('animate');
            }
        });
    };
    
    // Run once on load
    animateOnScroll();
    
    // Run on scroll
    window.addEventListener('scroll', animateOnScroll);
});