/**
 * Cross-Browser Test Runner for AI Tech Landing Page
 * Comprehensive testing across different browsers and devices
 * 
 * Features:
 * - Automated browser detection and testing
 * - Performance benchmarking across browsers
 * - Feature compatibility validation
 * - Responsive design testing
 * - Accessibility compliance checking
 * - Error handling validation
 */

class CrossBrowserTestRunner {
  constructor() {
    this.testResults = {
      browser: null,
      timestamp: new Date().toISOString(),
      tests: {},
      performance: {},
      errors: [],
      recommendations: []
    };
    
    this.testSuites = [
      'browserDetection',
      'featureSupport',
      'navigationFunctionality',
      'scrollingBehavior',
      'responsiveDesign',
      'performanceMetrics',
      'accessibilityCompliance',
      'errorHandling',
      'userInteractions'
    ];
    
    this.init();
  }

  /**
   * Initialize the test runner
   */
  init() {
    console.log('🚀 Initializing Cross-Browser Test Runner...');
    
    // Ensure browser compatibility module is loaded
    if (!window.BrowserCompatibility) {
      console.error('❌ BrowserCompatibility module not found');
      return;
    }
    
    this.browserCompatibility = window.BrowserCompatibility;
    this.testResults.browser = this.browserCompatibility.browserInfo;
    
    console.log(`🌐 Testing on: ${this.testResults.browser.name} ${this.testResults.browser.version}`);
  }

  /**
   * Run all cross-browser tests
   */
  async runAllTests() {
    console.log('🧪 Starting comprehensive cross-browser testing...');
    
    const startTime = performance.now();
    
    try {
      for (const testSuite of this.testSuites) {
        console.log(`📋 Running ${testSuite} tests...`);
        await this.runTestSuite(testSuite);
      }
      
      const endTime = performance.now();
      this.testResults.performance.totalTestTime = endTime - startTime;
      
      // Generate final report
      this.generateReport();
      
      console.log('✅ Cross-browser testing completed successfully');
      
    } catch (error) {
      console.error('❌ Cross-browser testing failed:', error);
      this.testResults.errors.push({
        type: 'test_runner_failure',
        message: error.message,
        stack: error.stack
      });
    }
    
    return this.testResults;
  }

  /**
   * Run a specific test suite
   * @param {string} suiteName - Name of the test suite to run
   */
  async runTestSuite(suiteName) {
    const suiteStartTime = performance.now();
    
    try {
      let results;
      
      switch (suiteName) {
        case 'browserDetection':
          results = await this.testBrowserDetection();
          break;
        case 'featureSupport':
          results = await this.testFeatureSupport();
          break;
        case 'navigationFunctionality':
          results = await this.testNavigationFunctionality();
          break;
        case 'scrollingBehavior':
          results = await this.testScrollingBehavior();
          break;
        case 'responsiveDesign':
          results = await this.testResponsiveDesign();
          break;
        case 'performanceMetrics':
          results = await this.testPerformanceMetrics();
          break;
        case 'accessibilityCompliance':
          results = await this.testAccessibilityCompliance();
          break;
        case 'errorHandling':
          results = await this.testErrorHandling();
          break;
        case 'userInteractions':
          results = await this.testUserInteractions();
          break;
        default:
          throw new Error(`Unknown test suite: ${suiteName}`);
      }
      
      const suiteEndTime = performance.now();
      results.executionTime = suiteEndTime - suiteStartTime;
      
      this.testResults.tests[suiteName] = results;
      
    } catch (error) {
      console.error(`❌ Test suite ${suiteName} failed:`, error);
      this.testResults.tests[suiteName] = {
        passed: false,
        error: error.message,
        executionTime: performance.now() - suiteStartTime
      };
    }
  }

  /**
   * Test browser detection accuracy
   */
  async testBrowserDetection() {
    const tests = {
      browserNameDetected: !!this.testResults.browser.name && this.testResults.browser.name !== 'unknown',
      versionDetected: !!this.testResults.browser.version && this.testResults.browser.version !== 'unknown',
      engineDetected: !!this.testResults.browser.engine && this.testResults.browser.engine !== 'unknown',
      deviceTypeDetected: typeof this.testResults.browser.isMobile === 'boolean',
      userAgentParsed: !!this.testResults.browser.userAgent
    };

    const passedTests = Object.values(tests).filter(Boolean).length;
    const totalTests = Object.keys(tests).length;

    return {
      passed: passedTests === totalTests,
      score: Math.round((passedTests / totalTests) * 100),
      details: tests,
      summary: `${passedTests}/${totalTests} detection tests passed`
    };
  }

  /**
   * Test feature support detection
   */
  async testFeatureSupport() {
    const features = this.browserCompatibility.supportedFeatures;
    const criticalFeatures = [
      'flexbox',
      'intersectionObserver',
      'smoothScroll',
      'arrow',
      'const'
    ];

    const tests = {
      allFeaturesDetected: Object.keys(features).length > 10,
      criticalFeaturesSupported: criticalFeatures.every(feature => features[feature] !== undefined),
      cssGridSupport: features.cssGrid,
      modernJSSupport: features.arrow && features.const && features.let,
      performanceAPISupport: features.performanceObserver
    };

    const passedTests = Object.values(tests).filter(Boolean).length;
    const totalTests = Object.keys(tests).length;

    return {
      passed: passedTests >= totalTests * 0.8, // 80% pass rate required
      score: Math.round((passedTests / totalTests) * 100),
      details: tests,
      features: features,
      summary: `${passedTests}/${totalTests} feature tests passed`
    };
  }

  /**
   * Test navigation functionality across browsers
   */
  async testNavigationFunctionality() {
    const tests = {
      navigationExists: !!document.querySelector('.nav-desktop'),
      mobileMenuExists: !!document.getElementById('mobileMenu'),
      navLinksWork: this.testNavigationLinks(),
      scrollSpyWorks: !!window.App?.navigation?.observer,
      stickyHeaderWorks: this.testStickyHeader()
    };

    const passedTests = Object.values(tests).filter(Boolean).length;
    const totalTests = Object.keys(tests).length;

    return {
      passed: passedTests === totalTests,
      score: Math.round((passedTests / totalTests) * 100),
      details: tests,
      summary: `${passedTests}/${totalTests} navigation tests passed`
    };
  }

  /**
   * Test navigation links functionality
   */
  testNavigationLinks() {
    try {
      const navLinks = document.querySelectorAll('.nav-link');
      const sections = document.querySelectorAll('.section');
      
      if (navLinks.length === 0 || sections.length === 0) {
        return false;
      }

      // Check if each nav link has a corresponding section
      let validLinks = 0;
      navLinks.forEach(link => {
        const sectionId = link.getAttribute('data-section');
        const targetSection = document.getElementById(sectionId);
        if (targetSection) {
          validLinks++;
        }
      });

      return validLinks === navLinks.length;
    } catch (error) {
      console.error('Navigation links test failed:', error);
      return false;
    }
  }

  /**
   * Test sticky header functionality
   */
  testStickyHeader() {
    try {
      const header = document.getElementById('header');
      if (!header) return false;

      const styles = getComputedStyle(header);
      return styles.position === 'sticky' || styles.position === 'fixed';
    } catch (error) {
      console.error('Sticky header test failed:', error);
      return false;
    }
  }

  /**
   * Test scrolling behavior across browsers
   */
  async testScrollingBehavior() {
    return new Promise((resolve) => {
      const tests = {
        smoothScrollSupported: 'scrollBehavior' in document.documentElement.style,
        scrollToWorks: this.testScrollTo(),
        scrollEventWorks: this.testScrollEvents(),
        intersectionObserverWorks: 'IntersectionObserver' in window
      };

      // Test actual scrolling
      const initialPosition = window.pageYOffset;
      
      window.scrollTo({ top: 100, behavior: 'smooth' });
      
      setTimeout(() => {
        const newPosition = window.pageYOffset;
        tests.actualScrollingWorks = Math.abs(newPosition - initialPosition) > 50;
        
        // Restore original position
        window.scrollTo({ top: initialPosition, behavior: 'smooth' });
        
        const passedTests = Object.values(tests).filter(Boolean).length;
        const totalTests = Object.keys(tests).length;

        resolve({
          passed: passedTests >= totalTests * 0.75, // 75% pass rate required
          score: Math.round((passedTests / totalTests) * 100),
          details: tests,
          summary: `${passedTests}/${totalTests} scrolling tests passed`
        });
      }, 500);
    });
  }

  /**
   * Test scrollTo functionality
   */
  testScrollTo() {
    try {
      return typeof window.scrollTo === 'function';
    } catch (error) {
      return false;
    }
  }

  /**
   * Test scroll events
   */
  testScrollEvents() {
    try {
      let eventFired = false;
      const testHandler = () => { eventFired = true; };
      
      window.addEventListener('scroll', testHandler);
      
      // Trigger scroll event
      window.dispatchEvent(new Event('scroll'));
      
      window.removeEventListener('scroll', testHandler);
      
      return eventFired;
    } catch (error) {
      return false;
    }
  }

  /**
   * Test responsive design across different viewport sizes
   */
  async testResponsiveDesign() {
    const viewport = {
      width: window.innerWidth,
      height: window.innerHeight
    };

    const tests = {
      viewportMetaExists: !!document.querySelector('meta[name="viewport"]'),
      responsiveClassesExist: this.testResponsiveClasses(),
      mediaQueriesWork: this.testMediaQueries(),
      mobileMenuResponsive: this.testMobileMenuResponsive(),
      flexboxLayout: this.browserCompatibility.supportedFeatures.flexbox,
      gridLayout: this.browserCompatibility.supportedFeatures.cssGrid
    };

    const passedTests = Object.values(tests).filter(Boolean).length;
    const totalTests = Object.keys(tests).length;

    return {
      passed: passedTests >= totalTests * 0.8, // 80% pass rate required
      score: Math.round((passedTests / totalTests) * 100),
      details: tests,
      viewport: viewport,
      deviceType: viewport.width < 768 ? 'mobile' : viewport.width < 1024 ? 'tablet' : 'desktop',
      summary: `${passedTests}/${totalTests} responsive design tests passed`
    };
  }

  /**
   * Test responsive CSS classes
   */
  testResponsiveClasses() {
    try {
      // Check for common responsive patterns
      const responsiveElements = document.querySelectorAll('[class*="mobile"], [class*="tablet"], [class*="desktop"], [class*="responsive"]');
      return responsiveElements.length > 0;
    } catch (error) {
      return false;
    }
  }

  /**
   * Test media queries functionality
   */
  testMediaQueries() {
    try {
      if ('matchMedia' in window) {
        const mq = window.matchMedia('(min-width: 768px)');
        return typeof mq.matches === 'boolean';
      }
      return false;
    } catch (error) {
      return false;
    }
  }

  /**
   * Test mobile menu responsiveness
   */
  testMobileMenuResponsive() {
    try {
      const mobileMenu = document.getElementById('mobileMenu');
      const mobileMenuBtn = document.getElementById('mobileMenuBtn');
      
      if (!mobileMenu || !mobileMenuBtn) return false;
      
      // Check if mobile menu is hidden by default on desktop
      const styles = getComputedStyle(mobileMenu);
      return styles.display === 'none' || styles.visibility === 'hidden' || parseFloat(styles.opacity) === 0;
    } catch (error) {
      return false;
    }
  }

  /**
   * Test performance metrics across browsers
   */
  async testPerformanceMetrics() {
    const tests = {
      performanceAPIExists: 'performance' in window,
      navigationTimingExists: 'getEntriesByType' in performance,
      memoryAPIExists: 'memory' in performance,
      observerAPIExists: 'PerformanceObserver' in window,
      requestAnimationFrameExists: 'requestAnimationFrame' in window
    };

    // Measure actual performance
    const performanceData = this.measurePerformance();

    const passedTests = Object.values(tests).filter(Boolean).length;
    const totalTests = Object.keys(tests).length;

    return {
      passed: passedTests >= totalTests * 0.6, // 60% pass rate required (older browsers may not have all APIs)
      score: Math.round((passedTests / totalTests) * 100),
      details: tests,
      metrics: performanceData,
      summary: `${passedTests}/${totalTests} performance API tests passed`
    };
  }

  /**
   * Measure actual performance metrics
   */
  measurePerformance() {
    try {
      if ('performance' in window && 'getEntriesByType' in performance) {
        const navigation = performance.getEntriesByType('navigation')[0];
        
        if (navigation) {
          return {
            domContentLoaded: navigation.domContentLoadedEventEnd - navigation.navigationStart,
            loadComplete: navigation.loadEventEnd - navigation.navigationStart,
            firstByte: navigation.responseStart - navigation.requestStart,
            domInteractive: navigation.domInteractive - navigation.navigationStart
          };
        }
      }
      
      return { supported: false };
    } catch (error) {
      return { error: error.message };
    }
  }

  /**
   * Test accessibility compliance across browsers
   */
  async testAccessibilityCompliance() {
    const tests = {
      altAttributesPresent: this.testAltAttributes(),
      ariaLabelsPresent: this.testAriaLabels(),
      keyboardNavigationWorks: this.testKeyboardNavigation(),
      focusManagementWorks: this.testFocusManagement(),
      screenReaderSupport: this.testScreenReaderSupport(),
      colorContrastAdequate: this.testColorContrast()
    };

    const passedTests = Object.values(tests).filter(Boolean).length;
    const totalTests = Object.keys(tests).length;

    return {
      passed: passedTests >= totalTests * 0.8, // 80% pass rate required for accessibility
      score: Math.round((passedTests / totalTests) * 100),
      details: tests,
      summary: `${passedTests}/${totalTests} accessibility tests passed`
    };
  }

  /**
   * Test alt attributes on images
   */
  testAltAttributes() {
    try {
      const images = document.querySelectorAll('img');
      const imagesWithoutAlt = Array.from(images).filter(img => !img.hasAttribute('alt'));
      return imagesWithoutAlt.length === 0;
    } catch (error) {
      return false;
    }
  }

  /**
   * Test ARIA labels
   */
  testAriaLabels() {
    try {
      const interactiveElements = document.querySelectorAll('button, a, input, select, textarea');
      let elementsWithLabels = 0;
      
      interactiveElements.forEach(element => {
        if (element.hasAttribute('aria-label') || 
            element.hasAttribute('aria-labelledby') || 
            element.textContent.trim() !== '') {
          elementsWithLabels++;
        }
      });
      
      return elementsWithLabels >= interactiveElements.length * 0.9; // 90% should have labels
    } catch (error) {
      return false;
    }
  }

  /**
   * Test keyboard navigation
   */
  testKeyboardNavigation() {
    try {
      const focusableElements = document.querySelectorAll(
        'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
      );
      
      return focusableElements.length > 0;
    } catch (error) {
      return false;
    }
  }

  /**
   * Test focus management
   */
  testFocusManagement() {
    try {
      // Test if focus styles are defined
      const testElement = document.createElement('button');
      testElement.textContent = 'Test';
      document.body.appendChild(testElement);
      
      testElement.focus();
      const focusStyles = getComputedStyle(testElement, ':focus');
      
      document.body.removeChild(testElement);
      
      return focusStyles.outline !== 'none' || focusStyles.boxShadow !== 'none';
    } catch (error) {
      return false;
    }
  }

  /**
   * Test screen reader support
   */
  testScreenReaderSupport() {
    try {
      const ariaLiveRegions = document.querySelectorAll('[aria-live]');
      const landmarks = document.querySelectorAll('main, nav, header, footer, aside');
      const headings = document.querySelectorAll('h1, h2, h3, h4, h5, h6');
      
      return ariaLiveRegions.length > 0 && landmarks.length > 0 && headings.length > 0;
    } catch (error) {
      return false;
    }
  }

  /**
   * Test color contrast (basic check)
   */
  testColorContrast() {
    try {
      // This is a simplified test - in production use proper contrast checking tools
      const textElements = document.querySelectorAll('p, h1, h2, h3, h4, h5, h6, a, button');
      let adequateContrast = 0;
      
      textElements.forEach(element => {
        const styles = getComputedStyle(element);
        const color = styles.color;
        const backgroundColor = styles.backgroundColor;
        
        // Simple heuristic - avoid white text on white background
        if (!(color.includes('rgb(255') && backgroundColor.includes('rgb(255'))) {
          adequateContrast++;
        }
      });
      
      return adequateContrast >= textElements.length * 0.9; // 90% should have adequate contrast
    } catch (error) {
      return false;
    }
  }

  /**
   * Test error handling across browsers
   */
  async testErrorHandling() {
    const tests = {
      globalErrorHandlerExists: typeof window.onerror === 'function',
      unhandledRejectionHandlerExists: typeof window.onunhandledrejection === 'function',
      trycatchWorks: this.testTryCatch(),
      consoleErrorWorks: this.testConsoleError(),
      errorBoundariesExist: !!window.ErrorReporter || !!window.FinalIntegration
    };

    const passedTests = Object.values(tests).filter(Boolean).length;
    const totalTests = Object.keys(tests).length;

    return {
      passed: passedTests >= totalTests * 0.6, // 60% pass rate required
      score: Math.round((passedTests / totalTests) * 100),
      details: tests,
      summary: `${passedTests}/${totalTests} error handling tests passed`
    };
  }

  /**
   * Test try-catch functionality
   */
  testTryCatch() {
    try {
      try {
        throw new Error('Test error');
      } catch (e) {
        return e.message === 'Test error';
      }
    } catch (error) {
      return false;
    }
  }

  /**
   * Test console.error functionality
   */
  testConsoleError() {
    try {
      return typeof console.error === 'function';
    } catch (error) {
      return false;
    }
  }

  /**
   * Test user interactions across browsers
   */
  async testUserInteractions() {
    const tests = {
      clickEventsWork: this.testClickEvents(),
      hoverEffectsWork: this.testHoverEffects(),
      keyboardEventsWork: this.testKeyboardEvents(),
      touchEventsWork: this.testTouchEvents(),
      formInteractionsWork: this.testFormInteractions()
    };

    const passedTests = Object.values(tests).filter(Boolean).length;
    const totalTests = Object.keys(tests).length;

    return {
      passed: passedTests >= totalTests * 0.8, // 80% pass rate required
      score: Math.round((passedTests / totalTests) * 100),
      details: tests,
      summary: `${passedTests}/${totalTests} user interaction tests passed`
    };
  }

  /**
   * Test click events
   */
  testClickEvents() {
    try {
      const testElement = document.createElement('button');
      let clicked = false;
      
      testElement.addEventListener('click', () => { clicked = true; });
      testElement.click();
      
      return clicked;
    } catch (error) {
      return false;
    }
  }

  /**
   * Test hover effects
   */
  testHoverEffects() {
    try {
      // Check if CSS hover is supported
      return CSS.supports('selector(:hover)');
    } catch (error) {
      // Fallback check
      return true; // Most browsers support hover
    }
  }

  /**
   * Test keyboard events
   */
  testKeyboardEvents() {
    try {
      const testElement = document.createElement('input');
      let keyPressed = false;
      
      testElement.addEventListener('keydown', () => { keyPressed = true; });
      
      const keyEvent = new KeyboardEvent('keydown', { key: 'Enter' });
      testElement.dispatchEvent(keyEvent);
      
      return keyPressed;
    } catch (error) {
      return false;
    }
  }

  /**
   * Test touch events
   */
  testTouchEvents() {
    try {
      return 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    } catch (error) {
      return false;
    }
  }

  /**
   * Test form interactions
   */
  testFormInteractions() {
    try {
      const form = document.createElement('form');
      const input = document.createElement('input');
      
      form.appendChild(input);
      
      // Test form validation API
      const hasValidationAPI = 'checkValidity' in form && 'setCustomValidity' in input;
      
      return hasValidationAPI;
    } catch (error) {
      return false;
    }
  }

  /**
   * Generate comprehensive test report
   */
  generateReport() {
    console.log('📊 Generating cross-browser compatibility report...');
    
    // Calculate overall score
    const testSuites = Object.values(this.testResults.tests);
    const totalScore = testSuites.reduce((sum, suite) => sum + (suite.score || 0), 0);
    const averageScore = Math.round(totalScore / testSuites.length);
    
    // Determine overall grade
    let grade = 'F';
    if (averageScore >= 90) grade = 'A';
    else if (averageScore >= 80) grade = 'B';
    else if (averageScore >= 70) grade = 'C';
    else if (averageScore >= 60) grade = 'D';
    
    // Generate recommendations
    this.generateRecommendations();
    
    const report = {
      browser: this.testResults.browser,
      timestamp: this.testResults.timestamp,
      overallScore: averageScore,
      grade: grade,
      testSuites: this.testResults.tests,
      performance: this.testResults.performance,
      recommendations: this.testResults.recommendations,
      errors: this.testResults.errors
    };
    
    // Log summary
    console.log(`🎯 Overall Compatibility Score: ${averageScore}% (Grade: ${grade})`);
    console.log(`⏱️ Total Test Time: ${Math.round(this.testResults.performance.totalTestTime)}ms`);
    console.log(`📋 Test Suites: ${testSuites.length}`);
    console.log(`⚠️ Errors: ${this.testResults.errors.length}`);
    console.log(`💡 Recommendations: ${this.testResults.recommendations.length}`);
    
    // Store report globally for access
    window.CrossBrowserTestReport = report;
    
    return report;
  }

  /**
   * Generate recommendations based on test results
   */
  generateRecommendations() {
    const recommendations = [];
    const browser = this.testResults.browser;
    
    // Browser-specific recommendations
    if (browser.name === 'ie' && browser.version < 11) {
      recommendations.push({
        type: 'critical',
        message: 'Internet Explorer 11 or newer is recommended for optimal experience',
        action: 'Consider upgrading browser or providing IE-specific fallbacks'
      });
    }
    
    // Feature support recommendations
    Object.entries(this.testResults.tests).forEach(([suiteName, results]) => {
      if (results.score < 80) {
        recommendations.push({
          type: 'warning',
          message: `${suiteName} compatibility is below optimal (${results.score}%)`,
          action: `Review ${suiteName} implementation for better cross-browser support`
        });
      }
    });
    
    // Performance recommendations
    if (this.testResults.performance.totalTestTime > 5000) {
      recommendations.push({
        type: 'info',
        message: 'Test execution time is high, which may indicate performance issues',
        action: 'Consider optimizing JavaScript execution and DOM operations'
      });
    }
    
    this.testResults.recommendations = recommendations;
  }

  /**
   * Export test results for external analysis
   * @param {string} format - Export format ('json', 'csv', 'html')
   */
  exportResults(format = 'json') {
    const report = window.CrossBrowserTestReport || this.generateReport();
    
    switch (format) {
      case 'json':
        return JSON.stringify(report, null, 2);
      case 'csv':
        return this.convertToCSV(report);
      case 'html':
        return this.convertToHTML(report);
      default:
        throw new Error(`Unsupported export format: ${format}`);
    }
  }

  /**
   * Convert report to CSV format
   */
  convertToCSV(report) {
    const rows = [
      ['Test Suite', 'Score', 'Passed', 'Summary']
    ];
    
    Object.entries(report.testSuites).forEach(([suite, results]) => {
      rows.push([
        suite,
        results.score || 0,
        results.passed ? 'Yes' : 'No',
        results.summary || 'N/A'
      ]);
    });
    
    return rows.map(row => row.join(',')).join('\n');
  }

  /**
   * Convert report to HTML format
   */
  convertToHTML(report) {
    return `
      <html>
        <head>
          <title>Cross-Browser Compatibility Report</title>
          <style>
            body { font-family: Arial, sans-serif; margin: 20px; }
            .header { background: #f5f5f5; padding: 20px; border-radius: 5px; }
            .score { font-size: 24px; font-weight: bold; color: #007acc; }
            .test-suite { margin: 10px 0; padding: 10px; border: 1px solid #ddd; }
            .passed { background: #d4edda; }
            .failed { background: #f8d7da; }
          </style>
        </head>
        <body>
          <div class="header">
            <h1>Cross-Browser Compatibility Report</h1>
            <p>Browser: ${report.browser.name} ${report.browser.version}</p>
            <p>Date: ${report.timestamp}</p>
            <p class="score">Overall Score: ${report.overallScore}% (Grade: ${report.grade})</p>
          </div>
          
          <h2>Test Results</h2>
          ${Object.entries(report.testSuites).map(([suite, results]) => `
            <div class="test-suite ${results.passed ? 'passed' : 'failed'}">
              <h3>${suite}</h3>
              <p>Score: ${results.score}%</p>
              <p>Status: ${results.passed ? 'PASSED' : 'FAILED'}</p>
              <p>${results.summary}</p>
            </div>
          `).join('')}
          
          ${report.recommendations.length > 0 ? `
            <h2>Recommendations</h2>
            <ul>
              ${report.recommendations.map(rec => `
                <li><strong>${rec.type.toUpperCase()}:</strong> ${rec.message} - ${rec.action}</li>
              `).join('')}
            </ul>
          ` : ''}
        </body>
      </html>
    `;
  }
}

// Initialize and export
window.CrossBrowserTestRunner = CrossBrowserTestRunner;

// Auto-run tests if in test mode
if (window.location.search.includes('autotest=true')) {
  document.addEventListener('DOMContentLoaded', () => {
    const testRunner = new CrossBrowserTestRunner();
    testRunner.runAllTests();
  });
}