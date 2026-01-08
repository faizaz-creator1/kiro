/**
 * Main JavaScript file for the AI Tech Landing Page
 * Initializes all functionality and coordinates between different modules
 * 
 * Key features:
 * - Application initialization and coordination
 * - Navigation setup and integration
 * - Hero section interaction management
 * - Section routing and scroll management
 * - Performance optimizations
 * - Error handling and accessibility enhancements
 */

class App {
  constructor() {
    this.navigation = null;
    this.isInitialized = false;
    this.currentSection = Utils.SECTION_IDS.HERO;
    this.sectionHistory = [];
    
    this.init();
  }

  /**
   * Initialize the application
   */
  init() {
    Utils.domReady(() => {
      try {
        // Start performance measurement
        Utils.measurePerformance();
        
        // Optimize fonts and images
        Utils.optimizeFonts();
        Utils.optimizeImages();
        
        this.setupNavigation();
        this.setupHeroSection();
        this.setupSectionRouting();
        this.setupAccessibility();
        this.setupPerformanceOptimizations();
        this.setupErrorHandling();
        
        this.isInitialized = true;
        console.log('AI Tech Landing Page initialized successfully');
        
        // Announce initialization to screen readers
        this.announceToScreenReader('AI Tech Landing Page loaded successfully');
        
        // Run non-critical tasks when browser is idle
        Utils.runWhenIdle(() => {
          this.setupAnalytics();
          this.preloadNextSectionContent();
          this.registerServiceWorker();
        });
        
      } catch (error) {
        console.error('Error initializing application:', error);
        this.handleInitializationError(error);
      }
    });
  }

  /**
   * Set up navigation functionality and wire it with the app
   */
  setupNavigation() {
    this.navigation = new Navigation();
    
    // Override the navigation's setActiveSection to integrate with app state
    const originalSetActiveSection = this.navigation.setActiveSection.bind(this.navigation);
    this.navigation.setActiveSection = (sectionId) => {
      originalSetActiveSection(sectionId);
      this.handleSectionChange(sectionId);
    };
    
    // Add keyboard navigation enhancements
    this.setupKeyboardNavigation();
  }

  /**
   * Set up hero section specific functionality
   */
  setupHeroSection() {
    const heroSection = document.getElementById(Utils.SECTION_IDS.HERO);
    if (!heroSection) return;

    // Set up hero CTA button functionality
    this.setupHeroCTA();
    
    // Set up hero animations on load
    this.setupHeroAnimations();
    
    // Set up hero scroll indicators
    this.setupHeroScrollIndicator();
  }

  /**
   * Set up hero call-to-action button functionality
   */
  setupHeroCTA() {
    const heroCTA = document.querySelector('.hero-cta');
    const secondaryBtn = document.querySelector('.hero-actions .btn-secondary');
    
    if (heroCTA) {
      heroCTA.addEventListener('click', (e) => {
        e.preventDefault();
        
        // Smooth scroll to AI Agents section
        this.navigateToSection(Utils.SECTION_IDS.AI_AGENTS);
        
        // Track interaction for analytics (if implemented)
        this.trackInteraction('hero_cta_click', { target: Utils.SECTION_IDS.AI_AGENTS });
      });
    }

    if (secondaryBtn) {
      secondaryBtn.addEventListener('click', (e) => {
        e.preventDefault();
        
        // Smooth scroll to MCP section
        this.navigateToSection(Utils.SECTION_IDS.MCP);
        
        // Track interaction for analytics (if implemented)
        this.trackInteraction('hero_secondary_click', { target: Utils.SECTION_IDS.MCP });
      });
    }
  }

  /**
   * Set up hero section animations
   */
  setupHeroAnimations() {
    // Add staggered animation classes to hero elements
    const heroElements = [
      '.hero-badge',
      '.hero-title',
      '.hero-description',
      '.hero-actions',
      '.hero-stats',
      '.hero-visual'
    ];

    heroElements.forEach((selector, index) => {
      const element = document.querySelector(selector);
      if (element) {
        // Add animation delay based on index
        element.style.animationDelay = `${index * 0.1}s`;
        
        // Add intersection observer for scroll-triggered animations
        this.observeElementForAnimation(element);
      }
    });

    // Set up floating card hover effects
    this.setupFloatingCardInteractions();
  }

  /**
   * Set up floating card interactions in hero section
   */
  setupFloatingCardInteractions() {
    const floatingCards = document.querySelectorAll('.floating-card');
    
    floatingCards.forEach((card, index) => {
      // Add click functionality to navigate to relevant sections
      const handleCardActivation = () => {
        const cardTitle = card.querySelector('.card-title').textContent.toLowerCase();
        let targetSection = '';
        
        switch (cardTitle) {
          case 'ai agents':
            targetSection = Utils.SECTION_IDS.AI_AGENTS;
            break;
          case 'mcp':
            targetSection = Utils.SECTION_IDS.MCP;
            break;
          case 'protocols':
            targetSection = Utils.SECTION_IDS.AGENT_PROTOCOL;
            break;
          case 'frameworks':
            targetSection = Utils.SECTION_IDS.FRAMEWORKS;
            break;
          case 'ides':
            targetSection = Utils.SECTION_IDS.AGENTIC_IDES;
            break;
        }
        
        if (targetSection) {
          this.navigateToSection(targetSection);
          this.trackInteraction('floating_card_click', { card: cardTitle, target: targetSection });
          this.announceToScreenReader(`Navigating to ${this.getSectionTitle(targetSection)} section`);
        }
      };

      // Add click handler
      card.addEventListener('click', handleCardActivation);
      
      // Add keyboard accessibility
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleCardActivation();
        }
      });
    });
  }

  /**
   * Set up hero scroll indicator
   */
  setupHeroScrollIndicator() {
    // Create scroll indicator if it doesn't exist
    let scrollIndicator = document.querySelector('.scroll-indicator');
    if (!scrollIndicator) {
      scrollIndicator = document.createElement('div');
      scrollIndicator.className = 'scroll-indicator';
      scrollIndicator.innerHTML = `
        <div class="scroll-indicator-text">Scroll to explore</div>
        <div class="scroll-indicator-arrow">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M7 13L12 18L17 13" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M7 6L12 11L17 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </div>
      `;
      
      const heroSection = document.getElementById(Utils.SECTION_IDS.HERO);
      if (heroSection) {
        heroSection.appendChild(scrollIndicator);
      }
    }

    // Hide scroll indicator when user scrolls past hero
    const handleScroll = Utils.throttle(() => {
      const heroSection = document.getElementById(Utils.SECTION_IDS.HERO);
      if (heroSection && scrollIndicator) {
        const heroBottom = heroSection.offsetTop + heroSection.offsetHeight;
        const scrollPosition = window.pageYOffset + window.innerHeight;
        
        if (scrollPosition > heroBottom) {
          scrollIndicator.style.opacity = '0';
        } else {
          scrollIndicator.style.opacity = '1';
        }
      }
    }, 16);

    window.addEventListener('scroll', handleScroll);
  }

  /**
   * Set up section routing and scroll management
   */
  setupSectionRouting() {
    // Handle browser back/forward navigation
    window.addEventListener('popstate', (e) => {
      if (e.state && e.state.section) {
        this.navigateToSection(e.state.section, false);
      }
    });

    // Set initial state
    const initialSection = this.getSectionFromHash() || Utils.SECTION_IDS.HERO;
    this.navigateToSection(initialSection, false);
  }

  /**
   * Navigate to a specific section
   * @param {string} sectionId - The ID of the section to navigate to
   * @param {boolean} updateHistory - Whether to update browser history
   */
  navigateToSection(sectionId, updateHistory = true) {
    if (!sectionId || sectionId === this.currentSection) return;

    // Add current section to history
    if (this.currentSection) {
      this.sectionHistory.push(this.currentSection);
    }

    // Update current section
    this.currentSection = sectionId;

    // Scroll to section
    if (this.navigation) {
      this.navigation.scrollToSection(sectionId);
    } else {
      Utils.scrollToElement(sectionId);
    }

    // Update browser history
    if (updateHistory) {
      const url = `#${sectionId}`;
      history.pushState({ section: sectionId }, '', url);
    }

    // Announce section change
    this.announceToScreenReader(`Navigated to ${this.getSectionTitle(sectionId)} section`);
  }

  /**
   * Handle section changes
   * @param {string} sectionId - The ID of the new active section
   */
  handleSectionChange(sectionId) {
    if (sectionId === this.currentSection) return;

    this.currentSection = sectionId;
    
    // Update URL hash without triggering scroll
    if (window.location.hash !== `#${sectionId}`) {
      history.replaceState({ section: sectionId }, '', `#${sectionId}`);
    }

    // Trigger section-specific functionality
    this.onSectionEnter(sectionId);
  }

  /**
   * Handle section enter events
   * @param {string} sectionId - The ID of the section being entered
   */
  onSectionEnter(sectionId) {
    // Add section-specific functionality here
    switch (sectionId) {
      case Utils.SECTION_IDS.HERO:
        this.onHeroEnter();
        break;
      case Utils.SECTION_IDS.AI_AGENTS:
        this.onAIAgentsEnter();
        break;
      case Utils.SECTION_IDS.MCP:
        this.onMCPEnter();
        break;
      // Add more cases as sections are implemented
    }
  }

  /**
   * Handle hero section enter
   */
  onHeroEnter() {
    // Reset hero animations if needed
    const heroElements = document.querySelectorAll('[data-animate]');
    heroElements.forEach(element => {
      if (element.closest('#hero')) {
        // Restart animations if user returns to hero
        element.style.animation = 'none';
        element.offsetHeight; // Trigger reflow
        element.style.animation = null;
      }
    });
  }

  /**
   * Handle AI Agents section enter
   */
  onAIAgentsEnter() {
    // Placeholder for AI Agents section functionality
    console.log('Entered AI Agents section');
  }

  /**
   * Handle MCP section enter
   */
  onMCPEnter() {
    // Placeholder for MCP section functionality
    console.log('Entered MCP section');
  }

  /**
   * Get section ID from URL hash
   * @returns {string|null} Section ID or null if not found
   */
  getSectionFromHash() {
    const hash = window.location.hash.substring(1);
    const validSections = Object.values(Utils.SECTION_IDS);
    return validSections.includes(hash) ? hash : null;
  }

  /**
   * Get human-readable section title
   * @param {string} sectionId - The section ID
   * @returns {string} Human-readable section title
   */
  getSectionTitle(sectionId) {
    const titles = {
      [Utils.SECTION_IDS.HERO]: 'Hero',
      [Utils.SECTION_IDS.AI_AGENTS]: 'AI Agents',
      [Utils.SECTION_IDS.MCP]: 'Model Context Protocol',
      [Utils.SECTION_IDS.AGENT_PROTOCOL]: 'Agent-to-Agent Protocol',
      [Utils.SECTION_IDS.FRAMEWORKS]: 'Agent Frameworks',
      [Utils.SECTION_IDS.AGENTIC_IDES]: 'Agentic IDEs'
    };
    
    return titles[sectionId] || sectionId;
  }

  /**
   * Track user interactions for analytics
   * @param {string} action - The action being tracked
   * @param {Object} data - Additional data for the action
   */
  trackInteraction(action, data = {}) {
    // Placeholder for analytics tracking
    console.log('Interaction tracked:', action, data);
    
    // In a real application, you would send this to your analytics service
    // Example: gtag('event', action, data);
  }

  /**
   * Set up keyboard navigation for accessibility
   */
  setupKeyboardNavigation() {
    document.addEventListener('keydown', (e) => {
      // Handle keyboard shortcuts
      if (e.ctrlKey || e.metaKey) {
        switch (e.key) {
          case 'Home':
            e.preventDefault();
            this.navigateToSection(Utils.SECTION_IDS.HERO);
            break;
          case 'End':
            e.preventDefault();
            this.navigateToSection(Utils.SECTION_IDS.AGENTIC_IDES);
            break;
        }
      }

      // Handle arrow key navigation when focus is on navigation
      if (document.activeElement && document.activeElement.classList.contains('nav-link')) {
        this.handleArrowKeyNavigation(e);
      }
    });
  }

  /**
   * Handle arrow key navigation in menu
   * @param {KeyboardEvent} e - Keyboard event
   */
  handleArrowKeyNavigation(e) {
    const navLinks = Array.from(document.querySelectorAll('.nav-link'));
    const currentIndex = navLinks.indexOf(document.activeElement);
    
    let nextIndex;
    
    switch (e.key) {
      case 'ArrowLeft':
      case 'ArrowUp':
        e.preventDefault();
        nextIndex = currentIndex > 0 ? currentIndex - 1 : navLinks.length - 1;
        navLinks[nextIndex].focus();
        break;
      case 'ArrowRight':
      case 'ArrowDown':
        e.preventDefault();
        nextIndex = currentIndex < navLinks.length - 1 ? currentIndex + 1 : 0;
        navLinks[nextIndex].focus();
        break;
      case 'Home':
        e.preventDefault();
        navLinks[0].focus();
        break;
      case 'End':
        e.preventDefault();
        navLinks[navLinks.length - 1].focus();
        break;
    }
  }

  /**
   * Set up accessibility enhancements
   */
  setupAccessibility() {
    // Add skip link functionality
    this.setupSkipLinks();
    
    // Enhance focus management
    this.setupFocusManagement();
    
    // Add ARIA live regions for dynamic content
    this.setupLiveRegions();
  }

  /**
   * Set up skip links for keyboard navigation
   */
  setupSkipLinks() {
    // Create skip link if it doesn't exist
    let skipLink = document.querySelector('.skip-link');
    if (!skipLink) {
      skipLink = document.createElement('a');
      skipLink.className = 'skip-link sr-only';
      skipLink.href = '#main';
      skipLink.textContent = 'Skip to main content';
      
      // Add focus styles
      skipLink.addEventListener('focus', () => {
        Utils.removeClass(skipLink, 'sr-only');
      });
      
      skipLink.addEventListener('blur', () => {
        Utils.addClass(skipLink, 'sr-only');
      });
      
      document.body.insertBefore(skipLink, document.body.firstChild);
    }
  }

  /**
   * Set up focus management
   */
  setupFocusManagement() {
    // Add focus-visible polyfill behavior
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Tab') {
        document.body.classList.add('keyboard-navigation');
      }
    });

    document.addEventListener('mousedown', () => {
      document.body.classList.remove('keyboard-navigation');
    });

    // Trap focus in mobile menu when open
    this.setupFocusTrap();
  }

  /**
   * Set up focus trap for mobile menu
   */
  setupFocusTrap() {
    const mobileMenu = document.getElementById('mobileMenu');
    if (!mobileMenu) return;

    const focusableElements = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Tab' && this.navigation && this.navigation.isMenuOpen) {
        const focusableContent = mobileMenu.querySelectorAll(focusableElements);
        const firstFocusable = focusableContent[0];
        const lastFocusable = focusableContent[focusableContent.length - 1];

        if (e.shiftKey) {
          if (document.activeElement === firstFocusable) {
            e.preventDefault();
            lastFocusable.focus();
          }
        } else {
          if (document.activeElement === lastFocusable) {
            e.preventDefault();
            firstFocusable.focus();
          }
        }
      }
    });
  }

  /**
   * Set up ARIA live regions for dynamic content updates
   */
  setupLiveRegions() {
    // The sr-announcements div is already created in HTML
    // Ensure it exists and has proper attributes
    let liveRegion = document.getElementById('sr-announcements');
    if (!liveRegion) {
      liveRegion = document.createElement('div');
      liveRegion.setAttribute('aria-live', 'polite');
      liveRegion.setAttribute('aria-atomic', 'true');
      liveRegion.className = 'sr-only';
      liveRegion.id = 'sr-announcements';
      document.body.appendChild(liveRegion);
    }
  }

  /**
   * Announce messages to screen readers
   * @param {string} message - Message to announce
   */
  announceToScreenReader(message) {
    const announcements = document.getElementById('sr-announcements');
    if (announcements) {
      // Clear previous announcement
      announcements.textContent = '';
      
      // Add new announcement after a brief delay to ensure it's read
      setTimeout(() => {
        announcements.textContent = message;
      }, 100);
      
      // Clear announcement after it's been read
      setTimeout(() => {
        announcements.textContent = '';
      }, 3000);
    }
  }

  /**
   * Set up performance optimizations
   */
  setupPerformanceOptimizations() {
    // Lazy load images when they come into view
    this.setupLazyLoading();
    
    // Preload critical resources
    this.preloadCriticalResources();
    
    // Set up intersection observer for animations
    this.setupAnimationObserver();
    
    // Optimize scroll performance
    this.optimizeScrollPerformance();
    
    // Set up resource hints for next sections
    this.setupResourceHints();
  }

  /**
   * Set up lazy loading for images
   */
  setupLazyLoading() {
    // Use the utility function for lazy loading
    Utils.lazyLoadImages('img[data-src]', {
      rootMargin: '50px 0px',
      threshold: 0.01
    });
    
    // Also lazy load background images
    this.setupBackgroundImageLazyLoading();
  }

  /**
   * Set up lazy loading for background images
   */
  setupBackgroundImageLazyLoading() {
    const elementsWithBgImages = document.querySelectorAll('[data-bg-src]');
    
    if ('IntersectionObserver' in window && elementsWithBgImages.length > 0) {
      const bgImageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const element = entry.target;
            const bgSrc = element.dataset.bgSrc;
            
            if (bgSrc) {
              element.style.backgroundImage = `url(${bgSrc})`;
              element.removeAttribute('data-bg-src');
              bgImageObserver.unobserve(element);
            }
          }
        });
      }, {
        rootMargin: '50px 0px',
        threshold: 0.01
      });

      elementsWithBgImages.forEach(el => bgImageObserver.observe(el));
    }
  }

  /**
   * Preload critical resources
   */
  preloadCriticalResources() {
    const criticalResources = [
      { href: 'styles/main.css', as: 'style' },
      { href: 'styles/components.css', as: 'style' },
      { href: 'scripts/utils.js', as: 'script' },
      { href: 'scripts/navigation.js', as: 'script' }
    ];

    Utils.preloadResources(criticalResources);
  }

  /**
   * Optimize scroll performance
   */
  optimizeScrollPerformance() {
    let ticking = false;
    
    const optimizedScrollHandler = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          // Batch DOM reads and writes
          this.batchScrollUpdates();
          ticking = false;
        });
        ticking = true;
      }
    };

    // Replace existing scroll listeners with optimized version
    window.addEventListener('scroll', optimizedScrollHandler, { passive: true });
  }

  /**
   * Batch scroll-related DOM updates for better performance
   */
  batchScrollUpdates() {
    const scrollPosition = window.pageYOffset;
    
    // Batch all scroll-related updates
    if (this.header) {
      const isScrolled = scrollPosition > 10;
      if (isScrolled && !this.header.classList.contains('scrolled')) {
        this.header.classList.add('scrolled');
      } else if (!isScrolled && this.header.classList.contains('scrolled')) {
        this.header.classList.remove('scrolled');
      }
    }
    
    // Update scroll indicator if it exists
    const scrollIndicator = document.querySelector('.scroll-indicator');
    if (scrollIndicator) {
      const heroSection = document.getElementById(Utils.SECTION_IDS.HERO);
      if (heroSection) {
        const heroBottom = heroSection.offsetTop + heroSection.offsetHeight;
        const scrollPosition = window.pageYOffset + window.innerHeight;
        
        const opacity = scrollPosition > heroBottom ? '0' : '1';
        if (scrollIndicator.style.opacity !== opacity) {
          scrollIndicator.style.opacity = opacity;
        }
      }
    }
  }

  /**
   * Set up resource hints for better performance
   */
  setupResourceHints() {
    // Preload resources for sections that are likely to be visited
    const resourceHints = [
      'https://fonts.gstatic.com',
      'https://fonts.googleapis.com'
    ];

    resourceHints.forEach(href => {
      const link = document.createElement('link');
      link.rel = 'dns-prefetch';
      link.href = href;
      document.head.appendChild(link);
    });
  }

  /**
   * Preload content for the next section when user is likely to navigate
   */
  preloadNextSectionContent() {
    // This would preload images and resources for sections not yet visible
    const sections = Object.values(Utils.SECTION_IDS);
    const currentIndex = sections.indexOf(this.currentSection);
    
    if (currentIndex >= 0 && currentIndex < sections.length - 1) {
      const nextSection = sections[currentIndex + 1];
      const nextSectionElement = document.getElementById(nextSection);
      
      if (nextSectionElement) {
        // Preload images in the next section
        const images = nextSectionElement.querySelectorAll('img[data-src]');
        images.forEach(img => {
          if (img.dataset.src) {
            const preloadLink = document.createElement('link');
            preloadLink.rel = 'preload';
            preloadLink.as = 'image';
            preloadLink.href = img.dataset.src;
            document.head.appendChild(preloadLink);
          }
        });
      }
    }
  }

  /**
   * Set up analytics (placeholder for future implementation)
   */
  setupAnalytics() {
    // Placeholder for analytics setup
    // This would typically load analytics scripts when idle
    console.log('Analytics setup (placeholder)');
  }

  /**
   * Register service worker for performance improvements
   */
  registerServiceWorker() {
    if ('serviceWorker' in navigator) {
      window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
          .then((registration) => {
            console.log('Service Worker registered successfully:', registration.scope);
            
            // Check for updates
            registration.addEventListener('updatefound', () => {
              const newWorker = registration.installing;
              if (newWorker) {
                newWorker.addEventListener('statechange', () => {
                  if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
                    // New content is available, notify user
                    this.announceToScreenReader('New content available. Refresh to update.');
                  }
                });
              }
            });
          })
          .catch((error) => {
            console.log('Service Worker registration failed:', error);
          });
      });
    }
  }

  /**
   * Set up intersection observer for animations
   */
  setupAnimationObserver() {
    const animatedElements = document.querySelectorAll('[data-animate]');
    
    if ('IntersectionObserver' in window && animatedElements.length > 0) {
      this.animationObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const element = entry.target;
            const animationType = element.dataset.animate;
            
            Utils.addClass(element, `animate-${animationType}`);
            this.animationObserver.unobserve(element);
          }
        });
      }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
      });

      animatedElements.forEach(el => this.animationObserver.observe(el));
    }
  }

  /**
   * Observe element for animation
   * @param {Element} element - Element to observe
   */
  observeElementForAnimation(element) {
    if (!this.animationObserver) return;
    
    element.setAttribute('data-animate', 'fade-in');
    this.animationObserver.observe(element);
  }

  /**
   * Set up global error handling
   */
  setupErrorHandling() {
    window.addEventListener('error', (e) => {
      console.error('JavaScript error:', e.error);
      this.handleError(e.error);
    });

    window.addEventListener('unhandledrejection', (e) => {
      console.error('Unhandled promise rejection:', e.reason);
      this.handleError(e.reason);
    });
  }

  /**
   * Handle application errors gracefully
   * @param {Error} error - The error that occurred
   */
  handleError(error) {
    // Log error for debugging
    console.error('Application error:', error);
    
    // In a production environment, you might want to:
    // - Send error reports to a logging service
    // - Show user-friendly error messages
    // - Attempt to recover from certain types of errors
    
    // For now, we'll just ensure the basic functionality still works
    if (!this.isInitialized) {
      this.handleInitializationError(error);
    }
  }

  /**
   * Handle initialization errors
   * @param {Error} error - The initialization error
   */
  handleInitializationError(error) {
    console.warn('Falling back to basic functionality due to initialization error:', error);
    
    // Ensure basic navigation still works even if advanced features fail
    this.setupBasicNavigation();
  }

  /**
   * Set up basic navigation as fallback
   */
  setupBasicNavigation() {
    const navLinks = document.querySelectorAll('a[href^="#"]');
    
    navLinks.forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href').substring(1);
        const targetElement = document.getElementById(targetId);
        
        if (targetElement) {
          targetElement.scrollIntoView({ behavior: 'smooth' });
        }
      });
    });
  }

  /**
   * Get application status
   * @returns {Object} Application status information
   */
  getStatus() {
    return {
      isInitialized: this.isInitialized,
      hasNavigation: !!this.navigation,
      currentSection: this.currentSection,
      sectionHistory: [...this.sectionHistory]
    };
  }

  /**
   * Navigate to previous section in history
   */
  goBack() {
    if (this.sectionHistory.length > 0) {
      const previousSection = this.sectionHistory.pop();
      this.navigateToSection(previousSection);
    }
  }

  /**
   * Get current section
   * @returns {string} Current section ID
   */
  getCurrentSection() {
    return this.currentSection;
  }
}

// Initialize the application
const app = new App();

// Export for debugging purposes
window.App = app;