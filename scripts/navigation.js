/**
 * Navigation functionality for the AI Tech Landing Page
 * Handles scroll spy, mobile menu, and smooth scrolling navigation
 * 
 * Key features:
 * - Intersection Observer for scroll spy functionality
 * - Mobile hamburger menu toggle
 * - Smooth scrolling between sections
 * - Active section highlighting
 * - Header background changes on scroll
 */

class Navigation {
  constructor() {
    this.header = document.getElementById('header');
    this.mobileMenuBtn = document.getElementById('mobileMenuBtn');
    this.mobileMenu = document.getElementById('mobileMenu');
    this.navLinks = document.querySelectorAll('.nav-link, .nav-mobile-link');
    this.sections = [];
    this.activeSection = '';
    this.isMenuOpen = false;
    
    this.init();
  }

  /**
   * Initialize navigation functionality
   */
  init() {
    this.setupSections();
    this.setupEventListeners();
    this.setupScrollSpy();
    this.setupScrollHeader();
  }

  /**
   * Set up section references for scroll spy
   */
  setupSections() {
    const sectionIds = Object.values(Utils.SECTION_IDS);
    this.sections = sectionIds.map(id => {
      const element = document.getElementById(id);
      return element ? { id, element } : null;
    }).filter(Boolean);
  }

  /**
   * Set up event listeners for navigation interactions
   */
  setupEventListeners() {
    // Mobile menu toggle
    if (this.mobileMenuBtn) {
      this.mobileMenuBtn.addEventListener('click', () => this.toggleMobileMenu());
    }

    // Navigation link clicks
    this.navLinks.forEach(link => {
      link.addEventListener('click', (e) => this.handleNavClick(e));
    });

    // Close mobile menu when clicking outside
    document.addEventListener('click', (e) => this.handleOutsideClick(e));

    // Close mobile menu on escape key
    document.addEventListener('keydown', (e) => this.handleEscapeKey(e));

    // Handle window resize
    window.addEventListener('resize', Utils.debounce(() => this.handleResize(), 250));
  }

  /**
   * Set up scroll spy using Intersection Observer
   */
  setupScrollSpy() {
    if (!this.sections.length) return;

    const observerOptions = {
      rootMargin: `-${Utils.SCROLL_CONFIG.OFFSET}px 0px -50% 0px`,
      threshold: [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1.0]
    };

    this.observer = new IntersectionObserver((entries) => {
      this.handleIntersection(entries);
    }, observerOptions);

    // Observe all sections
    this.sections.forEach(({ element }) => {
      this.observer.observe(element);
    });
  }

  /**
   * Set up header background changes on scroll
   */
  setupScrollHeader() {
    const handleScroll = Utils.throttle(() => {
      const scrollPosition = window.pageYOffset;
      const isScrolled = scrollPosition > 10;
      
      if (isScrolled) {
        Utils.addClass(this.header, 'scrolled');
      } else {
        Utils.removeClass(this.header, 'scrolled');
      }
    }, 16); // ~60fps

    window.addEventListener('scroll', handleScroll);
  }

  /**
   * Handle intersection observer entries
   * @param {IntersectionObserverEntry[]} entries - Intersection observer entries
   */
  handleIntersection(entries) {
    let maxRatio = 0;
    let activeId = '';

    // Find the section with the highest intersection ratio
    entries.forEach((entry) => {
      if (entry.isIntersecting && entry.intersectionRatio > maxRatio) {
        maxRatio = entry.intersectionRatio;
        activeId = entry.target.id;
      }
    });

    // If no section is intersecting significantly, find the closest one
    if (maxRatio < 0.3) {
      const scrollPosition = window.pageYOffset + Utils.SCROLL_CONFIG.OFFSET;
      let closestSection = '';
      let closestDistance = Infinity;

      this.sections.forEach(({ id, element }) => {
        const rect = element.getBoundingClientRect();
        const elementTop = rect.top + window.pageYOffset;
        const distance = Math.abs(scrollPosition - elementTop);

        if (distance < closestDistance) {
          closestDistance = distance;
          closestSection = id;
        }
      });

      if (closestSection) {
        activeId = closestSection;
      }
    }

    if (activeId && activeId !== this.activeSection) {
      this.setActiveSection(activeId);
    }
  }

  /**
   * Set the active section and update navigation links
   * @param {string} sectionId - The ID of the active section
   */
  setActiveSection(sectionId) {
    this.activeSection = sectionId;

    // Update navigation links
    this.navLinks.forEach(link => {
      const linkSection = link.getAttribute('data-section');
      if (linkSection === sectionId) {
        Utils.addClass(link, 'active');
      } else {
        Utils.removeClass(link, 'active');
      }
    });
  }

  /**
   * Handle navigation link clicks
   * @param {Event} e - Click event
   */
  handleNavClick(e) {
    e.preventDefault();
    
    const link = e.target;
    const sectionId = link.getAttribute('data-section');
    
    if (sectionId) {
      Utils.scrollToElement(sectionId);
      this.setActiveSection(sectionId);
      
      // Close mobile menu if open
      if (this.isMenuOpen) {
        this.closeMobileMenu();
      }
    }
  }

  /**
   * Toggle mobile menu open/closed
   */
  toggleMobileMenu() {
    if (this.isMenuOpen) {
      this.closeMobileMenu();
    } else {
      this.openMobileMenu();
    }
  }

  /**
   * Open mobile menu
   */
  openMobileMenu() {
    this.isMenuOpen = true;
    Utils.addClass(this.mobileMenu, 'open');
    Utils.addClass(this.mobileMenuBtn, 'active');
    this.mobileMenuBtn.setAttribute('aria-expanded', 'true');
    this.mobileMenu.setAttribute('aria-hidden', 'false');
    
    // Focus first menu item for keyboard navigation
    const firstMenuItem = this.mobileMenu.querySelector('.nav-mobile-link');
    if (firstMenuItem) {
      setTimeout(() => firstMenuItem.focus(), 100);
    }
    
    // Trap focus within mobile menu
    this.trapFocus(this.mobileMenu);
  }

  /**
   * Close mobile menu
   */
  closeMobileMenu() {
    this.isMenuOpen = false;
    Utils.removeClass(this.mobileMenu, 'open');
    Utils.removeClass(this.mobileMenuBtn, 'active');
    this.mobileMenuBtn.setAttribute('aria-expanded', 'false');
    this.mobileMenu.setAttribute('aria-hidden', 'true');
    
    // Return focus to menu button
    this.mobileMenuBtn.focus();
    
    // Remove focus trap
    this.removeFocusTrap();
  }

  /**
   * Handle clicks outside mobile menu
   * @param {Event} e - Click event
   */
  handleOutsideClick(e) {
    if (!this.isMenuOpen) return;

    const isClickInsideMenu = this.mobileMenu.contains(e.target);
    const isClickOnButton = this.mobileMenuBtn.contains(e.target);

    if (!isClickInsideMenu && !isClickOnButton) {
      this.closeMobileMenu();
    }
  }

  /**
   * Handle escape key press
   * @param {Event} e - Keyboard event
   */
  handleEscapeKey(e) {
    if (e.key === 'Escape' && this.isMenuOpen) {
      this.closeMobileMenu();
    }
  }

  /**
   * Handle window resize
   */
  handleResize() {
    // Close mobile menu on resize to desktop
    if (window.innerWidth >= 768 && this.isMenuOpen) {
      this.closeMobileMenu();
    }
  }

  /**
   * Trap focus within an element for accessibility
   * @param {Element} element - Element to trap focus within
   */
  trapFocus(element) {
    const focusableElements = element.querySelectorAll(
      'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
    );
    
    if (focusableElements.length === 0) return;
    
    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];
    
    this.focusTrapHandler = (e) => {
      if (e.key === 'Tab') {
        if (e.shiftKey) {
          if (document.activeElement === firstElement) {
            e.preventDefault();
            lastElement.focus();
          }
        } else {
          if (document.activeElement === lastElement) {
            e.preventDefault();
            firstElement.focus();
          }
        }
      }
    };
    
    document.addEventListener('keydown', this.focusTrapHandler);
  }

  /**
   * Remove focus trap
   */
  removeFocusTrap() {
    if (this.focusTrapHandler) {
      document.removeEventListener('keydown', this.focusTrapHandler);
      this.focusTrapHandler = null;
    }
  }

  /**
   * Scroll to a specific section
   * @param {string} sectionId - The ID of the section to scroll to
   */
  scrollToSection(sectionId) {
    Utils.scrollToElement(sectionId);
    this.setActiveSection(sectionId);
  }

  /**
   * Get the currently active section
   * @returns {string} The ID of the active section
   */
  getActiveSection() {
    return this.activeSection;
  }

  /**
   * Destroy the navigation instance and clean up event listeners
   */
  destroy() {
    if (this.observer) {
      this.observer.disconnect();
    }

    // Remove event listeners would go here if needed
    // This is useful for single-page applications
  }
}

// Export Navigation class
window.Navigation = Navigation;