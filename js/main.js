/**
 * Kayla Kamm Studio - Main JavaScript
 * Implements essential interactivity for the website MVP
 */

// ============================================
// UTILITY: Check for reduced motion preference
// ============================================

const prefersReducedMotion = () => {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
};

// ============================================
// TASK 4.1: SCROLL ANIMATIONS
// Intersection Observer for fade-in animations
// ============================================

/**
 * Initialize scroll animations for sections
 * Fades in sections as they enter the viewport
 * Respects prefers-reduced-motion
 */
function initScrollAnimations() {
  // Skip animations if user prefers reduced motion
  if (prefersReducedMotion()) {
    return;
  }

  // Select all sections to animate
  const sections = document.querySelectorAll('#about, #projects, #contact');

  // Add initial hidden state via CSS class
  sections.forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(20px)';
    section.style.transition = 'opacity 600ms ease-out, transform 600ms ease-out';
  });

  // Intersection Observer configuration
  const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.15 // Trigger when 15% of section is visible
  };

  // Callback function when section intersects
  const observerCallback = (entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        // Fade in the section
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';

        // Stop observing this section (only animate once)
        observer.unobserve(entry.target);
      }
    });
  };

  // Create observer
  const observer = new IntersectionObserver(observerCallback, observerOptions);

  // Observe all sections
  sections.forEach(section => {
    observer.observe(section);
  });

  // Staggered animation for project cards
  initProjectCardAnimations();
}

/**
 * Initialize staggered fade-in for project cards
 */
function initProjectCardAnimations() {
  const projectCards = document.querySelectorAll('.project-card');

  if (projectCards.length === 0) return;

  // Add initial hidden state
  projectCards.forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'opacity 600ms ease-out, transform 600ms ease-out';
  });

  // Observer for project cards with stagger
  const cardObserverOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
  };

  const cardObserverCallback = (entries, observer) => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        // Stagger delay: 50ms per card
        const delay = index * 50;

        setTimeout(() => {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
        }, delay);

        observer.unobserve(entry.target);
      }
    });
  };

  const cardObserver = new IntersectionObserver(cardObserverCallback, cardObserverOptions);

  projectCards.forEach(card => {
    cardObserver.observe(card);
  });
}

// ============================================
// TASK 4.2: FORM VALIDATION & SUBMISSION
// Client-side validation and FormSpree integration
// ============================================

/**
 * Initialize contact form validation and submission
 */
function initContactForm() {
  const form = document.querySelector('.contact-form');

  if (!form) return;

  // Form fields
  const nameInput = document.getElementById('name');
  const emailInput = document.getElementById('email');
  const subjectSelect = document.getElementById('subject');
  const messageTextarea = document.getElementById('message');
  const submitButton = form.querySelector('button[type="submit"]');

  /**
   * Validate individual field
   */
  function validateField(field) {
    const fieldType = field.type || field.tagName.toLowerCase();
    const value = field.value.trim();
    let isValid = true;
    let errorMessage = '';

    // Clear previous error
    clearFieldError(field);

    // Name validation
    if (field === nameInput) {
      if (value.length === 0) {
        isValid = false;
        errorMessage = 'Name is required';
      } else if (value.length < 2) {
        isValid = false;
        errorMessage = 'Name must be at least 2 characters';
      } else if (/\d/.test(value)) {
        isValid = false;
        errorMessage = 'Name should not contain numbers';
      }
    }

    // Email validation
    if (field === emailInput) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (value.length === 0) {
        isValid = false;
        errorMessage = 'Email is required';
      } else if (!emailRegex.test(value)) {
        isValid = false;
        errorMessage = 'Please enter a valid email address';
      }
    }

    // Subject validation
    if (field === subjectSelect) {
      if (value === '') {
        isValid = false;
        errorMessage = 'Please select a subject';
      }
    }

    // Message validation
    if (field === messageTextarea) {
      if (value.length === 0) {
        isValid = false;
        errorMessage = 'Message is required';
      } else if (value.length < 10) {
        isValid = false;
        errorMessage = 'Message must be at least 10 characters';
      }
    }

    // Display error if invalid
    if (!isValid) {
      showFieldError(field, errorMessage);
    }

    return isValid;
  }

  /**
   * Show error message for a field
   */
  function showFieldError(field, message) {
    const fieldContainer = field.closest('.form-field');

    // Add error class to field
    field.classList.add('error');
    field.setAttribute('aria-invalid', 'true');

    // Create error message element
    const errorElement = document.createElement('span');
    errorElement.className = 'field-error';
    errorElement.textContent = message;
    errorElement.setAttribute('role', 'alert');

    // Insert error message after field
    fieldContainer.appendChild(errorElement);

    // Associate error with field for screen readers
    const errorId = `${field.id}-error`;
    errorElement.id = errorId;
    field.setAttribute('aria-describedby', errorId);
  }

  /**
   * Clear error message for a field
   */
  function clearFieldError(field) {
    const fieldContainer = field.closest('.form-field');
    const existingError = fieldContainer.querySelector('.field-error');

    if (existingError) {
      existingError.remove();
    }

    field.classList.remove('error');
    field.removeAttribute('aria-invalid');
    field.removeAttribute('aria-describedby');
  }

  /**
   * Validate entire form
   */
  function validateForm() {
    const fields = [nameInput, emailInput, subjectSelect, messageTextarea];
    let isFormValid = true;

    fields.forEach(field => {
      if (!validateField(field)) {
        isFormValid = false;
      }
    });

    return isFormValid;
  }

  /**
   * Handle form submission
   */
  async function handleSubmit(event) {
    event.preventDefault();

    // Validate form
    if (!validateForm()) {
      // Focus first error field
      const firstError = form.querySelector('[aria-invalid="true"]');
      if (firstError) {
        firstError.focus();
      }
      return;
    }

    // Disable submit button and show loading state
    submitButton.disabled = true;
    const originalButtonText = submitButton.textContent;
    submitButton.textContent = 'Sending...';

    // Prepare form data
    const formData = new FormData(form);

    try {
      // Note: Replace with actual FormSpree endpoint or backend URL
      // For now, this is a placeholder that will need to be configured
      const response = await fetch(form.action || '#', {
        method: 'POST',
        body: formData,
        headers: {
          'Accept': 'application/json'
        }
      });

      if (response.ok) {
        // Success - show success message
        showSuccessMessage();
        form.reset();
      } else {
        // Server error
        throw new Error('Server error');
      }
    } catch (error) {
      // Network or server error
      showErrorMessage();
    } finally {
      // Re-enable submit button
      submitButton.disabled = false;
      submitButton.textContent = originalButtonText;
    }
  }

  /**
   * Show success message
   */
  function showSuccessMessage() {
    const successMessage = document.createElement('div');
    successMessage.className = 'form-message form-message--success';
    successMessage.setAttribute('role', 'alert');
    successMessage.innerHTML = `
      <p><strong>Thank you!</strong> Your message has been sent. We'll respond soon.</p>
    `;

    // Replace form with success message
    form.style.display = 'none';
    form.parentElement.insertBefore(successMessage, form);
  }

  /**
   * Show error message
   */
  function showErrorMessage() {
    const errorMessage = document.createElement('div');
    errorMessage.className = 'form-message form-message--error';
    errorMessage.setAttribute('role', 'alert');
    errorMessage.innerHTML = `
      <p><strong>Something went wrong.</strong> Please try emailing us directly at <a href="mailto:hello@kaylakammstudio.com">hello@kaylakammstudio.com</a></p>
    `;

    // Insert error message before form
    form.parentElement.insertBefore(errorMessage, form);

    // Remove error message after 10 seconds
    setTimeout(() => {
      errorMessage.remove();
    }, 10000);
  }

  // Add blur validation to fields
  [nameInput, emailInput, subjectSelect, messageTextarea].forEach(field => {
    field.addEventListener('blur', () => validateField(field));
  });

  // Add form submit handler
  form.addEventListener('submit', handleSubmit);
}

// ============================================
// TASK 4.3: SMOOTH SCROLL & ACTIVE NAV
// Smooth scrolling and active section detection
// ============================================

/**
 * Initialize smooth scroll behavior for navigation links
 */
function initSmoothScroll() {
  const navLinks = document.querySelectorAll('a[href^="#"]');

  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');

      // Skip if href is just "#"
      if (href === '#') return;

      const targetId = href.substring(1);
      const targetSection = document.getElementById(targetId);

      if (targetSection) {
        e.preventDefault();

        // Smooth scroll to target
        if (prefersReducedMotion()) {
          // Instant scroll for reduced motion preference
          targetSection.scrollIntoView();
        } else {
          // Smooth scroll
          targetSection.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          });
        }

        // Close mobile menu if open
        closeMobileMenu();
      }
    });
  });
}

/**
 * Initialize sticky navigation behavior
 * Adds sticky class after scrolling past hero
 */
function initStickyNav() {
  const nav = document.querySelector('.nav');
  const hero = document.getElementById('hero');

  if (!nav || !hero) return;

  // Observer for hero section
  const heroObserverOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0
  };

  const heroObserverCallback = (entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) {
        // Hero is out of view - make nav sticky
        nav.classList.add('nav--sticky');
      } else {
        // Hero is in view - remove sticky
        nav.classList.remove('nav--sticky');
      }
    });
  };

  const heroObserver = new IntersectionObserver(heroObserverCallback, heroObserverOptions);
  heroObserver.observe(hero);
}

/**
 * Initialize active section indicator in navigation
 * Updates active nav link based on scroll position
 */
function initActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  if (sections.length === 0 || navLinks.length === 0) return;

  const observerOptions = {
    root: null,
    rootMargin: '-50% 0px -50% 0px', // Trigger when section is in middle of viewport
    threshold: 0
  };

  const observerCallback = (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const sectionId = entry.target.id;

        // Remove active class from all nav links
        navLinks.forEach(link => {
          link.classList.remove('active');
        });

        // Add active class to corresponding nav link
        const activeLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);
        if (activeLink) {
          activeLink.classList.add('active');
        }

        // Also update mobile nav links
        const activeMobileLink = document.querySelector(`.nav-drawer-link[href="#${sectionId}"]`);
        if (activeMobileLink) {
          activeMobileLink.classList.add('active');
        }
      }
    });
  };

  const observer = new IntersectionObserver(observerCallback, observerOptions);

  sections.forEach(section => {
    observer.observe(section);
  });
}

// ============================================
// TASK 4.4: MOBILE MENU FUNCTIONALITY
// Hamburger menu toggle, drawer, overlay, and interactions
// ============================================

/**
 * Initialize mobile menu functionality
 */
function initMobileMenu() {
  const navToggle = document.querySelector('.nav-toggle');
  const navDrawer = document.querySelector('.nav-drawer');
  const navClose = document.querySelector('.nav-close');
  const navOverlay = document.querySelector('.nav-overlay');
  const navDrawerLinks = document.querySelectorAll('.nav-drawer-link');
  const body = document.body;

  if (!navToggle || !navDrawer || !navOverlay) return;

  /**
   * Open mobile menu
   */
  function openMobileMenu() {
    navToggle.setAttribute('aria-expanded', 'true');
    navDrawer.classList.add('is-open');
    navOverlay.classList.add('is-visible');
    body.classList.add('menu-open');

    // Trap focus in menu
    trapFocus(navDrawer);
  }

  /**
   * Close mobile menu
   */
  function closeMobileMenu() {
    navToggle.setAttribute('aria-expanded', 'false');
    navDrawer.classList.remove('is-open');
    navOverlay.classList.remove('is-visible');
    body.classList.remove('menu-open');

    // Return focus to toggle button
    navToggle.focus();
  }

  /**
   * Toggle mobile menu
   */
  function toggleMobileMenu() {
    const isOpen = navToggle.getAttribute('aria-expanded') === 'true';

    if (isOpen) {
      closeMobileMenu();
    } else {
      openMobileMenu();
    }
  }

  /**
   * Trap focus within menu when open
   */
  function trapFocus(element) {
    const focusableElements = element.querySelectorAll(
      'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
    );

    if (focusableElements.length === 0) return;

    const firstFocusable = focusableElements[0];
    const lastFocusable = focusableElements[focusableElements.length - 1];

    // Focus first element
    firstFocusable.focus();

    // Handle tab key
    element.addEventListener('keydown', function handleTabKey(e) {
      if (e.key !== 'Tab') return;

      if (e.shiftKey) {
        // Shift + Tab: going backwards
        if (document.activeElement === firstFocusable) {
          e.preventDefault();
          lastFocusable.focus();
        }
      } else {
        // Tab: going forwards
        if (document.activeElement === lastFocusable) {
          e.preventDefault();
          firstFocusable.focus();
        }
      }
    });
  }

  // Event listeners
  navToggle.addEventListener('click', toggleMobileMenu);

  if (navClose) {
    navClose.addEventListener('click', closeMobileMenu);
  }

  navOverlay.addEventListener('click', closeMobileMenu);

  // Close menu when clicking on a nav link
  navDrawerLinks.forEach(link => {
    link.addEventListener('click', closeMobileMenu);
  });

  // Close menu on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      const isOpen = navToggle.getAttribute('aria-expanded') === 'true';
      if (isOpen) {
        closeMobileMenu();
      }
    }
  });
}

/**
 * Exported function to close mobile menu
 * Used by smooth scroll function
 */
function closeMobileMenu() {
  const navToggle = document.querySelector('.nav-toggle');
  const navDrawer = document.querySelector('.nav-drawer');
  const navOverlay = document.querySelector('.nav-overlay');
  const body = document.body;

  if (!navToggle || !navDrawer || !navOverlay) return;

  navToggle.setAttribute('aria-expanded', 'false');
  navDrawer.classList.remove('is-open');
  navOverlay.classList.remove('is-visible');
  body.classList.remove('menu-open');
}

// ============================================
// INITIALIZATION
// Run all functions when DOM is ready
// ============================================

/**
 * Initialize all functionality
 */
function init() {
  // Task 4.1: Scroll animations
  initScrollAnimations();

  // Task 4.2: Form validation and submission
  initContactForm();

  // Task 4.3: Smooth scroll and active navigation
  initSmoothScroll();
  initStickyNav();
  initActiveNav();

  // Task 4.4: Mobile menu
  initMobileMenu();
}

// Run initialization when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  // DOM already loaded
  init();
}
