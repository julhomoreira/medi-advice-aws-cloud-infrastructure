/* =========================================================
   Medi-Advice — Front-end behaviour (vanilla JavaScript)
   1. Mobile navigation toggle   2. Active link highlighting
   3. Contact form validation (demonstration only)
   4. Footer year
   No data is sent, stored or transmitted by this script.
   ========================================================= */

(function () {
  'use strict';

  /* ---------- 1. Mobile navigation toggle ---------- */
  var navToggle = document.getElementById('nav-toggle');
  var siteNav = document.getElementById('site-nav');

  function setNavOpen(isOpen) {
    if (!navToggle || !siteNav) return;
    navToggle.setAttribute('aria-expanded', String(isOpen));
    navToggle.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
    siteNav.classList.toggle('is-open', isOpen);
  }

  if (navToggle && siteNav) {
    navToggle.addEventListener('click', function () {
      var isOpen = navToggle.getAttribute('aria-expanded') === 'true';
      setNavOpen(!isOpen);
    });

    // Close the menu after choosing a link (mobile)
    siteNav.addEventListener('click', function (event) {
      if (event.target.closest('a')) {
        setNavOpen(false);
      }
    });

    // Close with the Escape key and return focus to the toggle
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && navToggle.getAttribute('aria-expanded') === 'true') {
        setNavOpen(false);
        navToggle.focus();
      }
    });

    // Reset the menu state when the viewport grows to desktop size
    window.matchMedia('(min-width: 901px)').addEventListener('change', function (event) {
      if (event.matches) setNavOpen(false);
    });
  }

  /* ---------- 2. Active link highlighting on scroll ---------- */
  var navLinks = document.querySelectorAll('.nav-link');
  var sectionIds = ['home', 'about', 'services', 'how-it-works', 'contact'];

  if ('IntersectionObserver' in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          navLinks.forEach(function (link) {
            var isCurrent = link.getAttribute('href') === '#' + entry.target.id;
            if (isCurrent) {
              link.setAttribute('aria-current', 'page');
            } else {
              link.removeAttribute('aria-current');
            }
          });
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });

    sectionIds.forEach(function (id) {
      var section = document.getElementById(id);
      if (section) observer.observe(section);
    });
  }

  /* ---------- 3. Contact form validation (demonstration only) ---------- */
  var form = document.getElementById('contact-form');
  var statusEl = document.getElementById('form-status');

  var EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  var rules = {
    name: {
      validate: function (value) {
        if (!value) return 'Please enter your full name.';
        if (value.length < 2) return 'Your name must be at least 2 characters long.';
        return '';
      }
    },
    email: {
      validate: function (value) {
        if (!value) return 'Please enter your email address.';
        if (!EMAIL_PATTERN.test(value)) return 'Please enter a valid email address, for example name@example.com.';
        return '';
      }
    },
    subject: {
      validate: function (value) {
        if (!value) return 'Please enter a subject.';
        if (value.length < 3) return 'The subject must be at least 3 characters long.';
        return '';
      }
    },
    message: {
      validate: function (value) {
        if (!value) return 'Please enter a message.';
        if (value.length < 10) return 'Your message must be at least 10 characters long.';
        return '';
      }
    }
  };

  function showFieldError(field, message) {
    var errorEl = document.getElementById(field.id + '-error');
    field.setAttribute('aria-invalid', message ? 'true' : 'false');
    if (errorEl) errorEl.textContent = message;
  }

  function validateField(field) {
    var rule = rules[field.name];
    if (!rule) return true;
    var message = rule.validate(field.value.trim());
    showFieldError(field, message);
    return message === '';
  }

  function setStatus(text, type) {
    if (!statusEl) return;
    statusEl.textContent = text;
    statusEl.classList.remove('is-success', 'is-error');
    if (type) statusEl.classList.add('is-' + type);
  }

  if (form) {
    var fields = Array.prototype.slice.call(form.querySelectorAll('input, textarea'));

    // Validate each field when the user leaves it
    fields.forEach(function (field) {
      field.addEventListener('blur', function () {
        if (field.value.trim() !== '' || field.getAttribute('aria-invalid') === 'true') {
          validateField(field);
        }
      });

      // Clear the error as soon as the user corrects the value
      field.addEventListener('input', function () {
        if (field.getAttribute('aria-invalid') === 'true') {
          validateField(field);
        }
      });
    });

    form.addEventListener('submit', function (event) {
      event.preventDefault();

      var firstInvalid = null;
      fields.forEach(function (field) {
        var isValid = validateField(field);
        if (!isValid && !firstInvalid) firstInvalid = field;
      });

      if (firstInvalid) {
        setStatus('Please correct the highlighted fields and try again.', 'error');
        firstInvalid.focus();
        return;
      }

      // Demonstration only: nothing is sent, stored or transmitted.
      setStatus('Thank you. This is a demonstration only, so your message has not been sent or stored.', 'success');
      form.reset();
      fields.forEach(function (field) {
        field.setAttribute('aria-invalid', 'false');
      });
    });
  }

  /* ---------- 4. Footer year ---------- */
  var yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();
