// Project 5395 - Main JavaScript
// Handles navigation, FAQ accordion, and interactive features

document.addEventListener('DOMContentLoaded', function() {
  // Mobile Navigation Toggle
  initMobileNav();

  // FAQ Accordion
  initFAQ();

  // Smooth Scrolling for Anchor Links
  initSmoothScroll();

  console.log('Project 5395 website initialized');
});

/**
 * Initialize mobile navigation toggle
 */
function initMobileNav() {
  const menuToggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('#main-nav');

  if (!menuToggle || !nav) return;

  menuToggle.addEventListener('click', function() {
    const isExpanded = nav.classList.toggle('active');

    // Update ARIA attribute
    menuToggle.setAttribute('aria-expanded', isExpanded);

    // Announce to screen readers
    const announcement = isExpanded ? 'Navigation menu opened' : 'Navigation menu closed';
    announceToScreenReader(announcement);
  });

  // Close menu when clicking a nav link
  const navLinks = nav.querySelectorAll('a');
  navLinks.forEach(link => {
    link.addEventListener('click', function() {
      nav.classList.remove('active');
      menuToggle.setAttribute('aria-expanded', 'false');
    });
  });

  // Close menu when clicking outside
  document.addEventListener('click', function(event) {
    if (!nav.contains(event.target) && !menuToggle.contains(event.target)) {
      if (nav.classList.contains('active')) {
        nav.classList.remove('active');
        menuToggle.setAttribute('aria-expanded', 'false');
      }
    }
  });

  // Handle escape key to close menu
  document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape' && nav.classList.contains('active')) {
      nav.classList.remove('active');
      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.focus();
    }
  });
}

/**
 * Initialize FAQ accordion functionality
 */
function initFAQ() {
  const faqQuestions = document.querySelectorAll('.faq-question');

  if (!faqQuestions.length) return;

  faqQuestions.forEach(question => {
    question.addEventListener('click', function() {
      const answer = this.nextElementSibling;
      const isActive = this.classList.contains('active');

      // Close all other FAQs (optional: comment out for multiple open at once)
      // faqQuestions.forEach(q => {
      //   q.classList.remove('active');
      //   q.nextElementSibling.classList.remove('active');
      //   q.setAttribute('aria-expanded', 'false');
      // });

      // Toggle current FAQ
      this.classList.toggle('active');
      answer.classList.toggle('active');

      // Update ARIA attribute
      const expanded = !isActive;
      this.setAttribute('aria-expanded', expanded);

      // Announce to screen readers
      const announcement = expanded
        ? `Expanded: ${this.textContent}`
        : `Collapsed: ${this.textContent}`;
      announceToScreenReader(announcement);
    });

    // Keyboard support for FAQ
    question.addEventListener('keydown', function(event) {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        this.click();
      }
    });
  });
}

/**
 * Initialize smooth scrolling for anchor links
 */
function initSmoothScroll() {
  const links = document.querySelectorAll('a[href^="#"]');

  links.forEach(link => {
    link.addEventListener('click', function(event) {
      const targetId = this.getAttribute('href');

      // Skip if it's just "#"
      if (targetId === '#') return;

      const targetElement = document.querySelector(targetId);

      if (targetElement) {
        event.preventDefault();

        targetElement.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });

        // Set focus to target for accessibility
        targetElement.setAttribute('tabindex', '-1');
        targetElement.focus();
      }
    });
  });
}

/**
 * Announce text to screen readers
 * @param {string} message - Message to announce
 */
function announceToScreenReader(message) {
  // Create or get existing live region
  let liveRegion = document.getElementById('sr-live-region');

  if (!liveRegion) {
    liveRegion = document.createElement('div');
    liveRegion.id = 'sr-live-region';
    liveRegion.className = 'sr-only';
    liveRegion.setAttribute('aria-live', 'polite');
    liveRegion.setAttribute('aria-atomic', 'true');
    document.body.appendChild(liveRegion);
  }

  // Clear and set message
  liveRegion.textContent = '';
  setTimeout(() => {
    liveRegion.textContent = message;
  }, 100);
}

/**
 * Utility: Debounce function for performance
 * @param {Function} func - Function to debounce
 * @param {number} wait - Wait time in milliseconds
 */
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

// Viewport height fix for mobile browsers
// Handles mobile browser address bar hiding/showing
function setViewportHeight() {
  const vh = window.innerHeight * 0.01;
  document.documentElement.style.setProperty('--vh', `${vh}px`);
}

setViewportHeight();
window.addEventListener('resize', debounce(setViewportHeight, 150));
