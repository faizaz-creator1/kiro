/**
 * Cross-Browser Compatibility Validation Script
 * Automated validation of browser compatibility for the AI Tech Landing Page
 * 
 * This script can be run programmatically to validate compatibility
 * across different browsers and generate reports.
 */

class CrossBrowserCompatibilityValidator {
  constructor() {
    this.validationResults = {
      timestamp: new Date().toISOString(),
      browser: null,
      compatibility: {
        score: 0,
        grade: 'F',
        details: {}
      },
      requirements: {
        met: [],
        failed: [],
        warnings: []
      },
      recommendations: []
    };
    
    this.requiredFeatures = {
      critical: [
        'flexbox',
        'addEventListener',
        'querySelector',
        'classList'
      ],
      important: [
        'cssGrid',
        'intersectionObserver',
        'smoothScroll',
        'arrow',
        'const'
      ],
      nice: [
        'customProperties',
        'serviceWorker',
        'performanceObserver',
        'requestIdleCallback'
      ]
    };
  }

  /**
   * Run comprehensive cross-browser compatibility validation
   */
  async validate() {
    console.log('🔍 Starting cross-browser compatibility validation...');
    
    try {
      // Initialize browser compatibility if not already done
      if (!window.BrowserCompatibility) {
        throw new Error('BrowserCompatibility module not found');
      }
      
      this.browserCompatibility = window.BrowserCompatibility;
      this.validationResults.browser = this.browserCompatibility.browserInfo;
      
      // Run validation tests
      await this.validateBrowserSupport();
      await this.validateFeatureCompatibility();
      await this.validateFunctionalityAcrossBrowsers();
      await this.validatePerformanceConsistency();
      await this.validateAccessibilityCompliance();
      
      // Calculate final score and grade
      this.calculateCompatibilityScore();
      
      // Generate recommendations
      this.generateCompatibilityRecommendations();
      
      console.log('✅ Cross-browser compatibility validation completed');
      
      return this.validationResults;
      
    } catch (error) {
      console.error('❌ Validation failed:', error);
      this.validationResults.compatibility.details.validationError = error.message;
      return this.validationResults;
    }
  }

  /**
   * Validate browser support for target browsers
   */
  async validateBrowserSupport() {
    console.log('🌐 Validating browser support...');
    
    const browser = this.validationResults.browser;
    const supportedBrowsers = {
      chrome: { min: 70, recommended: 90 },
      firefox: { min: 65, recommended: 85 },
      safari: { min: 12, recommended: 14 },
      edge: { min: 79, recommended: 90 }
    };
    
    const browserSupport = {
      isSupported: false,
      isRecommended: false,
      version: browser.version,
      minRequired: null,
      recommended: null
    };
    
    if (supportedBrowsers[browser.name]) {
      const requirements = supportedBrowsers[browser.name];
      browserSupport.minRequired = requirements.min;
      browserSupport.recommended = requirements.recommended;
      browserSupport.isSupported = browser.version >= requirements.min;
      browserSupport.isRecommended = browser.version >= requirements.recommended;
    } else if (browser.name === 'ie') {
      // Special handling for Internet Explorer
      browserSupport.isSupported = browser.version >= 11;
      browserSupport.isRecommended = false; // IE is never recommended
      browserSupport.minRequired = 11;
      browserSupport.recommended = 'Use modern browser';
    }
    
    this.validationResults.compatibility.details.browserSupport = browserSupport;
    
    if (browserSupport.isSupported) {
      this.validationResults.requirements.met.push('Browser version meets minimum requirements');
    } else {
      this.validationResults.requirements.failed.push(
        `Browser version ${browser.version} is below minimum required version ${browserSupport.minRequired}`
      );
    }
    
    if (!browserSupport.isRecommended) {
      this.validationResults.requirements.warnings.push(
        `Browser version ${browser.version} is below recommended version ${browserSupport.recommended}`
      );
    }
  }

  /**
   * Validate feature compatibility
   */
  async validateFeatureCompatibility() {
    console.log('🔧 Validating feature compatibility...');
    
    const features = this.browserCompatibility.supportedFeatures;
    const featureResults = {
      critical: { supported: 0, total: 0, missing: [] },
      important: { supported: 0, total: 0, missing: [] },
      nice: { supported: 0, total: 0, missing: [] }
    };
    
    // Check critical features
    this.requiredFeatures.critical.forEach(feature => {
      featureResults.critical.total++;
      if (features[feature]) {
        featureResults.critical.supported++;
      } else {
        featureResults.critical.missing.push(feature);
      }
    });
    
    // Check important features
    this.requiredFeatures.important.forEach(feature => {
      featureResults.important.total++;
      if (features[feature]) {
        featureResults.important.supported++;
      } else {
        featureResults.important.missing.push(feature);
      }
    });
    
    // Check nice-to-have features
    this.requiredFeatures.nice.forEach(feature => {
      featureResults.nice.total++;
      if (features[feature]) {
        featureResults.nice.supported++;
      } else {
        featureResults.nice.missing.push(feature);
      }
    });
    
    this.validationResults.compatibility.details.features = featureResults;
    
    // Evaluate results
    const criticalPass = featureResults.critical.supported === featureResults.critical.total;
    const importantPass = featureResults.important.supported >= featureResults.important.total * 0.8;
    
    if (criticalPass) {
      this.validationResults.requirements.met.push('All critical features are supported');
    } else {
      this.validationResults.requirements.failed.push(
        `Missing critical features: ${featureResults.critical.missing.join(', ')}`
      );
    }
    
    if (importantPass) {
      this.validationResults.requirements.met.push('Most important features are supported');
    } else {
      this.validationResults.requirements.warnings.push(
        `Missing important features: ${featureResults.important.missing.join(', ')}`
      );
    }
    
    if (featureResults.nice.missing.length > 0) {
      this.validationResults.requirements.warnings.push(
        `Missing nice-to-have features: ${featureResults.nice.missing.join(', ')}`
      );
    }
  }

  /**
   * Validate functionality across browsers
   */
  async validateFunctionalityAcrossBrowsers() {
    console.log('⚙️ Validating functionality across browsers...');
    
    const functionalityTests = {
      navigation: await this.testNavigationFunctionality(),
      scrolling: await this.testScrollingFunctionality(),
      interactions: await this.testUserInteractions(),
      responsive: await this.testResponsiveDesign(),
      animations: await this.testAnimations()
    };
    
    this.validationResults.compatibility.details.functionality = functionalityTests;
    
    // Evaluate functionality
    const passedTests = Object.values(functionalityTests).filter(test => test.passed).length;
    const totalTests = Object.keys(functionalityTests).length;
    const passRate = passedTests / totalTests;
    
    if (passRate >= 0.9) {
      this.validationResults.requirements.met.push('All core functionality works correctly');
    } else if (passRate >= 0.7) {
      this.validationResults.requirements.warnings.push('Some functionality may not work optimally');
    } else {
      this.validationResults.requirements.failed.push('Critical functionality failures detected');
    }
  }

  /**
   * Test navigation functionality
   */
  async testNavigationFunctionality() {
    try {
      const navLinks = document.querySelectorAll('.nav-link');
      const mobileMenu = document.getElementById('mobileMenu');
      const header = document.getElementById('header');
      
      const tests = {
        navLinksExist: navLinks.length > 0,
        mobileMenuExists: !!mobileMenu,
        headerExists: !!header,
        scrollSpyWorks: !!window.App?.navigation?.observer
      };
      
      const passedTests = Object.values(tests).filter(Boolean).length;
      
      return {
        passed: passedTests === Object.keys(tests).length,
        score: Math.round((passedTests / Object.keys(tests).length) * 100),
        details: tests
      };
    } catch (error) {
      return {
        passed: false,
        score: 0,
        error: error.message
      };
    }
  }

  /**
   * Test scrolling functionality
   */
  async testScrollingFunctionality() {
    return new Promise((resolve) => {
      try {
        const initialPosition = window.pageYOffset;
        
        // Test smooth scrolling
        window.scrollTo({ top: 100, behavior: 'smooth' });
        
        setTimeout(() => {
          const newPosition = window.pageYOffset;
          const scrolled = Math.abs(newPosition - initialPosition) > 50;
          
          // Restore position
          window.scrollTo({ top: initialPosition, behavior: 'smooth' });
          
          const tests = {
            smoothScrollSupported: 'scrollBehavior' in document.documentElement.style,
            scrollToWorks: typeof window.scrollTo === 'function',
            actualScrollingWorks: scrolled,
            intersectionObserverExists: 'IntersectionObserver' in window
          };
          
          const passedTests = Object.values(tests).filter(Boolean).length;
          
          resolve({
            passed: passedTests >= Object.keys(tests).length * 0.75,
            score: Math.round((passedTests / Object.keys(tests).length) * 100),
            details: tests
          });
        }, 500);
      } catch (error) {
        resolve({
          passed: false,
          score: 0,
          error: error.message
        });
      }
    });
  }

  /**
   * Test user interactions
   */
  async testUserInteractions() {
    try {
      const tests = {
        clickEventsWork: this.testClickEvents(),
        keyboardEventsWork: this.testKeyboardEvents(),
        hoverSupported: CSS.supports('selector(:hover)'),
        touchEventsSupported: 'ontouchstart' in window || navigator.maxTouchPoints > 0
      };
      
      const passedTests = Object.values(tests).filter(Boolean).length;
      
      return {
        passed: passedTests >= Object.keys(tests).length * 0.75,
        score: Math.round((passedTests / Object.keys(tests).length) * 100),
        details: tests
      };
    } catch (error) {
      return {
        passed: false,
        score: 0,
        error: error.message
      };
    }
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
   * Test responsive design
   */
  async testResponsiveDesign() {
    try {
      const viewport = {
        width: window.innerWidth,
        height: window.innerHeight
      };
      
      const tests = {
        viewportMetaExists: !!document.querySelector('meta[name="viewport"]'),
        mediaQueriesSupported: 'matchMedia' in window,
        flexboxSupported: this.browserCompatibility.supportedFeatures.flexbox,
        gridSupported: this.browserCompatibility.supportedFeatures.cssGrid,
        mobileMenuExists: !!document.getElementById('mobileMenu')
      };
      
      const passedTests = Object.values(tests).filter(Boolean).length;
      
      return {
        passed: passedTests >= Object.keys(tests).length * 0.8,
        score: Math.round((passedTests / Object.keys(tests).length) * 100),
        details: tests,
        viewport: viewport
      };
    } catch (error) {
      return {
        passed: false,
        score: 0,
        error: error.message
      };
    }
  }

  /**
   * Test animations
   */
  async testAnimations() {
    try {
      const tests = {
        transitionsSupported: this.browserCompatibility.supportedFeatures.transitions,
        transformsSupported: this.browserCompatibility.supportedFeatures.transforms,
        requestAnimationFrameExists: 'requestAnimationFrame' in window,
        cssAnimationsSupported: CSS.supports('animation', 'test 1s')
      };
      
      const passedTests = Object.values(tests).filter(Boolean).length;
      
      return {
        passed: passedTests >= Object.keys(tests).length * 0.75,
        score: Math.round((passedTests / Object.keys(tests).length) * 100),
        details: tests
      };
    } catch (error) {
      return {
        passed: false,
        score: 0,
        error: error.message
      };
    }
  }

  /**
   * Validate performance consistency across browsers
   */
  async validatePerformanceConsistency() {
    console.log('⚡ Validating performance consistency...');
    
    const performanceTests = {
      performanceAPIExists: 'performance' in window,
      navigationTimingExists: 'getEntriesByType' in performance,
      memoryAPIExists: 'memory' in performance,
      observerAPIExists: 'PerformanceObserver' in window
    };
    
    // Measure basic performance metrics
    let performanceMetrics = {};
    if (performanceTests.performanceAPIExists && performanceTests.navigationTimingExists) {
      try {
        const navigation = performance.getEntriesByType('navigation')[0];
        if (navigation) {
          performanceMetrics = {
            domContentLoaded: navigation.domContentLoadedEventEnd - navigation.navigationStart,
            loadComplete: navigation.loadEventEnd - navigation.navigationStart,
            firstByte: navigation.responseStart - navigation.requestStart
          };
        }
      } catch (error) {
        performanceMetrics.error = error.message;
      }
    }
    
    this.validationResults.compatibility.details.performance = {
      tests: performanceTests,
      metrics: performanceMetrics
    };
    
    const passedTests = Object.values(performanceTests).filter(Boolean).length;
    const totalTests = Object.keys(performanceTests).length;
    
    if (passedTests >= totalTests * 0.5) {
      this.validationResults.requirements.met.push('Basic performance APIs are available');
    } else {
      this.validationResults.requirements.warnings.push('Limited performance monitoring capabilities');
    }
  }

  /**
   * Validate accessibility compliance
   */
  async validateAccessibilityCompliance() {
    console.log('♿ Validating accessibility compliance...');
    
    const accessibilityTests = {
      altAttributesPresent: this.testAltAttributes(),
      ariaLabelsPresent: this.testAriaLabels(),
      keyboardNavigationSupported: this.testKeyboardNavigation(),
      focusManagementExists: this.testFocusManagement(),
      screenReaderSupport: this.testScreenReaderSupport()
    };
    
    this.validationResults.compatibility.details.accessibility = accessibilityTests;
    
    const passedTests = Object.values(accessibilityTests).filter(Boolean).length;
    const totalTests = Object.keys(accessibilityTests).length;
    const passRate = passedTests / totalTests;
    
    if (passRate >= 0.9) {
      this.validationResults.requirements.met.push('Excellent accessibility compliance');
    } else if (passRate >= 0.7) {
      this.validationResults.requirements.warnings.push('Good accessibility compliance with room for improvement');
    } else {
      this.validationResults.requirements.failed.push('Poor accessibility compliance - immediate attention required');
    }
  }

  /**
   * Test alt attributes
   */
  testAltAttributes() {
    const images = document.querySelectorAll('img');
    const imagesWithoutAlt = Array.from(images).filter(img => !img.hasAttribute('alt'));
    return imagesWithoutAlt.length === 0;
  }

  /**
   * Test ARIA labels
   */
  testAriaLabels() {
    const interactiveElements = document.querySelectorAll('button, a, input, select, textarea');
    let elementsWithLabels = 0;
    
    interactiveElements.forEach(element => {
      if (element.hasAttribute('aria-label') || 
          element.hasAttribute('aria-labelledby') || 
          element.textContent.trim() !== '') {
        elementsWithLabels++;
      }
    });
    
    return elementsWithLabels >= interactiveElements.length * 0.9;
  }

  /**
   * Test keyboard navigation
   */
  testKeyboardNavigation() {
    const focusableElements = document.querySelectorAll(
      'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
    );
    
    return focusableElements.length > 0;
  }

  /**
   * Test focus management
   */
  testFocusManagement() {
    try {
      const testElement = document.createElement('button');
      testElement.textContent = 'Test';
      document.body.appendChild(testElement);
      
      testElement.focus();
      const hasFocus = document.activeElement === testElement;
      
      document.body.removeChild(testElement);
      
      return hasFocus;
    } catch (error) {
      return false;
    }
  }

  /**
   * Test screen reader support
   */
  testScreenReaderSupport() {
    const ariaLiveRegions = document.querySelectorAll('[aria-live]');
    const landmarks = document.querySelectorAll('main, nav, header, footer, aside');
    const headings = document.querySelectorAll('h1, h2, h3, h4, h5, h6');
    
    return ariaLiveRegions.length > 0 && landmarks.length > 0 && headings.length > 0;
  }

  /**
   * Calculate overall compatibility score
   */
  calculateCompatibilityScore() {
    console.log('📊 Calculating compatibility score...');
    
    const weights = {
      browserSupport: 0.2,
      features: 0.3,
      functionality: 0.3,
      performance: 0.1,
      accessibility: 0.1
    };
    
    let totalScore = 0;
    let totalWeight = 0;
    
    // Browser support score
    const browserSupport = this.validationResults.compatibility.details.browserSupport;
    if (browserSupport) {
      const browserScore = browserSupport.isSupported ? (browserSupport.isRecommended ? 100 : 80) : 0;
      totalScore += browserScore * weights.browserSupport;
      totalWeight += weights.browserSupport;
    }
    
    // Features score
    const features = this.validationResults.compatibility.details.features;
    if (features) {
      const criticalScore = (features.critical.supported / features.critical.total) * 100;
      const importantScore = (features.important.supported / features.important.total) * 100;
      const niceScore = (features.nice.supported / features.nice.total) * 100;
      
      const featuresScore = (criticalScore * 0.6) + (importantScore * 0.3) + (niceScore * 0.1);
      totalScore += featuresScore * weights.features;
      totalWeight += weights.features;
    }
    
    // Functionality score
    const functionality = this.validationResults.compatibility.details.functionality;
    if (functionality) {
      const functionalityScores = Object.values(functionality).map(test => test.score || 0);
      const avgFunctionalityScore = functionalityScores.reduce((sum, score) => sum + score, 0) / functionalityScores.length;
      totalScore += avgFunctionalityScore * weights.functionality;
      totalWeight += weights.functionality;
    }
    
    // Performance score
    const performance = this.validationResults.compatibility.details.performance;
    if (performance) {
      const performanceTests = Object.values(performance.tests).filter(Boolean).length;
      const totalPerformanceTests = Object.keys(performance.tests).length;
      const performanceScore = (performanceTests / totalPerformanceTests) * 100;
      totalScore += performanceScore * weights.performance;
      totalWeight += weights.performance;
    }
    
    // Accessibility score
    const accessibility = this.validationResults.compatibility.details.accessibility;
    if (accessibility) {
      const accessibilityTests = Object.values(accessibility).filter(Boolean).length;
      const totalAccessibilityTests = Object.keys(accessibility).length;
      const accessibilityScore = (accessibilityTests / totalAccessibilityTests) * 100;
      totalScore += accessibilityScore * weights.accessibility;
      totalWeight += weights.accessibility;
    }
    
    // Calculate final score
    const finalScore = totalWeight > 0 ? Math.round(totalScore / totalWeight) : 0;
    
    // Assign grade
    let grade = 'F';
    if (finalScore >= 90) grade = 'A';
    else if (finalScore >= 80) grade = 'B';
    else if (finalScore >= 70) grade = 'C';
    else if (finalScore >= 60) grade = 'D';
    
    this.validationResults.compatibility.score = finalScore;
    this.validationResults.compatibility.grade = grade;
    
    console.log(`🎯 Compatibility Score: ${finalScore}% (Grade: ${grade})`);
  }

  /**
   * Generate compatibility recommendations
   */
  generateCompatibilityRecommendations() {
    console.log('💡 Generating compatibility recommendations...');
    
    const recommendations = [];
    const browser = this.validationResults.browser;
    const details = this.validationResults.compatibility.details;
    
    // Browser-specific recommendations
    if (browser.name === 'ie') {
      recommendations.push({
        priority: 'high',
        category: 'browser',
        message: 'Internet Explorer has limited support. Consider encouraging users to upgrade to a modern browser.',
        action: 'Display browser upgrade notice for IE users'
      });
    }
    
    if (details.browserSupport && !details.browserSupport.isRecommended) {
      recommendations.push({
        priority: 'medium',
        category: 'browser',
        message: `${browser.name} ${browser.version} is below the recommended version.`,
        action: 'Test thoroughly and consider providing fallbacks for older browser versions'
      });
    }
    
    // Feature recommendations
    if (details.features) {
      if (details.features.critical.missing.length > 0) {
        recommendations.push({
          priority: 'high',
          category: 'features',
          message: `Critical features missing: ${details.features.critical.missing.join(', ')}`,
          action: 'Implement polyfills or fallbacks for missing critical features'
        });
      }
      
      if (details.features.important.missing.length > 0) {
        recommendations.push({
          priority: 'medium',
          category: 'features',
          message: `Important features missing: ${details.features.important.missing.join(', ')}`,
          action: 'Consider implementing fallbacks for better user experience'
        });
      }
    }
    
    // Functionality recommendations
    if (details.functionality) {
      Object.entries(details.functionality).forEach(([testName, result]) => {
        if (!result.passed) {
          recommendations.push({
            priority: 'high',
            category: 'functionality',
            message: `${testName} functionality test failed`,
            action: `Review and fix ${testName} implementation for cross-browser compatibility`
          });
        }
      });
    }
    
    // Performance recommendations
    if (details.performance && Object.values(details.performance.tests).filter(Boolean).length < 2) {
      recommendations.push({
        priority: 'low',
        category: 'performance',
        message: 'Limited performance monitoring capabilities',
        action: 'Consider implementing custom performance tracking for older browsers'
      });
    }
    
    // Accessibility recommendations
    if (details.accessibility) {
      const failedTests = Object.entries(details.accessibility).filter(([, passed]) => !passed);
      if (failedTests.length > 0) {
        recommendations.push({
          priority: 'high',
          category: 'accessibility',
          message: `Accessibility issues detected: ${failedTests.map(([test]) => test).join(', ')}`,
          action: 'Address accessibility issues to ensure compliance with WCAG guidelines'
        });
      }
    }
    
    // Overall score recommendations
    if (this.validationResults.compatibility.score < 70) {
      recommendations.push({
        priority: 'high',
        category: 'overall',
        message: 'Overall compatibility score is below acceptable threshold',
        action: 'Comprehensive review and improvement of cross-browser compatibility required'
      });
    }
    
    this.validationResults.recommendations = recommendations;
    
    console.log(`💡 Generated ${recommendations.length} recommendations`);
  }

  /**
   * Generate validation report
   */
  generateReport() {
    const report = {
      summary: {
        browser: `${this.validationResults.browser.name} ${this.validationResults.browser.version}`,
        score: this.validationResults.compatibility.score,
        grade: this.validationResults.compatibility.grade,
        timestamp: this.validationResults.timestamp
      },
      requirements: this.validationResults.requirements,
      details: this.validationResults.compatibility.details,
      recommendations: this.validationResults.recommendations
    };
    
    console.log('📋 Cross-Browser Compatibility Validation Report:');
    console.log(`Browser: ${report.summary.browser}`);
    console.log(`Score: ${report.summary.score}% (Grade: ${report.summary.grade})`);
    console.log(`Requirements Met: ${this.validationResults.requirements.met.length}`);
    console.log(`Requirements Failed: ${this.validationResults.requirements.failed.length}`);
    console.log(`Warnings: ${this.validationResults.requirements.warnings.length}`);
    console.log(`Recommendations: ${this.validationResults.recommendations.length}`);
    
    return report;
  }
}

// Export for use
window.CrossBrowserCompatibilityValidator = CrossBrowserCompatibilityValidator;

// Auto-run validation if requested
if (window.location.search.includes('validate=true')) {
  document.addEventListener('DOMContentLoaded', async () => {
    const validator = new CrossBrowserCompatibilityValidator();
    const results = await validator.validate();
    const report = validator.generateReport();
    
    // Store results globally
    window.CrossBrowserValidationResults = results;
    window.CrossBrowserValidationReport = report;
  });
}