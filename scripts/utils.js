/**
 * Utility functions for the AI Tech Landing Page
 * Contains helper functions for DOM manipulation, scroll handling, and common operations
 * 
 * Key features:
 * - Smooth scrolling with easing functions
 * - Throttling for performance optimization
 * - DOM utility functions
 * - Cross-browser compatibility helpers
 */

// Configuration constants
const SCROLL_CONFIG = {
  OFFSET: 80, // Offset for sticky header
  DURATION: 800, // Smooth scroll duration in ms
};

// Section IDs for navigation
const SECTION_IDS = {
  HERO: 'hero',
  AI_AGENTS: 'ai-agents',
  MCP: 'model-context-protocol',
  AGENT_PROTOCOL: 'agent-to-agent-protocol',
  FRAMEWORKS: 'agent-frameworks',
  AGENTIC_IDES: 'agentic-ides',
};

/**
 * Easing function for smooth animations
 * Provides a smooth ease-in-out transition
 * @param {number} t - Progress value between 0 and 1
 * @returns {number} Eased progress value
 */
function easeInOutCubic(t) {
  return t < 0.5 ? 4 * t * t * t : (t - 1) * (2 * t - 2) * (2 * t - 2) + 1;
}

/**
 * Smooth scroll to a specific position with custom easing
 * @param {number} targetPosition - The Y position to scroll to
 * @param {number} duration - Duration of the scroll animation in milliseconds
 * @param {number} offset - Offset to apply to the target position
 */
function smoothScrollTo(targetPosition, duration = SCROLL_CONFIG.DURATION, offset = SCROLL_CONFIG.OFFSET) {
  const startPosition = window.pageYOffset;
  const distance = targetPosition - startPosition - offset;
  let startTime = null;

  function animation(currentTime) {
    if (startTime === null) startTime = currentTime;
    const timeElapsed = currentTime - startTime;
    const progress = Math.min(timeElapsed / duration, 1);

    const easedProgress = easeInOutCubic(progress);
    const currentPosition = startPosition + distance * easedProgress;

    window.scrollTo(0, currentPosition);

    if (progress < 1) {
      requestAnimationFrame(animation);
    }
  }

  requestAnimationFrame(animation);
}

/**
 * Smooth scroll to an element by ID
 * @param {string} elementId - The ID of the element to scroll to
 * @param {number} duration - Duration of the scroll animation
 * @param {number} offset - Offset to apply (e.g., for sticky headers)
 */
function scrollToElement(elementId, duration = SCROLL_CONFIG.DURATION, offset = SCROLL_CONFIG.OFFSET) {
  const element = document.getElementById(elementId);
  if (!element) {
    console.warn(`Element with ID "${elementId}" not found`);
    return;
  }

  const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
  smoothScrollTo(elementPosition, duration, offset);
}

/**
 * Get the current scroll position as a percentage of total scrollable height
 * @returns {number} Scroll percentage (0-100)
 */
function getScrollPercentage() {
  const scrollTop = window.pageYOffset;
  const documentHeight = document.documentElement.scrollHeight - window.innerHeight;
  
  if (documentHeight <= 0) return 0;
  
  return Math.min(Math.max((scrollTop / documentHeight) * 100, 0), 100);
}

/**
 * Check if an element is currently in the viewport
 * @param {string} elementId - The ID of the element to check
 * @param {number} threshold - Percentage of element that must be visible (0-1)
 * @returns {boolean} Boolean indicating if element is in viewport
 */
function isElementInViewport(elementId, threshold = 0.1) {
  const element = document.getElementById(elementId);
  if (!element) return false;

  const rect = element.getBoundingClientRect();
  const elementHeight = rect.height;
  const visibleHeight = Math.min(rect.bottom, window.innerHeight) - Math.max(rect.top, 0);
  
  return visibleHeight >= elementHeight * threshold;
}

/**
 * Throttle function for event handlers
 * Limits the frequency of function calls for better performance
 * @param {Function} func - Function to throttle
 * @param {number} limit - Time limit in milliseconds
 * @returns {Function} Throttled function
 */
function throttle(func, limit) {
  let inThrottle;
  
  return function(...args) {
    if (!inThrottle) {
      func.apply(this, args);
      inThrottle = true;
      setTimeout(() => (inThrottle = false), limit);
    }
  };
}

/**
 * Debounce function for event handlers
 * Delays function execution until after a specified delay
 * @param {Function} func - Function to debounce
 * @param {number} delay - Delay in milliseconds
 * @returns {Function} Debounced function
 */
function debounce(func, delay) {
  let timeoutId;
  
  return function(...args) {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => func.apply(this, args), delay);
  };
}

/**
 * Get the distance from the top of the page to an element
 * @param {string} elementId - The ID of the element
 * @returns {number|null} Distance in pixels, or null if element not found
 */
function getElementOffsetTop(elementId) {
  const element = document.getElementById(elementId);
  if (!element) return null;

  return element.getBoundingClientRect().top + window.pageYOffset;
}

/**
 * Add a CSS class to an element
 * @param {Element} element - The DOM element
 * @param {string} className - The CSS class to add
 */
function addClass(element, className) {
  if (element && className) {
    element.classList.add(className);
  }
}

/**
 * Remove a CSS class from an element
 * @param {Element} element - The DOM element
 * @param {string} className - The CSS class to remove
 */
function removeClass(element, className) {
  if (element && className) {
    element.classList.remove(className);
  }
}

/**
 * Toggle a CSS class on an element
 * @param {Element} element - The DOM element
 * @param {string} className - The CSS class to toggle
 * @returns {boolean} True if class was added, false if removed
 */
function toggleClass(element, className) {
  if (element && className) {
    return element.classList.toggle(className);
  }
  return false;
}

/**
 * Check if an element has a specific CSS class
 * @param {Element} element - The DOM element
 * @param {string} className - The CSS class to check
 * @returns {boolean} True if element has the class
 */
function hasClass(element, className) {
  if (element && className) {
    return element.classList.contains(className);
  }
  return false;
}

/**
 * Wait for the DOM to be ready
 * @param {Function} callback - Function to execute when DOM is ready
 */
function domReady(callback) {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', callback);
  } else {
    callback();
  }
}

/**
 * Lazy load images when they enter the viewport
 * @param {string} selector - CSS selector for images to lazy load
 * @param {Object} options - Intersection observer options
 */
function lazyLoadImages(selector = 'img[data-src]', options = {}) {
  const defaultOptions = {
    rootMargin: '50px 0px',
    threshold: 0.01
  };
  
  const observerOptions = { ...defaultOptions, ...options };
  
  if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const img = entry.target;
          
          // Load the image
          if (img.dataset.src) {
            img.src = img.dataset.src;
            img.removeAttribute('data-src');
          }
          
          // Load srcset if available
          if (img.dataset.srcset) {
            img.srcset = img.dataset.srcset;
            img.removeAttribute('data-srcset');
          }
          
          // Remove loading class and add loaded class
          img.classList.remove('lazy-loading');
          img.classList.add('lazy-loaded');
          
          // Stop observing this image
          observer.unobserve(img);
        }
      });
    }, observerOptions);

    // Observe all images with data-src attribute
    const images = document.querySelectorAll(selector);
    images.forEach(img => {
      img.classList.add('lazy-loading');
      imageObserver.observe(img);
    });
    
    return imageObserver;
  } else {
    // Fallback for browsers without IntersectionObserver
    const images = document.querySelectorAll(selector);
    images.forEach(img => {
      if (img.dataset.src) {
        img.src = img.dataset.src;
        img.removeAttribute('data-src');
      }
      if (img.dataset.srcset) {
        img.srcset = img.dataset.srcset;
        img.removeAttribute('data-srcset');
      }
    });
  }
}

/**
 * Preload critical resources
 * @param {Array} resources - Array of resource objects with href and as properties
 */
function preloadResources(resources) {
  resources.forEach(resource => {
    const link = document.createElement('link');
    link.rel = 'preload';
    link.href = resource.href;
    link.as = resource.as;
    
    if (resource.type) {
      link.type = resource.type;
    }
    
    if (resource.crossorigin) {
      link.crossOrigin = resource.crossorigin;
    }
    
    document.head.appendChild(link);
  });
}

/**
 * Optimize images by adding loading="lazy" attribute
 */
function optimizeImages() {
  const images = document.querySelectorAll('img:not([loading])');
  images.forEach((img, index) => {
    // Don't lazy load the first few images (above the fold)
    if (index < 3) {
      img.loading = 'eager';
    } else {
      img.loading = 'lazy';
    }
  });
}

/**
 * Measure and report performance metrics
 */
function measurePerformance() {
  if ('performance' in window) {
    // Wait for page to fully load
    window.addEventListener('load', () => {
      setTimeout(() => {
        const perfData = performance.getEntriesByType('navigation')[0];
        
        if (perfData) {
          const metrics = {
            dns: perfData.domainLookupEnd - perfData.domainLookupStart,
            tcp: perfData.connectEnd - perfData.connectStart,
            ttfb: perfData.responseStart - perfData.requestStart,
            download: perfData.responseEnd - perfData.responseStart,
            domReady: perfData.domContentLoadedEventEnd - perfData.navigationStart,
            windowLoad: perfData.loadEventEnd - perfData.navigationStart
          };
          
          console.log('Performance Metrics:', metrics);
          
          // Report to analytics if available
          if (window.gtag) {
            window.gtag('event', 'timing_complete', {
              name: 'page_load',
              value: Math.round(metrics.windowLoad)
            });
          }
        }
        
        // Measure Largest Contentful Paint (LCP)
        if ('PerformanceObserver' in window) {
          const lcpObserver = new PerformanceObserver((list) => {
            const entries = list.getEntries();
            const lastEntry = entries[entries.length - 1];
            console.log('LCP:', lastEntry.startTime);
          });
          
          lcpObserver.observe({ entryTypes: ['largest-contentful-paint'] });
        }
      }, 0);
    });
  }
}

/**
 * Optimize CSS delivery by loading non-critical CSS asynchronously
 * @param {string} href - URL of the CSS file
 * @param {string} media - Media query for the CSS (optional)
 */
function loadCSS(href, media = 'all') {
  const link = document.createElement('link');
  link.rel = 'stylesheet';
  link.href = href;
  link.media = 'print'; // Load as print first to avoid render blocking
  link.onload = () => {
    link.media = media; // Switch to target media once loaded
  };
  
  document.head.appendChild(link);
  
  // Fallback for browsers that don't support onload
  setTimeout(() => {
    link.media = media;
  }, 3000);
}

/**
 * Defer non-critical JavaScript execution
 * @param {Function} callback - Function to execute when idle
 * @param {Object} options - Options for requestIdleCallback
 */
function runWhenIdle(callback, options = {}) {
  if ('requestIdleCallback' in window) {
    requestIdleCallback(callback, options);
  } else {
    // Fallback for browsers without requestIdleCallback
    setTimeout(callback, 1);
  }
}

/**
 * Optimize font loading with font-display: swap
 */
function optimizeFonts() {
  // Add font-display: swap to existing font faces
  const style = document.createElement('style');
  style.textContent = `
    @font-face {
      font-family: 'Inter';
      font-display: swap;
    }
    @font-face {
      font-family: 'JetBrains Mono';
      font-display: swap;
    }
  `;
  document.head.appendChild(style);
}

// Export functions for use in other scripts
window.Utils = {
  SCROLL_CONFIG,
  SECTION_IDS,
  easeInOutCubic,
  smoothScrollTo,
  scrollToElement,
  getScrollPercentage,
  isElementInViewport,
  throttle,
  debounce,
  getElementOffsetTop,
  addClass,
  removeClass,
  toggleClass,
  hasClass,
  domReady,
  lazyLoadImages,
  preloadResources,
  optimizeImages,
  measurePerformance,
  loadCSS,
  runWhenIdle,
  optimizeFonts
};