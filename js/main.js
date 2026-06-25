/**
 * Main Javascript for Portfolio
 * Focuses on Accessibility and Progressive Enhancement
 */

document.addEventListener('DOMContentLoaded', () => {
    initFormValidation();
    initSmoothScroll();
    initAriaInteractions();
});

/**
 * Handle Accessible Form Validation
 */
function initFormValidation() {
    const form = document.getElementById('contact-form');
    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        let isValid = true;
        const status = document.getElementById('form-status');
        
        // Reset errors
        document.querySelectorAll('.error-msg').forEach(msg => msg.textContent = '');
        
        // Validate Name
        const name = document.getElementById('full-name');
        if (!name.value.trim()) {
            document.getElementById('name-error').textContent = 'Please enter your full name.';
            name.setAttribute('aria-invalid', 'true');
            isValid = false;
        } else {
            name.setAttribute('aria-invalid', 'false');
        }

        // Validate Email
        const email = document.getElementById('email');
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(email.value)) {
            document.getElementById('email-error').textContent = 'Please enter a valid email address.';
            email.setAttribute('aria-invalid', 'true');
            isValid = false;
        } else {
            email.setAttribute('aria-invalid', 'false');
        }

        // Validate Message
        const message = document.getElementById('message');
        if (!message.value.trim()) {
            document.getElementById('message-error').textContent = 'Please enter a message.';
            message.setAttribute('aria-invalid', 'true');
            isValid = false;
        } else {
            message.setAttribute('aria-invalid', 'false');
        }

        if (isValid) {
            status.textContent = 'Thank you! Your message has been sent successfully.';
            status.style.color = '#10b981';
            form.reset();
            // In a real app, you'd send data to a server here
        } else {
            status.textContent = 'Please fix the errors above before submitting.';
            status.style.color = '#ef4444';
        }
    });

    // Remove aria-invalid on input
    form.querySelectorAll('input, textarea').forEach(input => {
        input.addEventListener('input', () => {
            if (input.hasAttribute('aria-invalid')) {
                input.removeAttribute('aria-invalid');
                const errorId = `${input.id}-error`;
                const errorSpan = document.getElementById(errorId);
                if (errorSpan) errorSpan.textContent = '';
            }
        });
    });
}

/**
 * Smooth Scrolling with Focus Management
 */
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({ behavior: 'smooth' });
                targetElement.setAttribute('tabindex', '-1');
                targetElement.focus();
            }
        });
    });
}

/**
 * Additional ARIA Interactions
 */
function initAriaInteractions() {
    // Current page indicator logic (already handled by server/manual build usually)
    // but we can add subtle enhancements here if needed.
}
