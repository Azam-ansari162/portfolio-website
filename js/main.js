/**
 * Mohd. Azam — Portfolio Core JavaScript
 * Vanilla JS module handling theme persistence, responsive navigation,
 * active link state, back-to-top scrolling, project filtering, and form feedback.
 */

(function () {
  'use strict';

  const THEME_STORAGE_KEY = 'portfolio-theme';
  const MOBILE_BREAKPOINT = 768;

  /**
   * Safely read a value from localStorage.
   * @param {string} key
   * @returns {string | null}
   */
  function getStoredValue(key) {
    try {
      return window.localStorage.getItem(key);
    } catch {
      return null;
    }
  }

  /**
   * Safely persist a value to localStorage.
   * @param {string} key
   * @param {string} value
   */
  function setStoredValue(key, value) {
    try {
      window.localStorage.setItem(key, value);
    } catch {
      // Storage unavailable (e.g., private browsing restrictions)
    }
  }

  /**
   * Apply the active color theme ('dark' or 'light') to the document root.
   * @param {'dark' | 'light'} theme
   * @param {HTMLButtonElement | null} toggleButton
   */
  function applyTheme(theme, toggleButton) {
    const resolvedTheme = theme === 'light' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', resolvedTheme);

    if (toggleButton) {
      const isLight = resolvedTheme === 'light';
      toggleButton.setAttribute('aria-pressed', String(isLight));
      toggleButton.setAttribute(
        'aria-label',
        isLight ? 'Switch to dark mode' : 'Switch to light mode'
      );
      toggleButton.setAttribute(
        'title',
        isLight ? 'Switch to dark mode' : 'Switch to light mode'
      );
    }
  }

  /**
   * Initialize dark-mode-first theme toggle with localStorage persistence.
   */
  function initThemeToggle() {
    const toggleButton = document.getElementById('theme-toggle');
    const savedTheme = getStoredValue(THEME_STORAGE_KEY);
    const initialTheme = savedTheme === 'light' ? 'light' : 'dark';

    applyTheme(initialTheme, toggleButton);

    if (!toggleButton) return;

    toggleButton.addEventListener('click', function () {
      const current = document.documentElement.getAttribute('data-theme');
      const nextTheme = current === 'light' ? 'dark' : 'light';
      applyTheme(nextTheme, toggleButton);
      setStoredValue(THEME_STORAGE_KEY, nextTheme);
    });
  }

  /**
   * Initialize collapsible mobile navigation drawer and keyboard/outside-click handling.
   */
  function initMobileNav() {
    const navToggle = document.getElementById('nav-toggle');
    const primaryNav = document.getElementById('primary-nav');

    if (!navToggle || !primaryNav) return;

    function setMenuOpen(isOpen) {
      primaryNav.classList.toggle('is-open', isOpen);
      navToggle.setAttribute('aria-expanded', String(isOpen));
      navToggle.setAttribute(
        'aria-label',
        isOpen ? 'Close navigation menu' : 'Open navigation menu'
      );
    }

    navToggle.addEventListener('click', function () {
      const currentlyOpen = navToggle.getAttribute('aria-expanded') === 'true';
      setMenuOpen(!currentlyOpen);
    });

    // Close menu when a navigation link is clicked
    primaryNav.querySelectorAll('.nav__link').forEach(function (link) {
      link.addEventListener('click', function () {
        setMenuOpen(false);
      });
    });

    // Close menu when clicking outside the header/nav area
    document.addEventListener('click', function (event) {
      const isOpen = navToggle.getAttribute('aria-expanded') === 'true';
      if (!isOpen) return;

      const target = event.target;
      if (
        target instanceof Node &&
        !primaryNav.contains(target) &&
        !navToggle.contains(target)
      ) {
        setMenuOpen(false);
      }
    });

    // Close menu on Escape key and restore focus to the toggle button
    document.addEventListener('keydown', function (event) {
      if (
        event.key === 'Escape' &&
        navToggle.getAttribute('aria-expanded') === 'true'
      ) {
        setMenuOpen(false);
        navToggle.focus();
      }
    });

    // Reset mobile menu state when resizing above mobile breakpoint
    window.addEventListener('resize', function () {
      if (window.innerWidth > MOBILE_BREAKPOINT) {
        setMenuOpen(false);
      }
    });
  }

  /**
   * Synchronize active navigation link styling with the current page path.
   * Supports both `.html` filenames and clean URLs on static hosts (Vercel / GitHub Pages).
   */
  function initActiveNav() {
    const rawSegment = window.location.pathname.split('/').pop() || 'index';
    const normalizedCurrent = rawSegment.replace(/\.html$/i, '') || 'index';
    const knownPages = ['index', 'about', 'projects', 'contact'];

    if (!knownPages.includes(normalizedCurrent)) {
      return;
    }

    document.querySelectorAll('#primary-nav .nav__link').forEach(function (link) {
      const href = link.getAttribute('href');
      if (!href) return;

      const normalizedHref = href.replace(/\.html$/i, '');
      const isCurrent = normalizedHref === normalizedCurrent;
      link.classList.toggle('nav__link--active', isCurrent);
      if (isCurrent) {
        link.setAttribute('aria-current', 'page');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  }

  /**
   * Initialize smooth scroll-to-top button in the persistent footer.
   */
  function initBackToTop() {
    const backToTopBtn = document.getElementById('back-to-top');
    if (!backToTopBtn) return;

    backToTopBtn.addEventListener('click', function () {
      const prefersReducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches;

      window.scrollTo({
        top: 0,
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
      });
    });
  }

  /**
   * Populate the current year inside the footer copyright notice.
   */
  function initFooterYear() {
    const yearEl = document.getElementById('current-year');
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }
  }

  /**
   * Initialize category filter controls on the Projects page.
   */
  function initProjectFilters() {
    const filterButtons = document.querySelectorAll('[data-filter]');
    const projectCards = document.querySelectorAll('[data-category]');
    const filterCount = document.getElementById('filter-count');

    if (!filterButtons.length || !projectCards.length) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    function updateCount(visibleCount, totalCount) {
      if (!filterCount) return;
      filterCount.textContent =
        'Showing ' +
        visibleCount +
        ' of ' +
        totalCount +
        (visibleCount === 1 ? ' project' : ' projects');
    }

    updateCount(projectCards.length, projectCards.length);

    filterButtons.forEach(function (button) {
      button.addEventListener('click', function () {
        const selected = button.getAttribute('data-filter') || 'all';
        let visibleCount = 0;

        filterButtons.forEach(function (btn) {
          btn.setAttribute('aria-pressed', String(btn === button));
        });

        projectCards.forEach(function (card) {
          const categories = (card.getAttribute('data-category') || '').split(/\s+/);
          const shouldShow = selected === 'all' || categories.includes(selected);

          card.classList.remove('is-entering');
          card.hidden = !shouldShow;

          if (shouldShow) {
            visibleCount += 1;
            if (!prefersReducedMotion) {
              // Force reflow so the subtle entrance animation replays cleanly
              void card.offsetWidth;
              card.classList.add('is-entering');
            }
          }
        });

        updateCount(visibleCount, projectCards.length);
      });
    });
  }

  /**
   * Initialize one-click email copy button with toast notification feedback.
   */
  function initCopyEmail() {
    const copyButton = document.getElementById('copy-email-btn');
    const toast = document.getElementById('copy-toast');

    if (!copyButton) return;

    const labelEl = copyButton.querySelector('span');
    const defaultLabel = labelEl ? labelEl.textContent : 'Copy Email';
    let toastTimer = null;

    function showToast(message) {
      if (!toast) return;
      toast.textContent = message;
      toast.hidden = false;
      // Trigger transition after unhiding
      window.requestAnimationFrame(function () {
        toast.classList.add('is-visible');
      });

      if (toastTimer) {
        window.clearTimeout(toastTimer);
      }

      toastTimer = window.setTimeout(function () {
        toast.classList.remove('is-visible');
        window.setTimeout(function () {
          toast.hidden = true;
        }, 200);
      }, 2600);
    }

    function fallbackCopy(text) {
      const helper = document.createElement('textarea');
      helper.value = text;
      helper.setAttribute('readonly', '');
      helper.style.position = 'fixed';
      helper.style.opacity = '0';
      document.body.appendChild(helper);
      helper.select();
      try {
        document.execCommand('copy');
      } finally {
        document.body.removeChild(helper);
      }
    }

    copyButton.addEventListener('click', function () {
      const email = copyButton.getAttribute('data-copy-email') || '';
      if (!email) return;

      const onCopied = function () {
        if (labelEl) {
          labelEl.textContent = 'Copied!';
          window.setTimeout(function () {
            labelEl.textContent = defaultLabel;
          }, 2000);
        }
        showToast('Copied to clipboard: ' + email);
      };

      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard
          .writeText(email)
          .then(onCopied)
          .catch(function () {
            fallbackCopy(email);
            onCopied();
          });
      } else {
        fallbackCopy(email);
        onCopied();
      }
    });
  }

  /**
   * Initialize progressive client-side validation and simulated submission on Contact form.
   */
  function initContactForm() {
    const form = document.getElementById('contact-form');
    const statusBox = document.getElementById('form-status');
    const submitBtn = document.getElementById('contact-submit');

    if (!form || !statusBox) return;

    const fields = [
      {
        input: form.querySelector('#contact-name'),
        error: form.querySelector('#error-name'),
        validate: function (val) {
          if (!val) return 'Please enter your name.';
          if (val.length < 2) return 'Name must be at least 2 characters.';
          return '';
        },
      },
      {
        input: form.querySelector('#contact-email'),
        error: form.querySelector('#error-email'),
        validate: function (val, inputEl) {
          if (!val) return 'Please enter your email address.';
          const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
          if (!emailPattern.test(val) || (inputEl && !inputEl.checkValidity())) {
            return 'Please enter a valid email address (e.g., name@domain.com).';
          }
          return '';
        },
      },
      {
        input: form.querySelector('#contact-subject'),
        error: form.querySelector('#error-subject'),
        validate: function (val) {
          if (!val) return 'Please provide a subject for your message.';
          if (val.length < 3) return 'Subject must be at least 3 characters.';
          return '';
        },
      },
      {
        input: form.querySelector('#contact-message'),
        error: form.querySelector('#error-message'),
        validate: function (val) {
          if (!val) return 'Please enter a message.';
          if (val.length < 10) return 'Message should be at least 10 characters.';
          return '';
        },
      },
    ];

    function setFieldError(field, message) {
      if (!field.input || !field.error) return;
      const hasError = Boolean(message);
      field.input.classList.toggle('field__input--error', hasError);
      field.input.setAttribute('aria-invalid', String(hasError));
      field.error.textContent = message;
      field.error.hidden = !hasError;
    }

    function showStatus(message, type) {
      statusBox.textContent = message;
      statusBox.className =
        'form__status ' +
        (type === 'success' ? 'form__status--success' : 'form__status--error');
      statusBox.hidden = false;
    }

    fields.forEach(function (field) {
      if (!field.input) return;
      field.input.addEventListener('input', function () {
        if (field.input.classList.contains('field__input--error')) {
          const msg = field.validate(field.input.value.trim(), field.input);
          setFieldError(field, msg);
        }
      });
    });

    form.addEventListener('submit', function (event) {
      event.preventDefault();
      statusBox.hidden = true;

      let firstInvalidInput = null;
      fields.forEach(function (field) {
        if (!field.input) return;
        const msg = field.validate(field.input.value.trim(), field.input);
        setFieldError(field, msg);
        if (msg && !firstInvalidInput) {
          firstInvalidInput = field.input;
        }
      });

      if (firstInvalidInput) {
        showStatus('Please fix the highlighted fields before submitting.', 'error');
        firstInvalidInput.focus();
        return;
      }

      const nameVal = fields[0].input ? fields[0].input.value.trim() : 'there';

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Sending...';
      }

      // Simulated async submission (swap with fetch(form.action) when Formspree ID is configured)
      window.setTimeout(function () {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = 'Send Message';
        }
        showStatus(
          'Message received! Thanks, ' +
            nameVal +
            ' — your inquiry has been queued and I will get back to you shortly.',
          'success'
        );
        form.reset();
        fields.forEach(function (field) {
          setFieldError(field, '');
        });
      }, 450);
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    initThemeToggle();
    initMobileNav();
    initActiveNav();
    initBackToTop();
    initFooterYear();
    initProjectFilters();
    initCopyEmail();
    initContactForm();
  });
})();
