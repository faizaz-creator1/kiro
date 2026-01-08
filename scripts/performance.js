/**
 * Performance monitoring for AI Tech Landing Page
 * Tracks Core Web Vitals and other performance metrics
 * 
 * Key features:
 * - Largest Contentful Paint (LCP) monitoring
 * - First Input Delay (FID) tracking
 * - Cumulative Layout Shift (CLS) measurement
 * - Custom performance metrics
 * - Performance budget alerts
 */

class PerformanceMonitor {
  constructor() {
    this.metrics = {};
    this.observers = [];
    this.thresholds = {
      lcp: 2500, // 2.5 seconds
      fid: 100,  // 100 milliseconds
      cls: 0.1   // 0.1 cumulative score
    };
    
    this.init();
  }

  /**
   * Initialize performance monitoring
   */
  init() {
    if (typeof window === 'undefined') return;
    
    // Wait for page to be fully loaded
    if (document.readyState === 'complete') {
      this.startMonitoring();
    } else {
      window.addEventListener('load', () => this.startMonitoring());
    }
  }

  /**
   * Start all performance monitoring
   */
  startMonitoring() {
    this.measureNavigationTiming();
    this.measureCoreWebVitals();
    this.measureCustomMetrics();
    this.setupPerformanceBudget();
  }

  /**
   * Measure navigation timing metrics
   */
  measureNavigationTiming() {
    if (!('performance' in window)) return;

    const perfData = performance.getEntriesByType('navigation')[0];
    if (!perfData) return;

    this.metrics.navigation = {
      dns: Math.round(perfData.domainLookupEnd - perfData.domainLookupStart),
      tcp: Math.round(perfData.connectEnd - perfData.connectStart),
      ttfb: Math.round(perfData.responseStart - perfData.requestStart),
      download: Math.round(perfData.responseEnd - perfData.responseStart),
      domReady: Math.round(perfData.domContentLoadedEventEnd - perfData.navigationStart),
      windowLoad: Math.round(perfData.loadEventEnd - perfData.navigationStart)
    };

    console.log('Navigation Timing:', this.metrics.navigation);
    this.reportMetric('navigation_timing', this.metrics.navigation);
  }

  /**
   * Measure Core Web Vitals
   */
  measureCoreWebVitals() {
    if (!('PerformanceObserver' in window)) return;

    // Largest Contentful Paint (LCP)
    this.measureLCP();
    
    // First Input Delay (FID)
    this.measureFID();
    
    // Cumulative Layout Shift (CLS)
    this.measureCLS();
  }

  /**
   * Measure Largest Contentful Paint
   */
  measureLCP() {
    try {
      const lcpObserver = new PerformanceObserver((list) => {
        const entries = list.getEntries();
        const lastEntry = entries[entries.length - 1];
        
        this.metrics.lcp = Math.round(lastEntry.startTime);
        console.log('LCP:', this.metrics.lcp + 'ms');
        
        this.reportMetric('lcp', this.metrics.lcp);
        this.checkThreshold('lcp', this.metrics.lcp);
      });

      lcpObserver.observe({ entryTypes: ['largest-contentful-paint'] });
      this.observers.push(lcpObserver);
    } catch (error) {
      console.warn('LCP measurement not supported:', error);
    }
  }

  /**
   * Measure First Input Delay
   */
  measureFID() {
    try {
      const fidObserver = new PerformanceObserver((list) => {
        const entries = list.getEntries();
        entries.forEach((entry) => {
          this.metrics.fid = Math.round(entry.processingStart - entry.startTime);
          console.log('FID:', this.metrics.fid + 'ms');
          
          this.reportMetric('fid', this.metrics.fid);
          this.checkThreshold('fid', this.metrics.fid);
        });
      });

      fidObserver.observe({ entryTypes: ['first-input'] });
      this.observers.push(fidObserver);
    } catch (error) {
      console.warn('FID measurement not supported:', error);
    }
  }

  /**
   * Measure Cumulative Layout Shift
   */
  measureCLS() {
    try {
      let clsValue = 0;
      let sessionValue = 0;
      let sessionEntries = [];

      const clsObserver = new PerformanceObserver((list) => {
        const entries = list.getEntries();
        
        entries.forEach((entry) => {
          // Only count layout shifts without recent user input
          if (!entry.hadRecentInput) {
            const firstSessionEntry = sessionEntries[0];
            const lastSessionEntry = sessionEntries[sessionEntries.length - 1];

            // If the entry occurred less than 1 second after the previous entry
            // and less than 5 seconds after the first entry in the session,
            // include it in the current session. Otherwise, start a new session.
            if (sessionValue &&
                entry.startTime - lastSessionEntry.startTime < 1000 &&
                entry.startTime - firstSessionEntry.startTime < 5000) {
              sessionValue += entry.value;
              sessionEntries.push(entry);
            } else {
              sessionValue = entry.value;
              sessionEntries = [entry];
            }

            // If the current session value is larger than the current CLS value,
            // update CLS and the entries contributing to it.
            if (sessionValue > clsValue) {
              clsValue = sessionValue;
            }
          }
        });

        this.metrics.cls = Math.round(clsValue * 1000) / 1000;
        console.log('CLS:', this.metrics.cls);
        
        this.reportMetric('cls', this.metrics.cls);
        this.checkThreshold('cls', this.metrics.cls);
      });

      clsObserver.observe({ entryTypes: ['layout-shift'] });
      this.observers.push(clsObserver);
    } catch (error) {
      console.warn('CLS measurement not supported:', error);
    }
  }

  /**
   * Measure custom performance metrics
   */
  measureCustomMetrics() {
    // Time to Interactive (TTI) approximation
    this.measureTTI();
    
    // Resource loading metrics
    this.measureResourceMetrics();
    
    // JavaScript execution time
    this.measureJSExecutionTime();
  }

  /**
   * Approximate Time to Interactive
   */
  measureTTI() {
    // Simple TTI approximation based on long tasks
    if ('PerformanceObserver' in window) {
      try {
        const longTaskObserver = new PerformanceObserver((list) => {
          const entries = list.getEntries();
          let lastLongTask = 0;
          
          entries.forEach((entry) => {
            if (entry.duration > 50) {
              lastLongTask = entry.startTime + entry.duration;
            }
          });
          
          // TTI is approximately when the last long task ended
          if (lastLongTask > 0) {
            this.metrics.tti = Math.round(lastLongTask);
            console.log('TTI (approx):', this.metrics.tti + 'ms');
            this.reportMetric('tti', this.metrics.tti);
          }
        });

        longTaskObserver.observe({ entryTypes: ['longtask'] });
        this.observers.push(longTaskObserver);
      } catch (error) {
        console.warn('Long task measurement not supported:', error);
      }
    }
  }

  /**
   * Measure resource loading performance
   */
  measureResourceMetrics() {
    if (!('performance' in window)) return;

    const resources = performance.getEntriesByType('resource');
    const resourceMetrics = {
      totalResources: resources.length,
      totalSize: 0,
      slowResources: [],
      resourceTypes: {}
    };

    resources.forEach((resource) => {
      const duration = resource.responseEnd - resource.startTime;
      
      // Track slow resources (>1 second)
      if (duration > 1000) {
        resourceMetrics.slowResources.push({
          name: resource.name,
          duration: Math.round(duration)
        });
      }
      
      // Track resource types
      const type = this.getResourceType(resource.name);
      resourceMetrics.resourceTypes[type] = (resourceMetrics.resourceTypes[type] || 0) + 1;
      
      // Estimate transfer size (not always available)
      if (resource.transferSize) {
        resourceMetrics.totalSize += resource.transferSize;
      }
    });

    this.metrics.resources = resourceMetrics;
    console.log('Resource Metrics:', resourceMetrics);
    this.reportMetric('resource_performance', resourceMetrics);
  }

  /**
   * Measure JavaScript execution time
   */
  measureJSExecutionTime() {
    const scriptStart = performance.now();
    
    // Measure time until DOM is ready
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', () => {
        const domReadyTime = performance.now() - scriptStart;
        this.metrics.jsExecutionTime = Math.round(domReadyTime);
        console.log('JS Execution Time:', this.metrics.jsExecutionTime + 'ms');
        this.reportMetric('js_execution_time', this.metrics.jsExecutionTime);
      });
    }
  }

  /**
   * Set up performance budget monitoring
   */
  setupPerformanceBudget() {
    const budget = {
      maxResourceCount: 50,
      maxTotalSize: 2 * 1024 * 1024, // 2MB
      maxLCP: 2500,
      maxFID: 100,
      maxCLS: 0.1
    };

    // Check budget after page load
    window.addEventListener('load', () => {
      setTimeout(() => {
        this.checkPerformanceBudget(budget);
      }, 3000);
    });
  }

  /**
   * Check if metrics exceed performance budget
   */
  checkPerformanceBudget(budget) {
    const violations = [];

    if (this.metrics.resources && this.metrics.resources.totalResources > budget.maxResourceCount) {
      violations.push(`Too many resources: ${this.metrics.resources.totalResources} > ${budget.maxResourceCount}`);
    }

    if (this.metrics.resources && this.metrics.resources.totalSize > budget.maxTotalSize) {
      violations.push(`Total size too large: ${Math.round(this.metrics.resources.totalSize / 1024)}KB > ${Math.round(budget.maxTotalSize / 1024)}KB`);
    }

    if (this.metrics.lcp > budget.maxLCP) {
      violations.push(`LCP too slow: ${this.metrics.lcp}ms > ${budget.maxLCP}ms`);
    }

    if (this.metrics.fid > budget.maxFID) {
      violations.push(`FID too slow: ${this.metrics.fid}ms > ${budget.maxFID}ms`);
    }

    if (this.metrics.cls > budget.maxCLS) {
      violations.push(`CLS too high: ${this.metrics.cls} > ${budget.maxCLS}`);
    }

    if (violations.length > 0) {
      console.warn('Performance Budget Violations:', violations);
      this.reportMetric('performance_budget_violations', violations);
    } else {
      console.log('✅ Performance budget met!');
    }
  }

  /**
   * Check if a metric exceeds its threshold
   */
  checkThreshold(metric, value) {
    const threshold = this.thresholds[metric];
    if (threshold && value > threshold) {
      console.warn(`⚠️ ${metric.toUpperCase()} threshold exceeded: ${value} > ${threshold}`);
      this.reportMetric(`${metric}_threshold_exceeded`, { value, threshold });
    } else if (threshold) {
      console.log(`✅ ${metric.toUpperCase()} within threshold: ${value} <= ${threshold}`);
    }
  }

  /**
   * Get resource type from URL
   */
  getResourceType(url) {
    if (url.includes('.css')) return 'css';
    if (url.includes('.js')) return 'js';
    if (url.match(/\.(png|jpg|jpeg|gif|svg|webp)$/)) return 'image';
    if (url.match(/\.(woff|woff2|ttf|otf)$/)) return 'font';
    return 'other';
  }

  /**
   * Report metric to analytics (placeholder)
   */
  reportMetric(name, value) {
    // In a real application, this would send metrics to your analytics service
    // Example: gtag('event', name, { value });
    
    // For now, just store in a global object for debugging
    if (!window.performanceMetrics) {
      window.performanceMetrics = {};
    }
    window.performanceMetrics[name] = value;
  }

  /**
   * Get all collected metrics
   */
  getMetrics() {
    return { ...this.metrics };
  }

  /**
   * Clean up observers
   */
  destroy() {
    this.observers.forEach(observer => {
      try {
        observer.disconnect();
      } catch (error) {
        console.warn('Error disconnecting observer:', error);
      }
    });
    this.observers = [];
  }
}

// Initialize performance monitoring
const performanceMonitor = new PerformanceMonitor();

// Export for debugging
window.PerformanceMonitor = performanceMonitor;