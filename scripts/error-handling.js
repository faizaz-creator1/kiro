/**
 * Error handling and fallback functionality for the AI Tech Landing Page
 * Provides comprehensive error boundaries, asset loading fallbacks, and network error handling
 * 
 * Key features:
 * - Global error boundary for JavaScript errors
 * - Image and asset loading fallbacks
 * - Network error detection and handling
 * - Graceful degradation for missing features
 * - User-friendly error messages and recovery options
 * - Accessibility-compliant error states
 */

class ErrorHandler {
  constructor() {
    this.isInitialized = false;
    this.errorCount = 0;
    this.maxErrors = 10; // Maximum errors before showing critical error state
    this.retryAttempts = new Map(); // Track retry attempts for failed resources
    this.maxRetries = 3;
    this.networkStatus = 'online';
    
    this.init();
  }

  /**
   * Initialize error handling system
   */
  init() {
    Utils.domReady(() => {
      try {
        this.setupGlobalErrorHandling();
        this.setupAssetFallbacks();
        this.setupNetworkErrorHandling();
        this.setupComponentErrorBoundaries();
        this.setupAccessibilityErrorHandling();
        this.setupPerformanceErrorHandling();
        
        this.isInitialized = true;
        console.log('Error handling system initialized successfully');
        
      } catch (error) {
        console.error('Error initializing error handling system:', error);
        this.handleCriticalError(error);
      }
    });
  }

  /**
   * Set up global error handling for JavaScript errors
   */
  setupGlobalErrorHandling() {
    // Handle uncaught JavaScript errors
    window.addEventListener('error', (event) => {
      this.handleJavaScriptError(event.error, event.filename, event.lineno, event.colno);
    });

    // Handle unhandled promise rejections
    window.addEventListener('unhandledrejection', (event) => {
      this.handlePromiseRejection(event.reason);
      event.preventDefault(); // Prevent console error
    });

    // Handle resource loading errors
    window.addEventListener('error', (event) => {
      if (event.target !== window) {
        this.handleResourceError(event.target);
      }
    }, true); // Use capture phase to catch all resource errors
  }

  /**
   * Handle JavaScript runtime errors
   * @param {Error} error - The error object
   * @param {string} filename - File where error occurred
   * @param {number} lineno - Line number
   * @param {number} colno - Column number
   */
  handleJavaScriptError(error, filename, lineno, colno) {
    this.errorCount++;
    
    const errorInfo = {
      type: 'javascript',
      message: error?.message || 'Unknown JavaScript error',
      filename: filename || 'unknown',
      line: lineno || 0,
      column: colno || 0,
      stack: error?.stack || 'No stack trace available',
      timestamp: new Date().toISOString(),
      userAgent: navigator.userAgent,
      url: window.location.href
    };

    console.error('JavaScript Error:', errorInfo);

    // Log error for debugging
    this.logError(errorInfo);

    // Show user-friendly error message for critical errors
    if (this.isCriticalError(error)) {
      this.showErrorMessage('Something went wrong. Please refresh the page to continue.', 'error');
    }

    // Attempt recovery for specific error types
    this.attemptErrorRecovery(error);

    // Show critical error state if too many errors
    if (this.errorCount >= this.maxErrors) {
      this.showCriticalErrorState();
    }
  }

  /**
   * Handle unhandled promise rejections
   * @param {any} reason - Rejection reason
   */
  handlePromiseRejection(reason) {
    const errorInfo = {
      type: 'promise_rejection',
      message: reason?.message || String(reason) || 'Unhandled promise rejection',
      stack: reason?.stack || 'No stack trace available',
      timestamp: new Date().toISOString(),
      url: window.location.href
    };

    console.error('Promise Rejection:', errorInfo);
    this.logError(errorInfo);

    // Handle specific promise rejection types
    if (reason instanceof TypeError && reason.message.includes('fetch')) {
      this.handleNetworkError(reason);
    } else if (reason instanceof Error && reason.name === 'ChunkLoadError') {
      this.handleChunkLoadError(reason);
    }
  }

  /**
   * Handle resource loading errors (images, scripts, stylesheets)
   * @param {Element} element - Element that failed to load
   */
  handleResourceError(element) {
    const resourceType = element.tagName.toLowerCase();
    const resourceUrl = element.src || element.href || 'unknown';
    
    const errorInfo = {
      type: 'resource_error',
      resourceType: resourceType,
      url: resourceUrl,
      timestamp: new Date().toISOString()
    };

    console.warn('Resource loading error:', errorInfo);
    this.logError(errorInfo);

    // Handle different resource types
    switch (resourceType) {
      case 'img':
        this.handleImageError(element);
        break;
      case 'script':
        this.handleScriptError(element);
        break;
      case 'link':
        this.handleStylesheetError(element);
        break;
      default:
        console.warn('Unhandled resource error type:', resourceType);
    }
  }

  /**
   * Set up asset loading fallbacks
   */
  setupAssetFallbacks() {
    this.setupImageFallbacks();
    this.setupFontFallbacks();
    this.setupScriptFallbacks();
  }

  /**
   * Set up image loading fallbacks
   */
  setupImageFallbacks() {
    // Create fallback image placeholder
    this.createImagePlaceholder();

    // Handle existing images
    const images = document.querySelectorAll('img');
    images.forEach(img => {
      this.addImageErrorHandling(img);
    });

    // Handle dynamically added images
    this.observeNewImages();
  }

  /**
   * Add error handling to an image element
   * @param {HTMLImageElement} img - Image element
   */
  addImageErrorHandling(img) {
    if (img.hasAttribute('data-error-handled')) return;
    
    img.addEventListener('error', () => {
      this.handleImageError(img);
    });

    img.addEventListener('load', () => {
      img.classList.add('loaded');
      img.removeAttribute('data-loading');
    });

    img.setAttribute('data-error-handled', 'true');
    img.setAttribute('data-loading', 'true');
  }

  /**
   * Handle image loading errors
   * @param {HTMLImageElement} img - Failed image element
   */
  handleImageError(img) {
    const originalSrc = img.src;
    const retryKey = `img_${originalSrc}`;
    const retryCount = this.retryAttempts.get(retryKey) || 0;

    // Try to retry loading the image
    if (retryCount < this.maxRetries) {
      this.retryAttempts.set(retryKey, retryCount + 1);
      
      setTimeout(() => {
        img.src = originalSrc + (originalSrc.includes('?') ? '&' : '?') + 'retry=' + (retryCount + 1);
      }, 1000 * Math.pow(2, retryCount)); // Exponential backoff
      
      return;
    }

    // Show fallback after max retries
    this.showImageFallback(img);
  }

  /**
   * Show fallback for failed image
   * @param {HTMLImageElement} img - Failed image element
   */
  showImageFallback(img) {
    img.classList.add('error');
    img.removeAttribute('data-loading');
    
    // Create fallback placeholder
    const placeholder = document.createElement('div');
    placeholder.className = 'image-placeholder';
    placeholder.innerHTML = `
      <div class="placeholder-content">
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M21 19V5C21 3.9 20.1 3 19 3H5C3.9 3 3 3.9 3 5V19C3 20.1 3.9 21 5 21H19C20.1 21 19 20.1 21 19ZM8.5 13.5L11 16.51L14.5 12L19 18H5L8.5 13.5Z" fill="currentColor"/>
        </svg>
        <span class="placeholder-text">Image unavailable</span>
      </div>
    `;

    // Copy relevant attributes
    if (img.alt) {
      placeholder.setAttribute('aria-label', img.alt);
    }
    
    // Replace image with placeholder
    img.parentNode.replaceChild(placeholder, img);
  }

  /**
   * Create CSS for image placeholders
   */
  createImagePlaceholder() {
    const style = document.createElement('style');
    style.textContent = `
      .image-placeholder {
        display: flex;
        align-items: center;
        justify-content: center;
        background: var(--color-secondary-100);
        border: 1px solid var(--color-secondary-200);
        border-radius: var(--radius-lg);
        min-height: 200px;
        color: var(--color-secondary-500);
      }
      
      .placeholder-content {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: var(--space-2);
        text-align: center;
        padding: var(--space-4);
      }
      
      .placeholder-text {
        font-size: var(--text-sm);
        font-weight: 500;
      }
      
      img[data-loading="true"] {
        opacity: 0.7;
        background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
        background-size: 200% 100%;
        animation: loading 1.5s infinite;
      }
      
      img.loaded {
        opacity: 1;
        animation: none;
      }
      
      img.error {
        display: none;
      }
    `;
    document.head.appendChild(style);
  }

  /**
   * Observe new images added to the DOM
   */
  observeNewImages() {
    if (!('MutationObserver' in window)) return;

    const observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        mutation.addedNodes.forEach((node) => {
          if (node.nodeType === Node.ELEMENT_NODE) {
            if (node.tagName === 'IMG') {
              this.addImageErrorHandling(node);
            } else {
              const images = node.querySelectorAll && node.querySelectorAll('img');
              if (images) {
                images.forEach(img => this.addImageErrorHandling(img));
              }
            }
          }
        });
      });
    });

    observer.observe(document.body, {
      childList: true,
      subtree: true
    });
  }

  /**
   * Set up font loading fallbacks
   */
  setupFontFallbacks() {
    // Check if fonts are loading properly
    if ('fonts' in document) {
      document.fonts.ready.then(() => {
        console.log('All fonts loaded successfully');
      }).catch((error) => {
        console.warn('Font loading error:', error);
        this.handleFontError();
      });

      // Set timeout for font loading
      setTimeout(() => {
        if (document.fonts.status !== 'loaded') {
          console.warn('Font loading timeout');
          this.handleFontError();
        }
      }, 3000);
    }
  }

  /**
   * Handle font loading errors
   */
  handleFontError() {
    // Add fallback font class to body
    document.body.classList.add('fallback-fonts');
    
    // Create fallback font styles
    const style = document.createElement('style');
    style.textContent = `
      .fallback-fonts {
        font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif !important;
      }
      
      .fallback-fonts .font-mono,
      .fallback-fonts code,
      .fallback-fonts pre {
        font-family: 'Courier New', Courier, monospace !important;
      }
    `;
    document.head.appendChild(style);
  }

  /**
   * Set up script loading fallbacks
   */
  setupScriptFallbacks() {
    // Track critical scripts
    this.criticalScripts = new Set([
      'scripts/utils.js',
      'scripts/navigation.js',
      'scripts/main.js'
    ]);
  }

  /**
   * Handle script loading errors
   * @param {HTMLScriptElement} script - Failed script element
   */
  handleScriptError(script) {
    const scriptSrc = script.src;
    const isCritical = Array.from(this.criticalScripts).some(critical => 
      scriptSrc.includes(critical)
    );

    if (isCritical) {
      this.handleCriticalScriptError(script);
    } else {
      console.warn('Non-critical script failed to load:', scriptSrc);
    }
  }

  /**
   * Handle critical script loading errors
   * @param {HTMLScriptElement} script - Failed critical script
   */
  handleCriticalScriptError(script) {
    const scriptName = script.src.split('/').pop();
    
    console.error('Critical script failed to load:', scriptName);
    
    // Show error message to user
    this.showErrorMessage(
      'Some features may not work properly. Please refresh the page.',
      'warning'
    );

    // Attempt to provide basic functionality
    this.provideFallbackFunctionality();
  }

  /**
   * Handle stylesheet loading errors
   * @param {HTMLLinkElement} link - Failed stylesheet element
   */
  handleStylesheetError(link) {
    const href = link.href;
    console.warn('Stylesheet failed to load:', href);

    // Add fallback styles for critical stylesheets
    if (href.includes('main.css') || href.includes('components.css')) {
      this.addFallbackStyles();
    }
  }

  /**
   * Add basic fallback styles
   */
  addFallbackStyles() {
    const style = document.createElement('style');
    style.textContent = `
      /* Basic fallback styles */
      body {
        font-family: system-ui, sans-serif;
        line-height: 1.6;
        color: #333;
        margin: 0;
        padding: 0;
      }
      
      .container {
        max-width: 1200px;
        margin: 0 auto;
        padding: 0 20px;
      }
      
      .header {
        background: #fff;
        border-bottom: 1px solid #ddd;
        padding: 1rem 0;
      }
      
      .nav-list {
        display: flex;
        list-style: none;
        gap: 2rem;
        margin: 0;
        padding: 0;
      }
      
      .nav-link {
        text-decoration: none;
        color: #333;
      }
      
      .section {
        padding: 4rem 0;
      }
      
      .btn {
        display: inline-block;
        padding: 0.75rem 1.5rem;
        background: #3b82f6;
        color: white;
        text-decoration: none;
        border-radius: 0.5rem;
        border: none;
        cursor: pointer;
      }
      
      .btn:hover {
        background: #2563eb;
      }
    `;
    document.head.appendChild(style);
  }

  /**
   * Set up network error handling
   */
  setupNetworkErrorHandling() {
    // Monitor online/offline status
    window.addEventListener('online', () => {
      this.handleNetworkStatusChange(true);
    });

    window.addEventListener('offline', () => {
      this.handleNetworkStatusChange(false);
    });

    // Initial network status check
    this.networkStatus = navigator.onLine ? 'online' : 'offline';
    
    // Set up fetch error handling
    this.setupFetchErrorHandling();
  }

  /**
   * Handle network status changes
   * @param {boolean} isOnline - Whether the network is online
   */
  handleNetworkStatusChange(isOnline) {
    this.networkStatus = isOnline ? 'online' : 'offline';
    
    if (isOnline) {
      this.handleNetworkReconnection();
    } else {
      this.handleNetworkDisconnection();
    }
  }

  /**
   * Handle network disconnection
   */
  handleNetworkDisconnection() {
    console.warn('Network disconnected');
    
    this.showErrorMessage(
      'You appear to be offline. Some features may not work properly.',
      'warning',
      0 // Don't auto-hide
    );

    // Add offline class to body
    document.body.classList.add('offline');
  }

  /**
   * Handle network reconnection
   */
  handleNetworkReconnection() {
    console.log('Network reconnected');
    
    this.showErrorMessage(
      'Connection restored!',
      'success',
      3000
    );

    // Remove offline class
    document.body.classList.remove('offline');
    
    // Retry failed requests
    this.retryFailedRequests();
  }

  /**
   * Set up fetch error handling
   */
  setupFetchErrorHandling() {
    // Override fetch to add error handling
    const originalFetch = window.fetch;
    
    window.fetch = async (...args) => {
      try {
        const response = await originalFetch(...args);
        
        if (!response.ok) {
          throw new Error(`HTTP ${response.status}: ${response.statusText}`);
        }
        
        return response;
      } catch (error) {
        this.handleNetworkError(error, args[0]);
        throw error;
      }
    };
  }

  /**
   * Handle network errors
   * @param {Error} error - Network error
   * @param {string} url - URL that failed
   */
  handleNetworkError(error, url) {
    console.error('Network error:', error, 'URL:', url);
    
    const errorInfo = {
      type: 'network_error',
      message: error.message,
      url: url,
      timestamp: new Date().toISOString(),
      networkStatus: this.networkStatus
    };

    this.logError(errorInfo);

    // Show appropriate error message based on error type
    if (error.name === 'TypeError' && error.message.includes('fetch')) {
      this.showErrorMessage(
        'Unable to connect to the server. Please check your internet connection.',
        'error'
      );
    } else if (error.message.includes('404')) {
      this.showErrorMessage(
        'The requested resource was not found.',
        'warning'
      );
    } else if (error.message.includes('500')) {
      this.showErrorMessage(
        'Server error. Please try again later.',
        'error'
      );
    }
  }

  /**
   * Retry failed requests
   */
  retryFailedRequests() {
    // This would retry any failed network requests
    // Implementation depends on how requests are tracked
    console.log('Retrying failed requests...');
  }

  /**
   * Set up component error boundaries
   */
  setupComponentErrorBoundaries() {
    // Wrap critical components with error boundaries
    this.wrapCriticalComponents();
    
    // Set up error recovery mechanisms
    this.setupErrorRecovery();
  }

  /**
   * Wrap critical components with error boundaries
   */
  wrapCriticalComponents() {
    const criticalComponents = [
      '.header',
      '.nav-desktop',
      '.nav-mobile',
      '.hero-section',
      '.section'
    ];

    criticalComponents.forEach(selector => {
      const elements = document.querySelectorAll(selector);
      elements.forEach(element => {
        this.addComponentErrorBoundary(element);
      });
    });
  }

  /**
   * Add error boundary to a component
   * @param {Element} component - Component element
   */
  addComponentErrorBoundary(component) {
    const originalHTML = component.innerHTML;
    
    try {
      // Monitor for errors in component
      component.addEventListener('error', (event) => {
        this.handleComponentError(component, event.error, originalHTML);
      }, true);
      
    } catch (error) {
      this.handleComponentError(component, error, originalHTML);
    }
  }

  /**
   * Handle component errors
   * @param {Element} component - Failed component
   * @param {Error} error - Error that occurred
   * @param {string} originalHTML - Original component HTML
   */
  handleComponentError(component, error, originalHTML) {
    console.error('Component error:', error, 'Component:', component);
    
    // Show fallback UI for the component
    this.showComponentFallback(component, originalHTML);
    
    // Log the error
    this.logError({
      type: 'component_error',
      component: component.className || component.tagName,
      message: error?.message || 'Unknown component error',
      timestamp: new Date().toISOString()
    });
  }

  /**
   * Show fallback UI for a failed component
   * @param {Element} component - Failed component
   * @param {string} originalHTML - Original component HTML
   */
  showComponentFallback(component, originalHTML) {
    const componentName = component.className || component.tagName.toLowerCase();
    
    component.innerHTML = `
      <div class="component-error-fallback">
        <div class="error-icon">⚠️</div>
        <div class="error-message">
          <h3>Component Error</h3>
          <p>This ${componentName} component encountered an error.</p>
          <button class="retry-btn" onclick="this.parentElement.parentElement.parentElement.innerHTML = '${originalHTML.replace(/'/g, "\\'")}'; location.reload();">
            Retry
          </button>
        </div>
      </div>
    `;
    
    component.classList.add('component-error');
  }

  /**
   * Set up error recovery mechanisms
   */
  setupErrorRecovery() {
    // Add global retry mechanism
    window.retryLastAction = () => {
      location.reload();
    };
    
    // Add component-specific recovery
    this.setupComponentRecovery();
  }

  /**
   * Set up component-specific recovery mechanisms
   */
  setupComponentRecovery() {
    // Navigation recovery
    if (!window.Navigation && document.querySelector('.nav-desktop')) {
      this.recoverNavigation();
    }
    
    // Scroll functionality recovery
    if (!window.Utils || !Utils.scrollToElement) {
      this.recoverScrollFunctionality();
    }
  }

  /**
   * Recover basic navigation functionality
   */
  recoverNavigation() {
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
   * Recover basic scroll functionality
   */
  recoverScrollFunctionality() {
    window.scrollToElement = (elementId) => {
      const element = document.getElementById(elementId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    };
  }

  /**
   * Set up accessibility error handling
   */
  setupAccessibilityErrorHandling() {
    // Ensure error messages are accessible
    this.setupAccessibleErrorMessages();
    
    // Handle keyboard navigation errors
    this.setupKeyboardErrorHandling();
  }

  /**
   * Set up accessible error messages
   */
  setupAccessibleErrorMessages() {
    // Ensure live region exists for error announcements
    let liveRegion = document.getElementById('error-announcements');
    if (!liveRegion) {
      liveRegion = document.createElement('div');
      liveRegion.id = 'error-announcements';
      liveRegion.setAttribute('aria-live', 'assertive');
      liveRegion.setAttribute('aria-atomic', 'true');
      liveRegion.className = 'sr-only';
      document.body.appendChild(liveRegion);
    }
  }

  /**
   * Set up keyboard navigation error handling
   */
  setupKeyboardErrorHandling() {
    // Handle focus trap errors
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Tab') {
        try {
          // Ensure focus doesn't get lost
          setTimeout(() => {
            if (!document.activeElement || document.activeElement === document.body) {
              const firstFocusable = document.querySelector('a, button, input, select, textarea, [tabindex]:not([tabindex="-1"])');
              if (firstFocusable) {
                firstFocusable.focus();
              }
            }
          }, 0);
        } catch (error) {
          console.warn('Focus management error:', error);
        }
      }
    });
  }

  /**
   * Set up performance error handling
   */
  setupPerformanceErrorHandling() {
    // Monitor for performance issues
    this.monitorPerformance();
    
    // Handle memory leaks
    this.setupMemoryLeakDetection();
  }

  /**
   * Monitor performance and handle issues
   */
  monitorPerformance() {
    if ('performance' in window && 'PerformanceObserver' in window) {
      try {
        const observer = new PerformanceObserver((list) => {
          const entries = list.getEntries();
          entries.forEach(entry => {
            if (entry.entryType === 'measure' && entry.duration > 1000) {
              console.warn('Slow operation detected:', entry.name, entry.duration + 'ms');
            }
          });
        });
        
        observer.observe({ entryTypes: ['measure'] });
      } catch (error) {
        console.warn('Performance monitoring error:', error);
      }
    }
  }

  /**
   * Set up memory leak detection
   */
  setupMemoryLeakDetection() {
    // Monitor for potential memory leaks
    let lastMemoryUsage = 0;
    
    setInterval(() => {
      if ('memory' in performance) {
        const currentMemory = performance.memory.usedJSHeapSize;
        const memoryIncrease = currentMemory - lastMemoryUsage;
        
        if (memoryIncrease > 10 * 1024 * 1024) { // 10MB increase
          console.warn('Potential memory leak detected. Memory increase:', memoryIncrease / 1024 / 1024, 'MB');
        }
        
        lastMemoryUsage = currentMemory;
      }
    }, 30000); // Check every 30 seconds
  }

  /**
   * Provide basic fallback functionality when scripts fail
   */
  provideFallbackFunctionality() {
    // Basic navigation fallback
    this.recoverNavigation();
    
    // Basic scroll functionality
    this.recoverScrollFunctionality();
    
    // Basic mobile menu functionality
    this.setupFallbackMobileMenu();
  }

  /**
   * Set up fallback mobile menu functionality
   */
  setupFallbackMobileMenu() {
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const mobileMenu = document.getElementById('mobileMenu');
    
    if (mobileMenuBtn && mobileMenu) {
      mobileMenuBtn.addEventListener('click', () => {
        const isOpen = mobileMenu.style.display === 'block';
        mobileMenu.style.display = isOpen ? 'none' : 'block';
        mobileMenuBtn.setAttribute('aria-expanded', !isOpen);
      });
    }
  }

  /**
   * Utility methods
   */

  /**
   * Check if an error is critical
   * @param {Error} error - Error to check
   * @returns {boolean} Whether the error is critical
   */
  isCriticalError(error) {
    const criticalPatterns = [
      'Cannot read property',
      'Cannot read properties',
      'is not a function',
      'is not defined',
      'Network Error',
      'ChunkLoadError'
    ];

    return criticalPatterns.some(pattern => 
      error.message && error.message.includes(pattern)
    );
  }

  /**
   * Attempt to recover from specific error types
   * @param {Error} error - Error to recover from
   */
  attemptErrorRecovery(error) {
    if (error.name === 'ChunkLoadError') {
      this.handleChunkLoadError(error);
    } else if (error.message && error.message.includes('Navigation')) {
      this.recoverNavigation();
    } else if (error.message && error.message.includes('Utils')) {
      this.recoverScrollFunctionality();
    }
  }

  /**
   * Handle chunk loading errors (for bundled applications)
   * @param {Error} error - Chunk load error
   */
  handleChunkLoadError(error) {
    console.error('Chunk load error:', error);
    
    this.showErrorMessage(
      'Failed to load application resources. Refreshing the page...',
      'warning'
    );
    
    // Refresh the page after a short delay
    setTimeout(() => {
      window.location.reload();
    }, 2000);
  }

  /**
   * Show error message to user
   * @param {string} message - Error message
   * @param {string} type - Message type ('error', 'warning', 'info')
   * @param {number} duration - Duration in milliseconds (0 = don't auto-hide)
   */
  showErrorMessage(message, type = 'error', duration = 5000) {
    // Use interaction manager if available
    if (window.interactionManager && window.interactionManager.showNotification) {
      window.interactionManager.showNotification(message, type, duration);
      return;
    }

    // Fallback notification system
    this.showFallbackNotification(message, type, duration);
  }

  /**
   * Show fallback notification when interaction manager is not available
   * @param {string} message - Message to show
   * @param {string} type - Message type
   * @param {number} duration - Duration in milliseconds
   */
  showFallbackNotification(message, type, duration) {
    const notification = document.createElement('div');
    notification.className = `error-notification ${type}`;
    notification.style.cssText = `
      position: fixed;
      top: 20px;
      right: 20px;
      padding: 16px 20px;
      background: ${type === 'error' ? '#fee2e2' : type === 'warning' ? '#fef3c7' : '#dbeafe'};
      color: ${type === 'error' ? '#991b1b' : type === 'warning' ? '#92400e' : '#1e40af'};
      border: 1px solid ${type === 'error' ? '#fecaca' : type === 'warning' ? '#fde68a' : '#bfdbfe'};
      border-radius: 8px;
      box-shadow: 0 10px 25px rgba(0, 0, 0, 0.15);
      z-index: 10000;
      max-width: 400px;
      font-size: 14px;
      line-height: 1.5;
    `;
    
    notification.innerHTML = `
      <div style="display: flex; align-items: flex-start; gap: 12px;">
        <span style="font-size: 18px;">${type === 'error' ? '❌' : type === 'warning' ? '⚠️' : 'ℹ️'}</span>
        <div style="flex: 1;">
          <div style="font-weight: 600; margin-bottom: 4px;">${type.charAt(0).toUpperCase() + type.slice(1)}</div>
          <div>${message}</div>
        </div>
        <button onclick="this.parentElement.parentElement.remove()" style="background: none; border: none; font-size: 18px; cursor: pointer; padding: 0; color: inherit; opacity: 0.7;">×</button>
      </div>
    `;

    document.body.appendChild(notification);

    // Auto-hide if duration is specified
    if (duration > 0) {
      setTimeout(() => {
        if (notification.parentNode) {
          notification.parentNode.removeChild(notification);
        }
      }, duration);
    }

    // Announce to screen readers
    const liveRegion = document.getElementById('error-announcements');
    if (liveRegion) {
      liveRegion.textContent = message;
      setTimeout(() => {
        liveRegion.textContent = '';
      }, 3000);
    }
  }

  /**
   * Show critical error state
   */
  showCriticalErrorState() {
    const errorOverlay = document.createElement('div');
    errorOverlay.id = 'critical-error-overlay';
    errorOverlay.style.cssText = `
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: rgba(0, 0, 0, 0.8);
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 99999;
      color: white;
      font-family: system-ui, sans-serif;
    `;
    
    errorOverlay.innerHTML = `
      <div style="text-align: center; padding: 40px; background: #1f2937; border-radius: 12px; max-width: 500px; margin: 20px;">
        <div style="font-size: 48px; margin-bottom: 20px;">⚠️</div>
        <h2 style="margin: 0 0 16px 0; font-size: 24px;">Something went wrong</h2>
        <p style="margin: 0 0 24px 0; color: #d1d5db; line-height: 1.6;">
          The application has encountered multiple errors and may not function properly.
        </p>
        <div style="display: flex; gap: 12px; justify-content: center;">
          <button onclick="location.reload()" style="padding: 12px 24px; background: #3b82f6; color: white; border: none; border-radius: 6px; cursor: pointer; font-weight: 500;">
            Refresh Page
          </button>
          <button onclick="this.parentElement.parentElement.parentElement.remove()" style="padding: 12px 24px; background: transparent; color: #d1d5db; border: 1px solid #4b5563; border-radius: 6px; cursor: pointer;">
            Continue Anyway
          </button>
        </div>
      </div>
    `;

    document.body.appendChild(errorOverlay);
  }

  /**
   * Log error for debugging and analytics
   * @param {Object} errorInfo - Error information
   */
  logError(errorInfo) {
    // Log to console for debugging
    console.error('Error logged:', errorInfo);
    
    // In a real application, you would send this to your error tracking service
    // Example: Sentry, LogRocket, Bugsnag, etc.
    
    // Store in localStorage for debugging (limit to prevent storage overflow)
    try {
      const errors = JSON.parse(localStorage.getItem('app_errors') || '[]');
      errors.push(errorInfo);
      
      // Keep only the last 50 errors
      if (errors.length > 50) {
        errors.splice(0, errors.length - 50);
      }
      
      localStorage.setItem('app_errors', JSON.stringify(errors));
    } catch (e) {
      console.warn('Failed to store error in localStorage:', e);
    }
  }

  /**
   * Get error handler status
   * @returns {Object} Status information
   */
  getStatus() {
    return {
      isInitialized: this.isInitialized,
      errorCount: this.errorCount,
      networkStatus: this.networkStatus,
      retryAttempts: this.retryAttempts.size
    };
  }

  /**
   * Get stored errors for debugging
   * @returns {Array} Array of stored errors
   */
  getStoredErrors() {
    try {
      return JSON.parse(localStorage.getItem('app_errors') || '[]');
    } catch (e) {
      return [];
    }
  }

  /**
   * Clear stored errors
   */
  clearStoredErrors() {
    try {
      localStorage.removeItem('app_errors');
    } catch (e) {
      console.warn('Failed to clear stored errors:', e);
    }
  }
}

// Initialize error handler
const errorHandler = new ErrorHandler();

// Export for use in other scripts
window.ErrorHandler = ErrorHandler;
window.errorHandler = errorHandler;