/**
 * Final Integration and Polish Module for AI Tech Landing Page
 * Coordinates all components and adds final touches for production readiness
 * 
 * Key responsibilities:
 * - Wire all components together seamlessly
 * - Add final animations and polish effects
 * - Optimize bundle size and performance
 * - Ensure all features work cohesively
 * - Add production-ready enhancements
 */

class FinalIntegration {
  constructor() {
    this.components = {};
    this.isInitialized = false;
    this.performanceMetrics = {};
    this.errorCount = 0;
    
    this.init();
  }

  /**
   * Initialize final integration
   */
  init() {
    Utils.domReady(() => {
      try {
        console.log('Starting final integration...');
        
        // Start performance monitoring
        this.startPerformanceMonitoring();
        
        // Wire all components together
        this.wireComponents();
        
        // Add final polish effects
        this.addPolishEffects();
        
        // Optimize performance
        this.optimizePerformance();
        
        // Add production enhancements
        this.addProductionEnhancements();
        
        // Validate integration
        this.validateIntegration();
        
        this.isInitialized = true;
        console.log('Final integration completed successfully');
        
        // Report integration status
        this.reportIntegrationStatus();
        
      } catch (error) {
        console.error('Final integration failed:', error);
        this.handleIntegrationError(error);
      }
    });
  }

  /**
   * Wire all components together
   */
  wireComponents() {
    console.log('Wiring components together...');
    
    // Get references to all major components
    this.components = {
      app: window.App,
      navigation: window.App?.navigation,
      browserCompatibility: window.BrowserCompatibility,
      utils: window.Utils
    };

    // Verify all components are available
    this.verifyComponents();
    
    // Create component communication channels
    this.setupComponentCommunication();
    
    // Integrate error handling across components
    this.integrateErrorHandling();
    
    // Setup cross-component event coordination
    this.setupEventCoordination();
  }

  /**
   * Verify all required components are available
   */
  verifyComponents() {
    const requiredComponents = ['app', 'utils'];
    const missingComponents = [];

    requiredComponents.forEach(component => {
      if (!this.components[component]) {
        missingComponents.push(component);
      }
    });

    if (missingComponents.length > 0) {
      throw new Error(`Missing required components: ${missingComponents.join(', ')}`);
    }

    console.log('All required components verified');
  }

  /**
   * Setup communication channels between components
   */
  setupComponentCommunication() {
    // Create global event bus for component communication
    window.EventBus = {
      events: {},
      
      on(event, callback) {
        if (!this.events[event]) {
          this.events[event] = [];
        }
        this.events[event].push(callback);
      },
      
      emit(event, data) {
        if (this.events[event]) {
          this.events[event].forEach(callback => {
            try {
              callback(data);
            } catch (error) {
              console.error(`Error in event handler for ${event}:`, error);
            }
          });
        }
      },
      
      off(event, callback) {
        if (this.events[event]) {
          this.events[event] = this.events[event].filter(cb => cb !== callback);
        }
      }
    };

    // Setup component event listeners
    this.setupComponentEventListeners();
  }

  /**
   * Setup event listeners for component coordination
   */
  setupComponentEventListeners() {
    // Navigation events
    window.EventBus.on('navigation:sectionChange', (data) => {
      this.handleSectionChange(data);
    });

    // Performance events
    window.EventBus.on('performance:metric', (data) => {
      this.recordPerformanceMetric(data);
    });

    // Error events
    window.EventBus.on('error:occurred', (data) => {
      this.handleComponentError(data);
    });

    // User interaction events
    window.EventBus.on('interaction:tracked', (data) => {
      this.handleUserInteraction(data);
    });
  }

  /**
   * Integrate error handling across all components
   */
  integrateErrorHandling() {
    // Global error handler
    window.addEventListener('error', (e) => {
      this.errorCount++;
      this.handleGlobalError(e.error, 'JavaScript Error');
    });

    window.addEventListener('unhandledrejection', (e) => {
      this.errorCount++;
      this.handleGlobalError(e.reason, 'Unhandled Promise Rejection');
    });

    // Component-specific error handlers
    this.setupComponentErrorHandlers();
  }

  /**
   * Setup error handlers for each component
   */
  setupComponentErrorHandlers() {
    // Wrap component methods with error handling
    if (this.components.app) {
      this.wrapWithErrorHandling(this.components.app, 'App');
    }

    if (this.components.navigation) {
      this.wrapWithErrorHandling(this.components.navigation, 'Navigation');
    }
  }

  /**
   * Wrap component methods with error handling
   */
  wrapWithErrorHandling(component, componentName) {
    const originalMethods = {};
    
    Object.getOwnPropertyNames(Object.getPrototypeOf(component)).forEach(methodName => {
      if (typeof component[methodName] === 'function' && methodName !== 'constructor') {
        originalMethods[methodName] = component[methodName];
        
        component[methodName] = (...args) => {
          try {
            return originalMethods[methodName].apply(component, args);
          } catch (error) {
            console.error(`Error in ${componentName}.${methodName}:`, error);
            window.EventBus.emit('error:occurred', {
              component: componentName,
              method: methodName,
              error: error,
              args: args
            });
            
            // Return a safe fallback
            return null;
          }
        };
      }
    });
  }

  /**
   * Setup event coordination between components
   */
  setupEventCoordination() {
    // Coordinate scroll events
    this.coordinateScrollEvents();
    
    // Coordinate resize events
    this.coordinateResizeEvents();
    
    // Coordinate focus events
    this.coordinateFocusEvents();
  }

  /**
   * Coordinate scroll events across components
   */
  coordinateScrollEvents() {
    let scrollTimeout;
    
    const coordinatedScrollHandler = Utils.throttle(() => {
      const scrollData = {
        position: window.pageYOffset,
        percentage: Utils.getScrollPercentage(),
        direction: this.getScrollDirection()
      };

      // Clear any existing timeout
      clearTimeout(scrollTimeout);
      
      // Emit scroll start event immediately
      window.EventBus.emit('scroll:active', scrollData);
      
      // Emit scroll end event after scrolling stops
      scrollTimeout = setTimeout(() => {
        window.EventBus.emit('scroll:ended', scrollData);
      }, 150);
      
    }, 16);

    window.addEventListener('scroll', coordinatedScrollHandler, { passive: true });
  }

  /**
   * Coordinate resize events across components
   */
  coordinateResizeEvents() {
    const coordinatedResizeHandler = Utils.debounce(() => {
      const resizeData = {
        width: window.innerWidth,
        height: window.innerHeight,
        isMobile: window.innerWidth < 768,
        isTablet: window.innerWidth >= 768 && window.innerWidth < 1024
      };

      window.EventBus.emit('viewport:resized', resizeData);
    }, 250);

    window.addEventListener('resize', coordinatedResizeHandler);
  }

  /**
   * Coordinate focus events for accessibility
   */
  coordinateFocusEvents() {
    let focusTimeout;
    
    document.addEventListener('focusin', (e) => {
      clearTimeout(focusTimeout);
      
      focusTimeout = setTimeout(() => {
        window.EventBus.emit('focus:changed', {
          element: e.target,
          type: 'focusin'
        });
      }, 10);
    });

    document.addEventListener('focusout', (e) => {
      clearTimeout(focusTimeout);
      
      focusTimeout = setTimeout(() => {
        window.EventBus.emit('focus:changed', {
          element: e.target,
          type: 'focusout'
        });
      }, 10);
    });
  }

  /**
   * Add final polish effects
   */
  addPolishEffects() {
    console.log('Adding final polish effects...');
    
    // Add smooth page transitions
    this.addPageTransitions();
    
    // Add micro-interactions
    this.addMicroInteractions();
    
    // Add loading states
    this.addLoadingStates();
    
    // Add scroll-based animations
    this.addScrollAnimations();
    
    // Add hover enhancements
    this.addHoverEnhancements();
  }

  /**
   * Add smooth page transitions
   */
  addPageTransitions() {
    // Add page load animation
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease-in-out';
    
    Utils.domReady(() => {
      setTimeout(() => {
        document.body.style.opacity = '1';
      }, 100);
    });

    // Add section transition effects
    const sections = document.querySelectorAll('.section');
    sections.forEach((section, index) => {
      section.style.transform = 'translateY(20px)';
      section.style.opacity = '0';
      section.style.transition = 'all 0.6s ease-out';
      section.style.transitionDelay = `${index * 0.1}s`;
      
      setTimeout(() => {
        section.style.transform = 'translateY(0)';
        section.style.opacity = '1';
      }, 200 + (index * 100));
    });
  }

  /**
   * Add micro-interactions
   */
  addMicroInteractions() {
    // Button press effects
    this.addButtonPressEffects();
    
    // Link hover effects
    this.addLinkHoverEffects();
    
    // Card interaction effects
    this.addCardInteractionEffects();
    
    // Form interaction effects
    this.addFormInteractionEffects();
  }

  /**
   * Add button press effects
   */
  addButtonPressEffects() {
    const buttons = document.querySelectorAll('.btn, button');
    
    buttons.forEach(button => {
      button.addEventListener('mousedown', () => {
        button.style.transform = 'scale(0.98)';
      });
      
      button.addEventListener('mouseup', () => {
        button.style.transform = 'scale(1)';
      });
      
      button.addEventListener('mouseleave', () => {
        button.style.transform = 'scale(1)';
      });
    });
  }

  /**
   * Add link hover effects
   */
  addLinkHoverEffects() {
    const links = document.querySelectorAll('a:not(.btn)');
    
    links.forEach(link => {
      link.addEventListener('mouseenter', () => {
        link.style.transition = 'all 0.2s ease';
        link.style.transform = 'translateY(-1px)';
      });
      
      link.addEventListener('mouseleave', () => {
        link.style.transform = 'translateY(0)';
      });
    });
  }

  /**
   * Add card interaction effects
   */
  addCardInteractionEffects() {
    const cards = document.querySelectorAll('.card, .use-case-card, .benefit-item, .implementation-card');
    
    cards.forEach(card => {
      card.addEventListener('mouseenter', () => {
        card.style.transition = 'all 0.3s ease';
        card.style.transform = 'translateY(-5px)';
        card.style.boxShadow = '0 10px 25px rgba(0,0,0,0.15)';
      });
      
      card.addEventListener('mouseleave', () => {
        card.style.transform = 'translateY(0)';
        card.style.boxShadow = '';
      });
    });
  }

  /**
   * Add form interaction effects
   */
  addFormInteractionEffects() {
    const inputs = document.querySelectorAll('input, textarea, select');
    
    inputs.forEach(input => {
      input.addEventListener('focus', () => {
        input.style.transition = 'all 0.2s ease';
        input.style.transform = 'scale(1.02)';
      });
      
      input.addEventListener('blur', () => {
        input.style.transform = 'scale(1)';
      });
    });
  }

  /**
   * Add loading states for dynamic content
   */
  addLoadingStates() {
    // Add skeleton loading for images
    this.addImageLoadingStates();
    
    // Add loading states for async operations
    this.addAsyncLoadingStates();
  }

  /**
   * Add loading states for images
   */
  addImageLoadingStates() {
    const images = document.querySelectorAll('img');
    
    images.forEach(img => {
      if (!img.complete) {
        img.style.opacity = '0';
        img.style.transition = 'opacity 0.3s ease';
        
        img.addEventListener('load', () => {
          img.style.opacity = '1';
        });
        
        img.addEventListener('error', () => {
          img.style.opacity = '0.5';
          img.alt = 'Image failed to load';
        });
      }
    });
  }

  /**
   * Add loading states for async operations
   */
  addAsyncLoadingStates() {
    // Create loading overlay utility
    window.LoadingOverlay = {
      show(message = 'Loading...') {
        const overlay = document.createElement('div');
        overlay.id = 'loading-overlay';
        overlay.innerHTML = `
          <div class="loading-content">
            <div class="loading-spinner"></div>
            <div class="loading-message">${message}</div>
          </div>
        `;
        overlay.style.cssText = `
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: rgba(255,255,255,0.9);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 10000;
          backdrop-filter: blur(5px);
        `;
        
        document.body.appendChild(overlay);
      },
      
      hide() {
        const overlay = document.getElementById('loading-overlay');
        if (overlay) {
          overlay.style.opacity = '0';
          setTimeout(() => {
            overlay.remove();
          }, 300);
        }
      }
    };
  }

  /**
   * Add scroll-based animations
   */
  addScrollAnimations() {
    // Parallax effects for hero section
    this.addParallaxEffects();
    
    // Reveal animations on scroll
    this.addRevealAnimations();
    
    // Progress indicators
    this.addProgressIndicators();
  }

  /**
   * Add parallax effects
   */
  addParallaxEffects() {
    const heroSection = document.getElementById('hero');
    if (!heroSection) return;

    const parallaxElements = heroSection.querySelectorAll('.hero-visual, .floating-card');
    
    window.addEventListener('scroll', Utils.throttle(() => {
      const scrolled = window.pageYOffset;
      const rate = scrolled * -0.5;
      
      parallaxElements.forEach((element, index) => {
        const speed = 0.3 + (index * 0.1);
        element.style.transform = `translateY(${rate * speed}px)`;
      });
    }, 16), { passive: true });
  }

  /**
   * Add reveal animations on scroll
   */
  addRevealAnimations() {
    const revealElements = document.querySelectorAll('.section-title, .section-subtitle, .card, .benefit-item');
    
    if ('IntersectionObserver' in window) {
      const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            revealObserver.unobserve(entry.target);
          }
        });
      }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
      });

      revealElements.forEach(element => {
        element.classList.add('reveal-element');
        revealObserver.observe(element);
      });
    }
  }

  /**
   * Add progress indicators
   */
  addProgressIndicators() {
    // Reading progress bar
    const progressBar = document.createElement('div');
    progressBar.id = 'reading-progress';
    progressBar.style.cssText = `
      position: fixed;
      top: 0;
      left: 0;
      width: 0%;
      height: 3px;
      background: linear-gradient(90deg, #3b82f6, #8b5cf6);
      z-index: 1000;
      transition: width 0.1s ease;
    `;
    
    document.body.appendChild(progressBar);
    
    window.addEventListener('scroll', Utils.throttle(() => {
      const scrollPercent = Utils.getScrollPercentage();
      progressBar.style.width = `${scrollPercent}%`;
    }, 16), { passive: true });
  }

  /**
   * Add hover enhancements
   */
  addHoverEnhancements() {
    // Magnetic effect for buttons
    this.addMagneticEffect();
    
    // Glow effects
    this.addGlowEffects();
    
    // Tilt effects
    this.addTiltEffects();
  }

  /**
   * Add magnetic effect to interactive elements
   */
  addMagneticEffect() {
    const magneticElements = document.querySelectorAll('.btn-primary, .floating-card');
    
    magneticElements.forEach(element => {
      element.addEventListener('mousemove', (e) => {
        const rect = element.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        
        element.style.transform = `translate(${x * 0.1}px, ${y * 0.1}px)`;
      });
      
      element.addEventListener('mouseleave', () => {
        element.style.transform = 'translate(0, 0)';
      });
    });
  }

  /**
   * Add glow effects
   */
  addGlowEffects() {
    const glowElements = document.querySelectorAll('.btn-primary');
    
    glowElements.forEach(element => {
      element.addEventListener('mouseenter', () => {
        element.style.boxShadow = '0 0 20px rgba(59, 130, 246, 0.5)';
      });
      
      element.addEventListener('mouseleave', () => {
        element.style.boxShadow = '';
      });
    });
  }

  /**
   * Add tilt effects
   */
  addTiltEffects() {
    const tiltElements = document.querySelectorAll('.use-case-card, .implementation-card');
    
    tiltElements.forEach(element => {
      element.addEventListener('mousemove', (e) => {
        const rect = element.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = (y - centerY) / centerY * -10;
        const rotateY = (x - centerX) / centerX * 10;
        
        element.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
      });
      
      element.addEventListener('mouseleave', () => {
        element.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg)';
      });
    });
  }

  /**
   * Optimize performance for production
   */
  optimizePerformance() {
    console.log('Optimizing performance...');
    
    // Optimize images
    this.optimizeImages();
    
    // Optimize animations
    this.optimizeAnimations();
    
    // Optimize event listeners
    this.optimizeEventListeners();
    
    // Optimize memory usage
    this.optimizeMemoryUsage();
  }

  /**
   * Optimize images for better performance
   */
  optimizeImages() {
    const images = document.querySelectorAll('img');
    
    images.forEach(img => {
      // Add loading="lazy" for images below the fold
      if (!img.hasAttribute('loading')) {
        const rect = img.getBoundingClientRect();
        if (rect.top > window.innerHeight) {
          img.loading = 'lazy';
        }
      }
      
      // Add decoding="async" for better performance
      img.decoding = 'async';
    });
  }

  /**
   * Optimize animations for better performance
   */
  optimizeAnimations() {
    // Use will-change property for animated elements
    const animatedElements = document.querySelectorAll('.floating-card, .btn, .nav-link');
    
    animatedElements.forEach(element => {
      element.style.willChange = 'transform';
      
      // Remove will-change after animation
      element.addEventListener('transitionend', () => {
        element.style.willChange = 'auto';
      });
    });
    
    // Reduce motion for users who prefer it
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      this.reduceMotion();
    }
  }

  /**
   * Reduce motion for accessibility
   */
  reduceMotion() {
    const style = document.createElement('style');
    style.textContent = `
      *, *::before, *::after {
        animation-duration: 0.01ms !important;
        animation-iteration-count: 1 !important;
        transition-duration: 0.01ms !important;
      }
    `;
    document.head.appendChild(style);
  }

  /**
   * Optimize event listeners
   */
  optimizeEventListeners() {
    // Use passive listeners where possible
    const passiveEvents = ['scroll', 'touchstart', 'touchmove', 'wheel'];
    
    passiveEvents.forEach(eventType => {
      // Replace existing listeners with passive ones
      this.makeEventListenersPassive(eventType);
    });
  }

  /**
   * Make event listeners passive for better performance
   */
  makeEventListenersPassive(eventType) {
    const originalAddEventListener = EventTarget.prototype.addEventListener;
    
    EventTarget.prototype.addEventListener = function(type, listener, options) {
      if (type === eventType && typeof options !== 'object') {
        options = { passive: true };
      } else if (type === eventType && typeof options === 'object' && !options.hasOwnProperty('passive')) {
        options.passive = true;
      }
      
      return originalAddEventListener.call(this, type, listener, options);
    };
  }

  /**
   * Optimize memory usage
   */
  optimizeMemoryUsage() {
    // Clean up unused event listeners
    this.cleanupEventListeners();
    
    // Implement object pooling for frequently created objects
    this.implementObjectPooling();
    
    // Monitor memory usage
    this.monitorMemoryUsage();
  }

  /**
   * Clean up unused event listeners
   */
  cleanupEventListeners() {
    // Store references to event listeners for cleanup
    window.EventListenerRegistry = window.EventListenerRegistry || [];
    
    // Override addEventListener to track listeners
    const originalAddEventListener = EventTarget.prototype.addEventListener;
    EventTarget.prototype.addEventListener = function(type, listener, options) {
      window.EventListenerRegistry.push({
        target: this,
        type: type,
        listener: listener,
        options: options
      });
      
      return originalAddEventListener.call(this, type, listener, options);
    };
  }

  /**
   * Implement object pooling for performance
   */
  implementObjectPooling() {
    // Create object pool for frequently used objects
    window.ObjectPool = {
      pools: {},
      
      get(type, factory) {
        if (!this.pools[type]) {
          this.pools[type] = [];
        }
        
        return this.pools[type].pop() || factory();
      },
      
      release(type, object) {
        if (!this.pools[type]) {
          this.pools[type] = [];
        }
        
        // Reset object properties
        if (object && typeof object === 'object') {
          Object.keys(object).forEach(key => {
            delete object[key];
          });
        }
        
        this.pools[type].push(object);
      }
    };
  }

  /**
   * Monitor memory usage
   */
  monitorMemoryUsage() {
    if ('memory' in performance) {
      setInterval(() => {
        const memInfo = performance.memory;
        
        if (memInfo.usedJSHeapSize > memInfo.jsHeapSizeLimit * 0.9) {
          console.warn('High memory usage detected');
          this.performMemoryCleanup();
        }
      }, 30000); // Check every 30 seconds
    }
  }

  /**
   * Perform memory cleanup
   */
  performMemoryCleanup() {
    // Force garbage collection if available
    if (window.gc) {
      window.gc();
    }
    
    // Clear object pools
    if (window.ObjectPool) {
      Object.keys(window.ObjectPool.pools).forEach(type => {
        window.ObjectPool.pools[type] = [];
      });
    }
    
    console.log('Memory cleanup performed');
  }

  /**
   * Add production enhancements
   */
  addProductionEnhancements() {
    console.log('Adding production enhancements...');
    
    // Add analytics integration
    this.setupAnalytics();
    
    // Add error reporting
    this.setupErrorReporting();
    
    // Add performance monitoring
    this.setupPerformanceMonitoring();
    
    // Add user feedback collection
    this.setupUserFeedback();
  }

  /**
   * Setup analytics integration
   */
  setupAnalytics() {
    // Placeholder for analytics integration
    window.Analytics = {
      track(event, properties = {}) {
        console.log('Analytics event:', event, properties);
        
        // In production, this would send to your analytics service
        // Example: gtag('event', event, properties);
      },
      
      page(name, properties = {}) {
        console.log('Analytics page view:', name, properties);
        
        // In production, this would track page views
        // Example: gtag('config', 'GA_MEASUREMENT_ID', { page_title: name });
      }
    };
    
    // Track initial page load
    window.Analytics.page('AI Tech Landing Page');
  }

  /**
   * Setup error reporting
   */
  setupErrorReporting() {
    window.ErrorReporter = {
      report(error, context = {}) {
        const errorData = {
          message: error.message,
          stack: error.stack,
          url: window.location.href,
          userAgent: navigator.userAgent,
          timestamp: new Date().toISOString(),
          context: context
        };
        
        console.error('Error reported:', errorData);
        
        // In production, this would send to your error reporting service
        // Example: Sentry.captureException(error, { extra: context });
      }
    };
  }

  /**
   * Start performance monitoring
   */
  startPerformanceMonitoring() {
    this.performanceStartTime = performance.now();
    
    // Monitor Core Web Vitals
    this.monitorCoreWebVitals();
    
    // Monitor custom metrics
    this.monitorCustomMetrics();
  }

  /**
   * Monitor Core Web Vitals
   */
  monitorCoreWebVitals() {
    if ('PerformanceObserver' in window) {
      // Largest Contentful Paint (LCP)
      const lcpObserver = new PerformanceObserver((list) => {
        const entries = list.getEntries();
        const lastEntry = entries[entries.length - 1];
        
        this.performanceMetrics.lcp = lastEntry.startTime;
        console.log('LCP:', lastEntry.startTime);
      });
      
      lcpObserver.observe({ entryTypes: ['largest-contentful-paint'] });
      
      // First Input Delay (FID)
      const fidObserver = new PerformanceObserver((list) => {
        const entries = list.getEntries();
        entries.forEach(entry => {
          this.performanceMetrics.fid = entry.processingStart - entry.startTime;
          console.log('FID:', entry.processingStart - entry.startTime);
        });
      });
      
      fidObserver.observe({ entryTypes: ['first-input'] });
      
      // Cumulative Layout Shift (CLS)
      let clsValue = 0;
      const clsObserver = new PerformanceObserver((list) => {
        const entries = list.getEntries();
        entries.forEach(entry => {
          if (!entry.hadRecentInput) {
            clsValue += entry.value;
          }
        });
        
        this.performanceMetrics.cls = clsValue;
        console.log('CLS:', clsValue);
      });
      
      clsObserver.observe({ entryTypes: ['layout-shift'] });
    }
  }

  /**
   * Monitor custom performance metrics
   */
  monitorCustomMetrics() {
    // Time to Interactive (TTI)
    this.measureTimeToInteractive();
    
    // Bundle size metrics
    this.measureBundleSize();
    
    // Memory usage
    this.measureMemoryUsage();
  }

  /**
   * Measure Time to Interactive
   */
  measureTimeToInteractive() {
    window.addEventListener('load', () => {
      setTimeout(() => {
        this.performanceMetrics.tti = performance.now() - this.performanceStartTime;
        console.log('TTI:', this.performanceMetrics.tti);
      }, 0);
    });
  }

  /**
   * Measure bundle size
   */
  measureBundleSize() {
    if ('PerformanceObserver' in window) {
      const resourceObserver = new PerformanceObserver((list) => {
        const entries = list.getEntries();
        let totalSize = 0;
        
        entries.forEach(entry => {
          if (entry.name.includes('.js') || entry.name.includes('.css')) {
            totalSize += entry.transferSize || 0;
          }
        });
        
        this.performanceMetrics.bundleSize = totalSize;
        console.log('Bundle size:', totalSize, 'bytes');
      });
      
      resourceObserver.observe({ entryTypes: ['resource'] });
    }
  }

  /**
   * Measure memory usage
   */
  measureMemoryUsage() {
    if ('memory' in performance) {
      setInterval(() => {
        this.performanceMetrics.memoryUsage = {
          used: performance.memory.usedJSHeapSize,
          total: performance.memory.totalJSHeapSize,
          limit: performance.memory.jsHeapSizeLimit
        };
      }, 5000);
    }
  }

  /**
   * Setup performance monitoring
   */
  setupPerformanceMonitoring() {
    window.PerformanceMonitor = {
      metrics: this.performanceMetrics,
      
      getMetrics() {
        return this.metrics;
      },
      
      reportMetrics() {
        console.log('Performance Metrics:', this.metrics);
        
        // In production, send to analytics
        window.Analytics?.track('performance_metrics', this.metrics);
      }
    };
  }

  /**
   * Setup user feedback collection
   */
  setupUserFeedback() {
    // Add feedback widget (placeholder)
    window.UserFeedback = {
      collect(type, data) {
        console.log('User feedback:', type, data);
        
        // In production, send to feedback service
      },
      
      showFeedbackWidget() {
        // Show feedback collection UI
        console.log('Feedback widget shown');
      }
    };
  }

  /**
   * Validate integration
   */
  validateIntegration() {
    console.log('Validating integration...');
    
    const validationResults = {
      components: this.validateComponents(),
      performance: this.validatePerformance(),
      accessibility: this.validateAccessibility(),
      functionality: this.validateFunctionality()
    };

    const allValid = Object.values(validationResults).every(result => result.valid);
    
    if (allValid) {
      console.log('✅ Integration validation passed');
    } else {
      console.warn('⚠️ Integration validation issues found:', validationResults);
    }

    return validationResults;
  }

  /**
   * Validate components
   */
  validateComponents() {
    const issues = [];
    
    // Check if all required components are initialized
    if (!this.components.app) issues.push('App component not initialized');
    if (!this.components.utils) issues.push('Utils not available');
    
    // Check if event bus is working
    try {
      window.EventBus.emit('test', {});
    } catch (error) {
      issues.push('Event bus not working');
    }

    return {
      valid: issues.length === 0,
      issues: issues
    };
  }

  /**
   * Validate performance
   */
  validatePerformance() {
    const issues = [];
    
    // Check if performance metrics are being collected
    if (Object.keys(this.performanceMetrics).length === 0) {
      issues.push('No performance metrics collected');
    }
    
    // Check for memory leaks
    if ('memory' in performance) {
      const memInfo = performance.memory;
      if (memInfo.usedJSHeapSize > memInfo.jsHeapSizeLimit * 0.8) {
        issues.push('High memory usage detected');
      }
    }

    return {
      valid: issues.length === 0,
      issues: issues
    };
  }

  /**
   * Validate accessibility
   */
  validateAccessibility() {
    const issues = [];
    
    // Check for missing alt attributes
    const images = document.querySelectorAll('img:not([alt])');
    if (images.length > 0) {
      issues.push(`${images.length} images missing alt attributes`);
    }
    
    // Check for missing ARIA labels
    const buttons = document.querySelectorAll('button:not([aria-label]):not([aria-labelledby])');
    if (buttons.length > 0) {
      issues.push(`${buttons.length} buttons missing ARIA labels`);
    }

    return {
      valid: issues.length === 0,
      issues: issues
    };
  }

  /**
   * Validate functionality
   */
  validateFunctionality() {
    const issues = [];
    
    // Check navigation
    const navLinks = document.querySelectorAll('.nav-link');
    if (navLinks.length === 0) {
      issues.push('No navigation links found');
    }
    
    // Check sections
    const sections = document.querySelectorAll('.section');
    if (sections.length === 0) {
      issues.push('No sections found');
    }

    return {
      valid: issues.length === 0,
      issues: issues
    };
  }

  /**
   * Report integration status
   */
  reportIntegrationStatus() {
    const status = {
      initialized: this.isInitialized,
      components: Object.keys(this.components).length,
      errors: this.errorCount,
      performance: this.performanceMetrics,
      timestamp: new Date().toISOString()
    };

    console.log('Integration Status:', status);
    
    // Store status globally for debugging
    window.IntegrationStatus = status;
    
    // Emit integration complete event
    window.EventBus?.emit('integration:complete', status);
  }

  /**
   * Handle section changes
   */
  handleSectionChange(data) {
    console.log('Section changed:', data);
    
    // Track section views
    window.Analytics?.track('section_view', {
      section: data.section,
      timestamp: Date.now()
    });
  }

  /**
   * Record performance metrics
   */
  recordPerformanceMetric(data) {
    this.performanceMetrics[data.name] = data.value;
    
    // Report critical metrics immediately
    if (data.critical) {
      window.PerformanceMonitor?.reportMetrics();
    }
  }

  /**
   * Handle component errors
   */
  handleComponentError(data) {
    this.errorCount++;
    
    console.error(`Component error in ${data.component}.${data.method}:`, data.error);
    
    // Report error
    window.ErrorReporter?.report(data.error, {
      component: data.component,
      method: data.method,
      args: data.args
    });
  }

  /**
   * Handle user interactions
   */
  handleUserInteraction(data) {
    // Track user interactions
    window.Analytics?.track('user_interaction', data);
  }

  /**
   * Handle global errors
   */
  handleGlobalError(error, type) {
    console.error(`${type}:`, error);
    
    // Report error
    window.ErrorReporter?.report(error, { type: type });
    
    // Show user-friendly error message if needed
    if (this.errorCount > 5) {
      this.showErrorMessage('Multiple errors detected. Please refresh the page.');
    }
  }

  /**
   * Handle integration errors
   */
  handleIntegrationError(error) {
    console.error('Integration error:', error);
    
    // Attempt graceful degradation
    this.enableFallbackMode();
    
    // Report error
    window.ErrorReporter?.report(error, { phase: 'integration' });
  }

  /**
   * Enable fallback mode for graceful degradation
   */
  enableFallbackMode() {
    console.log('Enabling fallback mode...');
    
    document.body.classList.add('fallback-mode');
    
    // Disable advanced features
    const style = document.createElement('style');
    style.textContent = `
      .fallback-mode * {
        animation: none !important;
        transition: none !important;
      }
      
      .fallback-mode .floating-card {
        position: static !important;
        transform: none !important;
      }
    `;
    document.head.appendChild(style);
  }

  /**
   * Show error message to user
   */
  showErrorMessage(message) {
    const errorDiv = document.createElement('div');
    errorDiv.style.cssText = `
      position: fixed;
      top: 20px;
      right: 20px;
      background: #f8d7da;
      color: #721c24;
      padding: 15px;
      border-radius: 6px;
      border: 1px solid #f5c6cb;
      z-index: 10000;
      max-width: 300px;
    `;
    errorDiv.textContent = message;
    
    document.body.appendChild(errorDiv);
    
    setTimeout(() => {
      errorDiv.remove();
    }, 5000);
  }

  /**
   * Get scroll direction
   */
  getScrollDirection() {
    const currentScroll = window.pageYOffset;
    const direction = currentScroll > (this.lastScrollPosition || 0) ? 'down' : 'up';
    this.lastScrollPosition = currentScroll;
    return direction;
  }

  /**
   * Get integration status
   */
  getStatus() {
    return {
      initialized: this.isInitialized,
      components: this.components,
      errorCount: this.errorCount,
      performanceMetrics: this.performanceMetrics
    };
  }
}

// Initialize final integration
const finalIntegration = new FinalIntegration();

// Export for debugging
window.FinalIntegration = finalIntegration;