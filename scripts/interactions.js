/**
 * Interaction enhancements and feedback functionality for the AI Tech Landing Page
 * Handles hover states, click feedback, loading states, and smooth transitions
 * 
 * Key features:
 * - Click ripple effects and visual feedback
 * - Loading state management
 * - Smooth section transitions and animations
 * - Scroll-triggered animations
 * - Accessibility-compliant interactions
 * - Performance-optimized animations
 */

class InteractionManager {
  constructor() {
    this.isInitialized = false;
    this.animationObserver = null;
    this.scrollElements = new Set();
    this.loadingStates = new Map();
    
    this.init();
  }

  /**
   * Initialize interaction enhancements
   */
  init() {
    Utils.domReady(() => {
      try {
        this.setupClickFeedback();
        this.setupLoadingStates();
        this.setupScrollAnimations();
        this.setupSectionTransitions();
        this.setupAccessibilityEnhancements();
        this.setupPerformanceOptimizations();
        
        this.isInitialized = true;
        console.log('Interaction enhancements initialized successfully');
        
      } catch (error) {
        console.error('Error initializing interaction enhancements:', error);
      }
    });
  }

  /**
   * Set up click feedback and ripple effects
   */
  setupClickFeedback() {
    // Add ripple effect to buttons and interactive elements
    const interactiveElements = document.querySelectorAll(
      '.btn, .nav-link, .nav-mobile-link, .floating-card, .framework-link, .use-case-card, .feature-card'
    );

    interactiveElements.forEach(element => {
      this.addRippleEffect(element);
      this.addClickFeedback(element);
    });

    // Add enhanced hover states
    this.setupEnhancedHoverStates();
  }

  /**
   * Add ripple effect to an element
   * @param {Element} element - Element to add ripple effect to
   */
  addRippleEffect(element) {
    element.addEventListener('click', (e) => {
      // Don't add ripple if element is disabled or loading
      if (element.disabled || element.classList.contains('loading')) {
        return;
      }

      const ripple = document.createElement('span');
      const rect = element.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      const x = e.clientX - rect.left - size / 2;
      const y = e.clientY - rect.top - size / 2;

      ripple.style.cssText = `
        position: absolute;
        width: ${size}px;
        height: ${size}px;
        left: ${x}px;
        top: ${y}px;
        background: rgba(255, 255, 255, 0.5);
        border-radius: 50%;
        transform: scale(0);
        animation: ripple 0.6s linear;
        pointer-events: none;
        z-index: 1;
      `;

      // Ensure element has relative positioning
      if (getComputedStyle(element).position === 'static') {
        element.style.position = 'relative';
      }

      element.appendChild(ripple);

      // Remove ripple after animation
      setTimeout(() => {
        if (ripple.parentNode) {
          ripple.parentNode.removeChild(ripple);
        }
      }, 600);
    });
  }

  /**
   * Add click feedback to an element
   * @param {Element} element - Element to add click feedback to
   */
  addClickFeedback(element) {
    element.addEventListener('mousedown', () => {
      element.style.transform = 'scale(0.98)';
      element.style.transition = 'transform 0.1s ease';
    });

    element.addEventListener('mouseup', () => {
      element.style.transform = '';
      element.style.transition = '';
    });

    element.addEventListener('mouseleave', () => {
      element.style.transform = '';
      element.style.transition = '';
    });
  }

  /**
   * Set up enhanced hover states
   */
  setupEnhancedHoverStates() {
    // Add enhanced focus states for accessibility
    const focusableElements = document.querySelectorAll(
      'button, a, input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );

    focusableElements.forEach(element => {
      element.classList.add('enhanced-focus');
    });

    // Add micro-interactions to specific elements
    this.setupMicroInteractions();
  }

  /**
   * Set up micro-interactions for enhanced user experience
   */
  setupMicroInteractions() {
    // Add bounce effect to floating cards
    const floatingCards = document.querySelectorAll('.floating-card');
    floatingCards.forEach(card => {
      card.classList.add('micro-bounce');
    });

    // Add pulse effect to CTA buttons
    const ctaButtons = document.querySelectorAll('.hero-cta, .btn-primary');
    ctaButtons.forEach(button => {
      button.classList.add('micro-pulse');
    });

    // Add hover sound feedback (optional, can be enabled later)
    this.setupAudioFeedback();
  }

  /**
   * Set up audio feedback for interactions (optional)
   */
  setupAudioFeedback() {
    // Placeholder for audio feedback
    // Can be implemented later with Web Audio API
    console.log('Audio feedback setup (placeholder)');
  }

  /**
   * Set up loading states and skeleton screens
   */
  setupLoadingStates() {
    // Create loading state manager
    this.loadingManager = {
      show: (element, type = 'spinner') => this.showLoadingState(element, type),
      hide: (element) => this.hideLoadingState(element),
      showSkeleton: (container, config) => this.showSkeletonScreen(container, config),
      hideSkeleton: (container) => this.hideSkeletonScreen(container)
    };

    // Set up skeleton screens for content sections
    this.setupSkeletonScreens();
    
    // Set up loading states for buttons and forms
    this.setupButtonLoadingStates();
  }

  /**
   * Show loading state for an element
   * @param {Element} element - Element to show loading state for
   * @param {string} type - Type of loading indicator ('spinner', 'dots', 'bar')
   */
  showLoadingState(element, type = 'spinner') {
    if (!element) return;

    element.classList.add('loading');
    element.disabled = true;

    // Store original content
    if (!this.loadingStates.has(element)) {
      this.loadingStates.set(element, {
        originalContent: element.innerHTML,
        originalDisabled: element.disabled
      });
    }

    // Add loading indicator based on type
    switch (type) {
      case 'spinner':
        this.addSpinnerLoader(element);
        break;
      case 'dots':
        this.addDotsLoader(element);
        break;
      case 'bar':
        this.addBarLoader(element);
        break;
    }
  }

  /**
   * Hide loading state for an element
   * @param {Element} element - Element to hide loading state for
   */
  hideLoadingState(element) {
    if (!element || !this.loadingStates.has(element)) return;

    const originalState = this.loadingStates.get(element);
    
    element.classList.remove('loading');
    element.innerHTML = originalState.originalContent;
    element.disabled = originalState.originalDisabled;
    
    this.loadingStates.delete(element);
  }

  /**
   * Add spinner loader to element
   * @param {Element} element - Element to add spinner to
   */
  addSpinnerLoader(element) {
    element.innerHTML = '<span class="loading-spinner"></span>';
  }

  /**
   * Add dots loader to element
   * @param {Element} element - Element to add dots to
   */
  addDotsLoader(element) {
    element.innerHTML = `
      <span class="loading-dots">
        <span></span>
        <span></span>
        <span></span>
      </span>
    `;
  }

  /**
   * Add bar loader to element
   * @param {Element} element - Element to add bar to
   */
  addBarLoader(element) {
    element.innerHTML = `
      <div class="progress-bar">
        <div class="progress-fill" style="width: 100%"></div>
      </div>
    `;
  }

  /**
   * Set up skeleton screens for content loading
   */
  setupSkeletonScreens() {
    // Identify content sections that might need skeleton screens
    const contentSections = document.querySelectorAll('.section');
    
    contentSections.forEach(section => {
      section.setAttribute('data-skeleton-ready', 'true');
    });
  }

  /**
   * Show skeleton screen in a container
   * @param {Element} container - Container to show skeleton in
   * @param {Object} config - Configuration for skeleton screen
   */
  showSkeletonScreen(container, config = {}) {
    if (!container) return;

    const {
      cards = 3,
      lines = 4,
      showAvatar = true,
      showTitle = true
    } = config;

    const skeletonHTML = this.generateSkeletonHTML(cards, lines, showAvatar, showTitle);
    
    // Store original content
    container.setAttribute('data-original-content', container.innerHTML);
    container.innerHTML = skeletonHTML;
    container.classList.add('skeleton-container');
  }

  /**
   * Hide skeleton screen in a container
   * @param {Element} container - Container to hide skeleton in
   */
  hideSkeletonScreen(container) {
    if (!container) return;

    const originalContent = container.getAttribute('data-original-content');
    if (originalContent) {
      container.innerHTML = originalContent;
      container.removeAttribute('data-original-content');
    }
    
    container.classList.remove('skeleton-container');
  }

  /**
   * Generate skeleton HTML
   * @param {number} cards - Number of skeleton cards
   * @param {number} lines - Number of text lines per card
   * @param {boolean} showAvatar - Whether to show avatar placeholder
   * @param {boolean} showTitle - Whether to show title placeholder
   * @returns {string} Skeleton HTML
   */
  generateSkeletonHTML(cards, lines, showAvatar, showTitle) {
    let html = '<div class="skeleton-grid">';
    
    for (let i = 0; i < cards; i++) {
      html += '<div class="skeleton-card">';
      
      if (showAvatar || showTitle) {
        html += '<div class="skeleton-header">';
        if (showAvatar) {
          html += '<div class="skeleton skeleton-avatar"></div>';
        }
        if (showTitle) {
          html += '<div class="skeleton skeleton-title"></div>';
        }
        html += '</div>';
      }
      
      html += '<div class="skeleton-content">';
      for (let j = 0; j < lines; j++) {
        const width = j === lines - 1 ? 'short' : (j % 2 === 0 ? 'long' : 'medium');
        html += `<div class="skeleton skeleton-text ${width}"></div>`;
      }
      html += '</div>';
      
      html += '</div>';
    }
    
    html += '</div>';
    return html;
  }

  /**
   * Set up loading states for buttons and forms
   */
  setupButtonLoadingStates() {
    // Add loading capability to all buttons
    const buttons = document.querySelectorAll('button, .btn');
    
    buttons.forEach(button => {
      // Add method to show loading
      button.showLoading = () => this.showLoadingState(button);
      button.hideLoading = () => this.hideLoadingState(button);
    });
  }

  /**
   * Set up scroll-triggered animations
   */
  setupScrollAnimations() {
    if (!('IntersectionObserver' in window)) {
      // Fallback for browsers without IntersectionObserver
      this.setupFallbackAnimations();
      return;
    }

    // Set up intersection observer for scroll animations
    this.animationObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          this.triggerScrollAnimation(entry.target);
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    });

    // Observe elements for scroll animations
    this.observeScrollElements();
  }

  /**
   * Observe elements for scroll animations
   */
  observeScrollElements() {
    const animatableElements = document.querySelectorAll(
      '.section, .card, .use-case-card, .framework-card, .feature-card, .benefit-item'
    );

    animatableElements.forEach(element => {
      element.classList.add('scroll-reveal');
      this.animationObserver.observe(element);
      this.scrollElements.add(element);
    });

    // Set up staggered animations for grids
    this.setupStaggeredAnimations();
  }

  /**
   * Set up staggered animations for grid elements
   */
  setupStaggeredAnimations() {
    const grids = document.querySelectorAll(
      '.use-cases-grid, .frameworks-grid, .features-grid, .benefits-grid'
    );

    grids.forEach(grid => {
      grid.classList.add('stagger-children');
      this.animationObserver.observe(grid);
    });
  }

  /**
   * Trigger scroll animation for an element
   * @param {Element} element - Element to animate
   */
  triggerScrollAnimation(element) {
    element.classList.add('revealed');
    
    // Add staggered animation for grid children
    if (element.classList.contains('stagger-children')) {
      element.classList.add('animate');
    }

    // Unobserve element after animation
    if (this.animationObserver) {
      this.animationObserver.unobserve(element);
    }
  }

  /**
   * Set up fallback animations for browsers without IntersectionObserver
   */
  setupFallbackAnimations() {
    const animatableElements = document.querySelectorAll('.scroll-reveal');
    
    // Simple scroll-based animation fallback
    const handleScroll = Utils.throttle(() => {
      animatableElements.forEach(element => {
        if (Utils.isElementInViewport(element.id || element.className)) {
          element.classList.add('revealed');
        }
      });
    }, 100);

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial check
  }

  /**
   * Set up smooth section transitions
   */
  setupSectionTransitions() {
    // Add smooth transitions between sections
    this.setupSectionVisibility();
    this.setupParallaxEffects();
    this.setupScrollProgress();
  }

  /**
   * Set up section visibility animations
   */
  setupSectionVisibility() {
    const sections = document.querySelectorAll('.section');
    
    sections.forEach((section, index) => {
      // Add initial state
      section.style.transitionDelay = `${index * 0.1}s`;
      
      // Trigger animation when section comes into view
      if (this.animationObserver) {
        this.animationObserver.observe(section);
      }
    });
  }

  /**
   * Set up parallax effects for hero section
   */
  setupParallaxEffects() {
    const parallaxElements = document.querySelectorAll('.floating-card, .hero-connections');
    
    if (parallaxElements.length === 0) return;

    const handleScroll = Utils.throttle(() => {
      const scrolled = window.pageYOffset;
      const rate = scrolled * -0.5;

      parallaxElements.forEach((element, index) => {
        const speed = 0.5 + (index * 0.1); // Different speeds for different elements
        const yPos = -(scrolled * speed);
        element.style.transform = `translateY(${yPos}px)`;
      });
    }, 16); // ~60fps

    // Only enable parallax on desktop to avoid performance issues on mobile
    if (window.innerWidth > 768) {
      window.addEventListener('scroll', handleScroll);
    }
  }

  /**
   * Set up scroll progress indicator
   */
  setupScrollProgress() {
    // Create scroll progress bar
    const progressBar = document.createElement('div');
    progressBar.className = 'scroll-progress';
    progressBar.innerHTML = '<div class="scroll-progress-fill"></div>';
    
    // Add styles
    progressBar.style.cssText = `
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 3px;
      background: rgba(0, 0, 0, 0.1);
      z-index: 1001;
      pointer-events: none;
    `;
    
    const progressFill = progressBar.querySelector('.scroll-progress-fill');
    progressFill.style.cssText = `
      height: 100%;
      background: linear-gradient(90deg, var(--color-primary-500), var(--color-primary-600));
      width: 0%;
      transition: width 0.1s ease;
    `;

    document.body.appendChild(progressBar);

    // Update progress on scroll
    const updateProgress = Utils.throttle(() => {
      const scrollPercent = Utils.getScrollPercentage();
      progressFill.style.width = `${scrollPercent}%`;
    }, 16);

    window.addEventListener('scroll', updateProgress);
  }

  /**
   * Set up accessibility enhancements
   */
  setupAccessibilityEnhancements() {
    this.setupKeyboardNavigation();
    this.setupScreenReaderEnhancements();
    this.setupMotionPreferences();
  }

  /**
   * Set up enhanced keyboard navigation
   */
  setupKeyboardNavigation() {
    // Add keyboard support for interactive elements
    const interactiveElements = document.querySelectorAll('.floating-card, .use-case-card, .framework-card');
    
    interactiveElements.forEach(element => {
      // Make elements focusable
      if (!element.hasAttribute('tabindex')) {
        element.setAttribute('tabindex', '0');
      }

      // Add keyboard activation
      element.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          element.click();
        }
      });
    });

    // Add focus management for modals and overlays
    this.setupFocusManagement();
  }

  /**
   * Set up focus management for modals and overlays
   */
  setupFocusManagement() {
    // Store focus when modal opens
    let lastFocusedElement = null;

    document.addEventListener('modal-open', (e) => {
      lastFocusedElement = document.activeElement;
      
      // Focus first focusable element in modal
      const modal = e.detail.modal;
      const focusableElements = modal.querySelectorAll(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
      );
      
      if (focusableElements.length > 0) {
        focusableElements[0].focus();
      }
    });

    document.addEventListener('modal-close', () => {
      // Restore focus
      if (lastFocusedElement) {
        lastFocusedElement.focus();
        lastFocusedElement = null;
      }
    });
  }

  /**
   * Set up screen reader enhancements
   */
  setupScreenReaderEnhancements() {
    // Add live region for dynamic content updates
    this.setupLiveRegions();
    
    // Add descriptive labels for interactive elements
    this.addAriaLabels();
  }

  /**
   * Set up ARIA live regions for dynamic content
   */
  setupLiveRegions() {
    // Ensure live region exists
    let liveRegion = document.getElementById('sr-announcements');
    if (!liveRegion) {
      liveRegion = document.createElement('div');
      liveRegion.id = 'sr-announcements';
      liveRegion.setAttribute('aria-live', 'polite');
      liveRegion.setAttribute('aria-atomic', 'true');
      liveRegion.className = 'sr-only';
      document.body.appendChild(liveRegion);
    }

    // Method to announce messages
    this.announceToScreenReader = (message) => {
      liveRegion.textContent = '';
      setTimeout(() => {
        liveRegion.textContent = message;
      }, 100);
      
      setTimeout(() => {
        liveRegion.textContent = '';
      }, 3000);
    };
  }

  /**
   * Add ARIA labels to interactive elements
   */
  addAriaLabels() {
    // Add labels to floating cards
    const floatingCards = document.querySelectorAll('.floating-card');
    floatingCards.forEach(card => {
      const title = card.querySelector('.card-title');
      if (title && !card.hasAttribute('aria-label')) {
        card.setAttribute('aria-label', `Navigate to ${title.textContent} section`);
      }
    });

    // Add labels to framework cards
    const frameworkCards = document.querySelectorAll('.framework-card');
    frameworkCards.forEach(card => {
      const name = card.querySelector('.framework-name');
      if (name && !card.hasAttribute('aria-label')) {
        card.setAttribute('aria-label', `Learn more about ${name.textContent} framework`);
      }
    });
  }

  /**
   * Set up motion preferences handling
   */
  setupMotionPreferences() {
    // Check for reduced motion preference
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    
    const handleMotionPreference = (mediaQuery) => {
      if (mediaQuery.matches) {
        document.body.classList.add('reduce-motion');
        this.disableAnimations();
      } else {
        document.body.classList.remove('reduce-motion');
        this.enableAnimations();
      }
    };

    // Initial check
    handleMotionPreference(prefersReducedMotion);
    
    // Listen for changes
    prefersReducedMotion.addListener(handleMotionPreference);
  }

  /**
   * Disable animations for users who prefer reduced motion
   */
  disableAnimations() {
    // Disable intersection observer animations
    if (this.animationObserver) {
      this.animationObserver.disconnect();
    }

    // Add reduced motion class to all animated elements
    this.scrollElements.forEach(element => {
      element.classList.add('no-animation');
    });
  }

  /**
   * Enable animations for users who don't prefer reduced motion
   */
  enableAnimations() {
    // Re-enable intersection observer animations
    if (this.animationObserver) {
      this.observeScrollElements();
    }

    // Remove reduced motion class
    this.scrollElements.forEach(element => {
      element.classList.remove('no-animation');
    });
  }

  /**
   * Set up performance optimizations
   */
  setupPerformanceOptimizations() {
    this.optimizeAnimations();
    this.setupIntersectionOptimizations();
    this.setupMemoryManagement();
  }

  /**
   * Optimize animations for better performance
   */
  optimizeAnimations() {
    // Add GPU acceleration to animated elements
    const animatedElements = document.querySelectorAll(
      '.floating-card, .card, .btn, .nav-link'
    );

    animatedElements.forEach(element => {
      element.classList.add('gpu-accelerated');
    });

    // Optimize scroll listeners
    this.optimizeScrollListeners();
  }

  /**
   * Optimize scroll listeners for better performance
   */
  optimizeScrollListeners() {
    let ticking = false;

    const optimizedScrollHandler = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          // Batch all scroll-related updates
          this.updateScrollEffects();
          ticking = false;
        });
        ticking = true;
      }
    };

    // Replace existing scroll listeners with optimized version
    window.addEventListener('scroll', optimizedScrollHandler, { passive: true });
  }

  /**
   * Update scroll effects in batched manner
   */
  updateScrollEffects() {
    const scrollPosition = window.pageYOffset;
    
    // Update parallax effects
    if (window.innerWidth > 768) {
      const parallaxElements = document.querySelectorAll('.parallax-element');
      parallaxElements.forEach((element, index) => {
        const speed = 0.5 + (index * 0.1);
        const yPos = -(scrollPosition * speed);
        element.style.transform = `translateY(${yPos}px)`;
      });
    }

    // Update scroll progress
    const progressFill = document.querySelector('.scroll-progress-fill');
    if (progressFill) {
      const scrollPercent = Utils.getScrollPercentage();
      progressFill.style.width = `${scrollPercent}%`;
    }
  }

  /**
   * Set up intersection observer optimizations
   */
  setupIntersectionOptimizations() {
    // Use passive event listeners where possible
    // Optimize intersection observer thresholds
    // Unobserve elements after animation to reduce overhead
  }

  /**
   * Set up memory management
   */
  setupMemoryManagement() {
    // Clean up event listeners and observers when needed
    window.addEventListener('beforeunload', () => {
      this.cleanup();
    });
  }

  /**
   * Clean up resources
   */
  cleanup() {
    if (this.animationObserver) {
      this.animationObserver.disconnect();
    }

    this.scrollElements.clear();
    this.loadingStates.clear();
  }

  /**
   * Get interaction manager status
   * @returns {Object} Status information
   */
  getStatus() {
    return {
      isInitialized: this.isInitialized,
      hasAnimationObserver: !!this.animationObserver,
      scrollElementsCount: this.scrollElements.size,
      loadingStatesCount: this.loadingStates.size
    };
  }

  /**
   * Public API methods
   */
  
  /**
   * Show notification to user
   * @param {string} message - Message to show
   * @param {string} type - Type of notification ('success', 'error', 'warning', 'info')
   * @param {number} duration - Duration in milliseconds
   */
  showNotification(message, type = 'info', duration = 3000) {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
      <div class="notification-content">
        <span class="notification-message">${message}</span>
        <button class="notification-close" aria-label="Close notification">&times;</button>
      </div>
    `;

    document.body.appendChild(notification);

    // Show notification
    setTimeout(() => {
      notification.classList.add('show');
    }, 10);

    // Auto-hide notification
    const hideNotification = () => {
      notification.classList.remove('show');
      setTimeout(() => {
        if (notification.parentNode) {
          notification.parentNode.removeChild(notification);
        }
      }, 300);
    };

    // Close button functionality
    const closeButton = notification.querySelector('.notification-close');
    closeButton.addEventListener('click', hideNotification);

    // Auto-hide after duration
    setTimeout(hideNotification, duration);

    // Announce to screen readers
    if (this.announceToScreenReader) {
      this.announceToScreenReader(message);
    }
  }

  /**
   * Animate element into view
   * @param {Element} element - Element to animate
   * @param {string} animation - Animation type
   */
  animateElement(element, animation = 'fadeInUp') {
    if (!element) return;

    element.style.animation = `${animation} 0.6s ease-out forwards`;
    
    // Clean up after animation
    element.addEventListener('animationend', () => {
      element.style.animation = '';
    }, { once: true });
  }
}

// Initialize interaction manager
const interactionManager = new InteractionManager();

// Export for use in other scripts
window.InteractionManager = InteractionManager;
window.interactionManager = interactionManager;