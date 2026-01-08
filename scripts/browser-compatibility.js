/**
 * Cross-browser compatibility module for the AI Tech Landing Page
 * Provides feature detection, polyfills, and browser-specific fallbacks
 * 
 * Supported browsers:
 * - Chrome 70+
 * - Firefox 65+
 * - Safari 12+
 * - Edge 79+
 * - Internet Explorer 11 (limited support)
 * 
 * Key features:
 * - Feature detection and polyfills
 * - CSS Grid and Flexbox fallbacks
 * - Intersection Observer polyfill
 * - Smooth scrolling fallbacks
 * - ES6+ feature detection and fallbacks
 */

class BrowserCompatibility {
  constructor() {
    this.browserInfo = this.detectBrowser();
    this.supportedFeatures = this.detectFeatures();
    this.init();
  }

  /**
   * Initialize browser compatibility checks and apply necessary polyfills
   */
  init() {
    console.log('Browser detected:', this.browserInfo);
    console.log('Supported features:', this.supportedFeatures);

    // Apply polyfills and fallbacks
    this.applyPolyfills();
    this.setupFallbacks();
    this.addBrowserClasses();
    this.optimizeForBrowser();
  }

  /**
   * Detect browser type and version
   * @returns {Object} Browser information
   */
  detectBrowser() {
    const userAgent = navigator.userAgent;
    const vendor = navigator.vendor;
    
    let browser = 'unknown';
    let version = 'unknown';
    let engine = 'unknown';

    // Chrome
    if (/Chrome/.test(userAgent) && /Google Inc/.test(vendor)) {
      browser = 'chrome';
      const match = userAgent.match(/Chrome\/(\d+)/);
      version = match ? parseInt(match[1]) : 'unknown';
      engine = 'blink';
    }
    // Firefox
    else if (/Firefox/.test(userAgent)) {
      browser = 'firefox';
      const match = userAgent.match(/Firefox\/(\d+)/);
      version = match ? parseInt(match[1]) : 'unknown';
      engine = 'gecko';
    }
    // Safari
    else if (/Safari/.test(userAgent) && /Apple Computer/.test(vendor)) {
      browser = 'safari';
      const match = userAgent.match(/Version\/(\d+)/);
      version = match ? parseInt(match[1]) : 'unknown';
      engine = 'webkit';
    }
    // Edge (Chromium-based)
    else if (/Edg/.test(userAgent)) {
      browser = 'edge';
      const match = userAgent.match(/Edg\/(\d+)/);
      version = match ? parseInt(match[1]) : 'unknown';
      engine = 'blink';
    }
    // Internet Explorer
    else if (/Trident/.test(userAgent) || /MSIE/.test(userAgent)) {
      browser = 'ie';
      const match = userAgent.match(/(?:MSIE |rv:)(\d+)/);
      version = match ? parseInt(match[1]) : 'unknown';
      engine = 'trident';
    }

    return {
      name: browser,
      version: version,
      engine: engine,
      userAgent: userAgent,
      isMobile: /Mobi|Android/i.test(userAgent),
      isTablet: /Tablet|iPad/i.test(userAgent)
    };
  }

  /**
   * Detect supported browser features
   * @returns {Object} Feature support information
   */
  detectFeatures() {
    return {
      // CSS Features
      cssGrid: this.supportsCSSGrid(),
      flexbox: this.supportsFlexbox(),
      customProperties: this.supportsCustomProperties(),
      objectFit: this.supportsObjectFit(),
      
      // JavaScript Features
      intersectionObserver: 'IntersectionObserver' in window,
      requestIdleCallback: 'requestIdleCallback' in window,
      serviceWorker: 'serviceWorker' in navigator,
      webp: this.supportsWebP(),
      
      // ES6+ Features
      arrow: this.supportsArrowFunctions(),
      const: this.supportsConst(),
      let: this.supportsLet(),
      templateLiterals: this.supportsTemplateLiterals(),
      
      // Animation Features
      smoothScroll: this.supportsSmoothScroll(),
      transforms: this.supportsTransforms(),
      transitions: this.supportsTransitions(),
      
      // Performance Features
      performanceObserver: 'PerformanceObserver' in window,
      passiveEvents: this.supportsPassiveEvents()
    };
  }

  /**
   * Check CSS Grid support
   * @returns {boolean} True if CSS Grid is supported
   */
  supportsCSSGrid() {
    return CSS.supports('display', 'grid');
  }

  /**
   * Check Flexbox support
   * @returns {boolean} True if Flexbox is supported
   */
  supportsFlexbox() {
    return CSS.supports('display', 'flex');
  }

  /**
   * Check CSS Custom Properties support
   * @returns {boolean} True if CSS Custom Properties are supported
   */
  supportsCustomProperties() {
    return CSS.supports('--test', 'value');
  }

  /**
   * Check object-fit support
   * @returns {boolean} True if object-fit is supported
   */
  supportsObjectFit() {
    return CSS.supports('object-fit', 'cover');
  }

  /**
   * Check WebP support
   * @returns {Promise<boolean>} Promise that resolves to WebP support status
   */
  supportsWebP() {
    return new Promise((resolve) => {
      const webP = new Image();
      webP.onload = webP.onerror = () => {
        resolve(webP.height === 2);
      };
      webP.src = 'data:image/webp;base64,UklGRjoAAABXRUJQVlA4IC4AAACyAgCdASoCAAIALmk0mk0iIiIiIgBoSygABc6WWgAA/veff/0PP8bA//LwYAAA';
    });
  }

  /**
   * Check arrow function support
   * @returns {boolean} True if arrow functions are supported
   */
  supportsArrowFunctions() {
    try {
      eval('() => {}');
      return true;
    } catch (e) {
      return false;
    }
  }

  /**
   * Check const support
   * @returns {boolean} True if const is supported
   */
  supportsConst() {
    try {
      eval('const test = 1;');
      return true;
    } catch (e) {
      return false;
    }
  }

  /**
   * Check let support
   * @returns {boolean} True if let is supported
   */
  supportsLet() {
    try {
      eval('let test = 1;');
      return true;
    } catch (e) {
      return false;
    }
  }

  /**
   * Check template literal support
   * @returns {boolean} True if template literals are supported
   */
  supportsTemplateLiterals() {
    try {
      eval('`test`');
      return true;
    } catch (e) {
      return false;
    }
  }

  /**
   * Check smooth scroll support
   * @returns {boolean} True if smooth scroll is supported
   */
  supportsSmoothScroll() {
    return 'scrollBehavior' in document.documentElement.style;
  }

  /**
   * Check CSS transforms support
   * @returns {boolean} True if transforms are supported
   */
  supportsTransforms() {
    return CSS.supports('transform', 'translateX(0)');
  }

  /**
   * Check CSS transitions support
   * @returns {boolean} True if transitions are supported
   */
  supportsTransitions() {
    return CSS.supports('transition', 'all 0.3s');
  }

  /**
   * Check passive event listeners support
   * @returns {boolean} True if passive events are supported
   */
  supportsPassiveEvents() {
    let passiveSupported = false;
    try {
      const options = {
        get passive() {
          passiveSupported = true;
          return false;
        }
      };
      window.addEventListener('test', null, options);
      window.removeEventListener('test', null, options);
    } catch (err) {
      passiveSupported = false;
    }
    return passiveSupported;
  }

  /**
   * Apply necessary polyfills based on feature detection
   */
  applyPolyfills() {
    // Intersection Observer polyfill
    if (!this.supportedFeatures.intersectionObserver) {
      this.loadIntersectionObserverPolyfill();
    }

    // Smooth scroll polyfill
    if (!this.supportedFeatures.smoothScroll) {
      this.applySmoothScrollPolyfill();
    }

    // RequestIdleCallback polyfill
    if (!this.supportedFeatures.requestIdleCallback) {
      this.applyRequestIdleCallbackPolyfill();
    }

    // CSS Custom Properties polyfill for IE
    if (!this.supportedFeatures.customProperties && this.browserInfo.name === 'ie') {
      this.loadCSSCustomPropertiesPolyfill();
    }

    // Object.assign polyfill for IE
    if (!Object.assign) {
      this.applyObjectAssignPolyfill();
    }

    // Array.from polyfill for IE
    if (!Array.from) {
      this.applyArrayFromPolyfill();
    }
  }

  /**
   * Load Intersection Observer polyfill
   */
  loadIntersectionObserverPolyfill() {
    console.log('Loading Intersection Observer polyfill');
    
    // Simple polyfill for basic functionality
    window.IntersectionObserver = window.IntersectionObserver || class {
      constructor(callback, options = {}) {
        this.callback = callback;
        this.options = options;
        this.elements = new Set();
        this.setupFallback();
      }

      observe(element) {
        this.elements.add(element);
      }

      unobserve(element) {
        this.elements.delete(element);
      }

      disconnect() {
        this.elements.clear();
        if (this.intervalId) {
          clearInterval(this.intervalId);
        }
      }

      setupFallback() {
        // Fallback using scroll events
        this.intervalId = setInterval(() => {
          const entries = [];
          this.elements.forEach(element => {
            const rect = element.getBoundingClientRect();
            const isIntersecting = rect.top < window.innerHeight && rect.bottom > 0;
            
            entries.push({
              target: element,
              isIntersecting: isIntersecting,
              intersectionRatio: isIntersecting ? 0.5 : 0
            });
          });
          
          if (entries.length > 0) {
            this.callback(entries);
          }
        }, 100);
      }
    };
  }

  /**
   * Apply smooth scroll polyfill
   */
  applySmoothScrollPolyfill() {
    console.log('Applying smooth scroll polyfill');
    
    // Override scrollTo and scrollIntoView for smooth behavior
    const originalScrollTo = window.scrollTo;
    const originalScrollIntoView = Element.prototype.scrollIntoView;

    window.scrollTo = function(options) {
      if (typeof options === 'object' && options.behavior === 'smooth') {
        Utils.smoothScrollTo(options.top || 0);
      } else {
        originalScrollTo.apply(window, arguments);
      }
    };

    Element.prototype.scrollIntoView = function(options) {
      if (typeof options === 'object' && options.behavior === 'smooth') {
        const rect = this.getBoundingClientRect();
        const targetPosition = rect.top + window.pageYOffset;
        Utils.smoothScrollTo(targetPosition);
      } else {
        originalScrollIntoView.apply(this, arguments);
      }
    };
  }

  /**
   * Apply requestIdleCallback polyfill
   */
  applyRequestIdleCallbackPolyfill() {
    console.log('Applying requestIdleCallback polyfill');
    
    window.requestIdleCallback = window.requestIdleCallback || function(callback, options = {}) {
      const timeout = options.timeout || 0;
      const startTime = performance.now();
      
      return setTimeout(() => {
        callback({
          didTimeout: false,
          timeRemaining() {
            return Math.max(0, 50 - (performance.now() - startTime));
          }
        });
      }, timeout);
    };

    window.cancelIdleCallback = window.cancelIdleCallback || function(id) {
      clearTimeout(id);
    };
  }

  /**
   * Load CSS Custom Properties polyfill for IE
   */
  loadCSSCustomPropertiesPolyfill() {
    console.log('Loading CSS Custom Properties polyfill');
    
    // Create a simple fallback for critical custom properties
    const style = document.createElement('style');
    style.textContent = `
      /* Fallback values for IE */
      :root {
        --primary-color: #3b82f6;
        --secondary-color: #8b5cf6;
        --text-color: #1f2937;
        --bg-color: #ffffff;
        --border-color: #e5e7eb;
      }
      
      .btn-primary {
        background-color: #3b82f6 !important;
        color: white !important;
      }
      
      .btn-secondary {
        background-color: #8b5cf6 !important;
        color: white !important;
      }
    `;
    document.head.appendChild(style);
  }

  /**
   * Apply Object.assign polyfill
   */
  applyObjectAssignPolyfill() {
    console.log('Applying Object.assign polyfill');
    
    Object.assign = Object.assign || function(target) {
      for (let i = 1; i < arguments.length; i++) {
        const source = arguments[i];
        for (const key in source) {
          if (Object.prototype.hasOwnProperty.call(source, key)) {
            target[key] = source[key];
          }
        }
      }
      return target;
    };
  }

  /**
   * Apply Array.from polyfill
   */
  applyArrayFromPolyfill() {
    console.log('Applying Array.from polyfill');
    
    Array.from = Array.from || function(arrayLike, mapFn, thisArg) {
      const result = [];
      const length = arrayLike.length;
      
      for (let i = 0; i < length; i++) {
        const value = arrayLike[i];
        result[i] = mapFn ? mapFn.call(thisArg, value, i) : value;
      }
      
      return result;
    };
  }

  /**
   * Set up browser-specific fallbacks
   */
  setupFallbacks() {
    // CSS Grid fallback
    if (!this.supportedFeatures.cssGrid) {
      this.applyCSSGridFallback();
    }

    // Flexbox fallback for very old browsers
    if (!this.supportedFeatures.flexbox) {
      this.applyFlexboxFallback();
    }

    // Object-fit fallback
    if (!this.supportedFeatures.objectFit) {
      this.applyObjectFitFallback();
    }

    // Browser-specific optimizations
    this.applyBrowserSpecificOptimizations();
  }

  /**
   * Apply CSS Grid fallback using Flexbox
   */
  applyCSSGridFallback() {
    console.log('Applying CSS Grid fallback');
    
    const style = document.createElement('style');
    style.textContent = `
      /* CSS Grid fallbacks */
      .content-grid {
        display: flex !important;
        flex-wrap: wrap !important;
      }
      
      .content-grid > * {
        flex: 1 1 300px !important;
        margin: 10px !important;
      }
      
      .use-cases-grid,
      .benefits-grid,
      .implementation-grid {
        display: flex !important;
        flex-wrap: wrap !important;
      }
      
      .use-cases-grid > *,
      .benefits-grid > *,
      .implementation-grid > * {
        flex: 1 1 250px !important;
        margin: 15px !important;
      }
      
      @media (max-width: 768px) {
        .content-grid > *,
        .use-cases-grid > *,
        .benefits-grid > *,
        .implementation-grid > * {
          flex: 1 1 100% !important;
        }
      }
    `;
    document.head.appendChild(style);
  }

  /**
   * Apply Flexbox fallback for very old browsers
   */
  applyFlexboxFallback() {
    console.log('Applying Flexbox fallback');
    
    const style = document.createElement('style');
    style.textContent = `
      /* Flexbox fallbacks */
      .nav-list {
        display: table !important;
        width: 100% !important;
      }
      
      .nav-list li {
        display: table-cell !important;
        text-align: center !important;
      }
      
      .hero-actions {
        text-align: center !important;
      }
      
      .hero-actions .btn {
        display: inline-block !important;
        margin: 10px !important;
      }
    `;
    document.head.appendChild(style);
  }

  /**
   * Apply object-fit fallback
   */
  applyObjectFitFallback() {
    console.log('Applying object-fit fallback');
    
    // Use background-image as fallback for object-fit
    const images = document.querySelectorAll('img[style*="object-fit"]');
    images.forEach(img => {
      const parent = img.parentElement;
      parent.style.backgroundImage = `url(${img.src})`;
      parent.style.backgroundSize = 'cover';
      parent.style.backgroundPosition = 'center';
      img.style.opacity = '0';
    });
  }

  /**
   * Apply browser-specific optimizations
   */
  applyBrowserSpecificOptimizations() {
    const { name, version } = this.browserInfo;

    // Safari-specific optimizations
    if (name === 'safari') {
      this.applySafariOptimizations();
    }

    // Firefox-specific optimizations
    if (name === 'firefox') {
      this.applyFirefoxOptimizations();
    }

    // IE-specific optimizations
    if (name === 'ie') {
      this.applyIEOptimizations();
    }

    // Edge-specific optimizations
    if (name === 'edge' && version < 79) {
      this.applyLegacyEdgeOptimizations();
    }
  }

  /**
   * Apply Safari-specific optimizations
   */
  applySafariOptimizations() {
    console.log('Applying Safari optimizations');
    
    const style = document.createElement('style');
    style.textContent = `
      /* Safari optimizations */
      * {
        -webkit-font-smoothing: antialiased;
        -moz-osx-font-smoothing: grayscale;
      }
      
      /* Fix Safari scroll bounce */
      body {
        -webkit-overflow-scrolling: touch;
      }
      
      /* Fix Safari button styling */
      button {
        -webkit-appearance: none;
      }
    `;
    document.head.appendChild(style);
  }

  /**
   * Apply Firefox-specific optimizations
   */
  applyFirefoxOptimizations() {
    console.log('Applying Firefox optimizations');
    
    const style = document.createElement('style');
    style.textContent = `
      /* Firefox optimizations */
      * {
        -moz-font-smoothing: antialiased;
      }
      
      /* Fix Firefox button focus outline */
      button::-moz-focus-inner {
        border: 0;
      }
    `;
    document.head.appendChild(style);
  }

  /**
   * Apply IE-specific optimizations
   */
  applyIEOptimizations() {
    console.log('Applying IE optimizations');
    
    const style = document.createElement('style');
    style.textContent = `
      /* IE optimizations */
      .section {
        zoom: 1; /* Trigger hasLayout */
      }
      
      /* IE flexbox fixes */
      .nav-list {
        display: table !important;
      }
      
      .nav-list li {
        display: table-cell !important;
      }
      
      /* IE grid fallback */
      .content-grid {
        display: table !important;
        width: 100% !important;
      }
      
      .content-grid > * {
        display: table-cell !important;
        vertical-align: top !important;
        width: 50% !important;
      }
    `;
    document.head.appendChild(style);

    // Add IE-specific JavaScript fixes
    this.applyIEJavaScriptFixes();
  }

  /**
   * Apply IE-specific JavaScript fixes
   */
  applyIEJavaScriptFixes() {
    // Fix addEventListener for IE8
    if (!window.addEventListener) {
      window.addEventListener = function(type, listener) {
        window.attachEvent('on' + type, listener);
      };
    }

    // Fix removeEventListener for IE8
    if (!window.removeEventListener) {
      window.removeEventListener = function(type, listener) {
        window.detachEvent('on' + type, listener);
      };
    }

    // Fix classList for IE
    if (!Element.prototype.classList) {
      Element.prototype.classList = {
        add: function(className) {
          if (!this.contains(className)) {
            this.className += ' ' + className;
          }
        },
        remove: function(className) {
          this.className = this.className.replace(new RegExp('\\b' + className + '\\b', 'g'), '');
        },
        contains: function(className) {
          return this.className.indexOf(className) !== -1;
        },
        toggle: function(className) {
          if (this.contains(className)) {
            this.remove(className);
          } else {
            this.add(className);
          }
        }
      };
    }
  }

  /**
   * Apply legacy Edge optimizations
   */
  applyLegacyEdgeOptimizations() {
    console.log('Applying legacy Edge optimizations');
    
    const style = document.createElement('style');
    style.textContent = `
      /* Legacy Edge optimizations */
      .section {
        -ms-scroll-snap-type: y mandatory;
      }
      
      /* Fix Edge flexbox bugs */
      .nav-list {
        -ms-flex-pack: center;
      }
    `;
    document.head.appendChild(style);
  }

  /**
   * Add browser-specific CSS classes to body
   */
  addBrowserClasses() {
    const { name, version, engine, isMobile, isTablet } = this.browserInfo;
    
    const classes = [
      `browser-${name}`,
      `engine-${engine}`,
      `version-${version}`
    ];

    if (isMobile) classes.push('is-mobile');
    if (isTablet) classes.push('is-tablet');

    // Add feature classes
    Object.entries(this.supportedFeatures).forEach(([feature, supported]) => {
      classes.push(supported ? `supports-${feature}` : `no-${feature}`);
    });

    document.body.className += ' ' + classes.join(' ');
  }

  /**
   * Optimize performance based on browser capabilities
   */
  optimizeForBrowser() {
    const { name, version } = this.browserInfo;

    // Disable animations for older browsers
    if ((name === 'ie' && version < 11) || 
        (name === 'safari' && version < 10) ||
        (name === 'firefox' && version < 60)) {
      this.disableAnimations();
    }

    // Reduce functionality for very old browsers
    if (name === 'ie' && version < 11) {
      this.enableBasicMode();
    }

    // Optimize scroll performance for mobile
    if (this.browserInfo.isMobile) {
      this.optimizeForMobile();
    }
  }

  /**
   * Disable animations for performance
   */
  disableAnimations() {
    console.log('Disabling animations for better performance');
    
    const style = document.createElement('style');
    style.textContent = `
      *, *::before, *::after {
        animation-duration: 0s !important;
        animation-delay: 0s !important;
        transition-duration: 0s !important;
        transition-delay: 0s !important;
      }
    `;
    document.head.appendChild(style);
  }

  /**
   * Enable basic mode for very old browsers
   */
  enableBasicMode() {
    console.log('Enabling basic mode for legacy browser');
    
    document.body.classList.add('basic-mode');
    
    // Simplify layout
    const style = document.createElement('style');
    style.textContent = `
      .basic-mode .hero-visual,
      .basic-mode .floating-card,
      .basic-mode .connection-line {
        display: none !important;
      }
      
      .basic-mode .section {
        padding: 20px 0 !important;
      }
      
      .basic-mode .container {
        max-width: 800px !important;
        margin: 0 auto !important;
        padding: 0 20px !important;
      }
    `;
    document.head.appendChild(style);
  }

  /**
   * Optimize for mobile browsers
   */
  optimizeForMobile() {
    console.log('Applying mobile optimizations');
    
    // Disable hover effects on mobile
    const style = document.createElement('style');
    style.textContent = `
      @media (hover: none) {
        .btn:hover,
        .nav-link:hover,
        .floating-card:hover {
          transform: none !important;
        }
      }
      
      /* Improve touch targets */
      .btn,
      .nav-link,
      .floating-card {
        min-height: 44px !important;
        min-width: 44px !important;
      }
    `;
    document.head.appendChild(style);

    // Add touch-friendly interactions
    this.setupTouchOptimizations();
  }

  /**
   * Set up touch-friendly interactions
   */
  setupTouchOptimizations() {
    // Add touch feedback
    document.addEventListener('touchstart', (e) => {
      if (e.target.matches('.btn, .nav-link, .floating-card')) {
        e.target.classList.add('touch-active');
      }
    }, { passive: true });

    document.addEventListener('touchend', (e) => {
      if (e.target.matches('.btn, .nav-link, .floating-card')) {
        setTimeout(() => {
          e.target.classList.remove('touch-active');
        }, 150);
      }
    }, { passive: true });

    // Prevent zoom on double tap
    let lastTouchEnd = 0;
    document.addEventListener('touchend', (e) => {
      const now = (new Date()).getTime();
      if (now - lastTouchEnd <= 300) {
        e.preventDefault();
      }
      lastTouchEnd = now;
    }, false);
  }

  /**
   * Test cross-browser functionality
   * @returns {Object} Test results
   */
  runCompatibilityTests() {
    const tests = {
      navigation: this.testNavigation(),
      scrolling: this.testScrolling(),
      animations: this.testAnimations(),
      interactions: this.testInteractions(),
      performance: this.testPerformance(),
      cssFeatures: this.testCSSFeatures(),
      jsFeatures: this.testJSFeatures(),
      eventHandling: this.testEventHandling(),
      domManipulation: this.testDOMManipulation(),
      mediaQueries: this.testMediaQueries()
    };

    console.log('Compatibility test results:', tests);
    return tests;
  }

  /**
   * Test navigation functionality
   * @returns {boolean} Test result
   */
  testNavigation() {
    try {
      const navLinks = document.querySelectorAll('.nav-link');
      const mobileMenu = document.getElementById('mobileMenu');
      
      return navLinks.length > 0 && mobileMenu !== null;
    } catch (e) {
      console.error('Navigation test failed:', e);
      return false;
    }
  }

  /**
   * Test scrolling functionality
   * @returns {boolean} Test result
   */
  testScrolling() {
    try {
      const testElement = document.getElementById('hero');
      if (!testElement) return false;

      // Test smooth scrolling
      if (this.supportedFeatures.smoothScroll) {
        testElement.scrollIntoView({ behavior: 'smooth' });
      } else {
        Utils.scrollToElement('hero');
      }
      
      return true;
    } catch (e) {
      console.error('Scrolling test failed:', e);
      return false;
    }
  }

  /**
   * Test animations
   * @returns {boolean} Test result
   */
  testAnimations() {
    try {
      const testElement = document.querySelector('.hero-title');
      if (!testElement) return false;

      // Test CSS transitions
      testElement.style.transition = 'opacity 0.3s';
      testElement.style.opacity = '0.5';
      
      setTimeout(() => {
        testElement.style.opacity = '1';
      }, 100);
      
      return true;
    } catch (e) {
      console.error('Animation test failed:', e);
      return false;
    }
  }

  /**
   * Test user interactions
   * @returns {boolean} Test result
   */
  testInteractions() {
    try {
      const testButton = document.querySelector('.btn');
      if (!testButton) return false;

      // Test event listeners
      const testHandler = () => {};
      testButton.addEventListener('click', testHandler);
      testButton.removeEventListener('click', testHandler);
      
      return true;
    } catch (e) {
      console.error('Interaction test failed:', e);
      return false;
    }
  }

  /**
   * Test performance features
   * @returns {boolean} Test result
   */
  testPerformance() {
    try {
      // Test performance API
      const hasPerformance = 'performance' in window;
      const hasRequestAnimationFrame = 'requestAnimationFrame' in window;
      
      return hasPerformance && hasRequestAnimationFrame;
    } catch (e) {
      console.error('Performance test failed:', e);
      return false;
    }
  }

  /**
   * Get browser compatibility report
   * @returns {Object} Compatibility report
   */
  getCompatibilityReport() {
    return {
      browser: this.browserInfo,
      features: this.supportedFeatures,
      tests: this.runCompatibilityTests(),
      recommendations: this.getRecommendations()
    };
  }

  /**
   * Get recommendations based on browser capabilities
   * @returns {Array} Array of recommendations
   */
  getRecommendations() {
    const recommendations = [];
    const { name, version } = this.browserInfo;

    if (name === 'ie' && version < 11) {
      recommendations.push('Consider upgrading to a modern browser for the best experience');
    }

    if (!this.supportedFeatures.intersectionObserver) {
      recommendations.push('Scroll animations may be less smooth due to missing Intersection Observer support');
    }

    if (!this.supportedFeatures.cssGrid) {
      recommendations.push('Layout uses Flexbox fallback instead of CSS Grid');
    }

    if (this.browserInfo.isMobile && !this.supportedFeatures.passiveEvents) {
      recommendations.push('Touch interactions may be less responsive');
    }

    return recommendations;
  }

  /**
   * Test CSS features compatibility
   * @returns {boolean} Test result
   */
  testCSSFeatures() {
    try {
      const features = {
        grid: this.supportedFeatures.cssGrid,
        flexbox: this.supportedFeatures.flexbox,
        customProperties: this.supportedFeatures.customProperties,
        transforms: this.supportedFeatures.transforms,
        transitions: this.supportedFeatures.transitions,
        objectFit: this.supportedFeatures.objectFit
      };

      const supportedCount = Object.values(features).filter(Boolean).length;
      const totalFeatures = Object.keys(features).length;
      
      console.log('CSS Features Support:', features);
      return supportedCount >= totalFeatures * 0.8; // 80% support required
    } catch (e) {
      console.error('CSS features test failed:', e);
      return false;
    }
  }

  /**
   * Test JavaScript features compatibility
   * @returns {boolean} Test result
   */
  testJSFeatures() {
    try {
      const features = {
        intersectionObserver: this.supportedFeatures.intersectionObserver,
        requestIdleCallback: this.supportedFeatures.requestIdleCallback,
        serviceWorker: this.supportedFeatures.serviceWorker,
        arrow: this.supportedFeatures.arrow,
        const: this.supportedFeatures.const,
        let: this.supportedFeatures.let,
        templateLiterals: this.supportedFeatures.templateLiterals
      };

      const supportedCount = Object.values(features).filter(Boolean).length;
      const totalFeatures = Object.keys(features).length;
      
      console.log('JavaScript Features Support:', features);
      return supportedCount >= totalFeatures * 0.7; // 70% support required
    } catch (e) {
      console.error('JavaScript features test failed:', e);
      return false;
    }
  }

  /**
   * Test event handling compatibility
   * @returns {boolean} Test result
   */
  testEventHandling() {
    try {
      // Test basic event handling
      const testElement = document.createElement('div');
      let eventFired = false;
      
      const testHandler = () => { eventFired = true; };
      
      // Test addEventListener
      if (testElement.addEventListener) {
        testElement.addEventListener('click', testHandler);
        
        // Simulate click
        const clickEvent = new Event('click');
        testElement.dispatchEvent(clickEvent);
        
        testElement.removeEventListener('click', testHandler);
      } else if (testElement.attachEvent) {
        // IE8 fallback
        testElement.attachEvent('onclick', testHandler);
        testElement.fireEvent('onclick');
        testElement.detachEvent('onclick', testHandler);
      }
      
      return eventFired;
    } catch (e) {
      console.error('Event handling test failed:', e);
      return false;
    }
  }

  /**
   * Test DOM manipulation compatibility
   * @returns {boolean} Test result
   */
  testDOMManipulation() {
    try {
      // Test basic DOM operations
      const testContainer = document.createElement('div');
      testContainer.className = 'test-container';
      
      // Test classList support
      const hasClassList = 'classList' in testContainer;
      
      // Test querySelector support
      const hasQuerySelector = 'querySelector' in document;
      
      // Test modern DOM methods
      const hasModernMethods = 'closest' in testContainer && 'matches' in testContainer;
      
      // Test element creation and manipulation
      const testChild = document.createElement('span');
      testChild.textContent = 'Test';
      testContainer.appendChild(testChild);
      
      const hasContent = testContainer.children.length === 1;
      
      console.log('DOM Manipulation Support:', {
        classList: hasClassList,
        querySelector: hasQuerySelector,
        modernMethods: hasModernMethods,
        basicManipulation: hasContent
      });
      
      return hasClassList && hasQuerySelector && hasContent;
    } catch (e) {
      console.error('DOM manipulation test failed:', e);
      return false;
    }
  }

  /**
   * Test media queries compatibility
   * @returns {boolean} Test result
   */
  testMediaQueries() {
    try {
      // Test matchMedia support
      const hasMatchMedia = 'matchMedia' in window;
      
      if (hasMatchMedia) {
        // Test a basic media query
        const mq = window.matchMedia('(min-width: 768px)');
        const hasListener = 'addListener' in mq || 'addEventListener' in mq;
        
        console.log('Media Queries Support:', {
          matchMedia: hasMatchMedia,
          listeners: hasListener,
          currentMatch: mq.matches
        });
        
        return hasMatchMedia;
      }
      
      return false;
    } catch (e) {
      console.error('Media queries test failed:', e);
      return false;
    }
  }

  /**
   * Run comprehensive browser compatibility validation
   * @returns {Object} Detailed compatibility report
   */
  validateBrowserCompatibility() {
    console.log('Running comprehensive browser compatibility validation...');
    
    const validation = {
      browser: this.browserInfo,
      features: this.supportedFeatures,
      tests: this.runCompatibilityTests(),
      recommendations: this.getRecommendations(),
      score: 0,
      grade: 'F'
    };
    
    // Calculate compatibility score
    const testResults = Object.values(validation.tests);
    const passedTests = testResults.filter(result => result === true).length;
    validation.score = Math.round((passedTests / testResults.length) * 100);
    
    // Assign grade based on score
    if (validation.score >= 90) validation.grade = 'A';
    else if (validation.score >= 80) validation.grade = 'B';
    else if (validation.score >= 70) validation.grade = 'C';
    else if (validation.score >= 60) validation.grade = 'D';
    else validation.grade = 'F';
    
    console.log(`Browser Compatibility Score: ${validation.score}% (Grade: ${validation.grade})`);
    
    return validation;
  }
}

// Initialize browser compatibility
const browserCompatibility = new BrowserCompatibility();

// Export for use in other scripts
window.BrowserCompatibility = browserCompatibility;