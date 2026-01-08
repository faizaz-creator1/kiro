/**
 * Unit tests for navigation functionality
 * Tests navigation rendering, mobile menu toggle, and scroll spy functionality
 * 
 * Key test areas:
 * - Navigation element rendering and structure
 * - Mobile menu toggle functionality
 * - Scroll spy behavior and active section tracking
 * - Navigation link interactions
 * - Accessibility features
 * 
 * Requirements coverage: 1.1, 1.2, 1.3
 */

class NavigationTests {
  constructor() {
    this.testResults = [];
    this.navigation = null;
    this.mockElements = new Map();
  }

  /**
   * Set up test environment with mock DOM elements
   */
  setupTestEnvironment() {
    // Create mock DOM structure for testing
    this.createMockDOM();
    
    // Initialize navigation with mocked elements
    if (typeof Navigation !== 'undefined') {
      this.navigation = new Navigation();
    }
  }

  /**
   * Create mock DOM elements for testing
   */
  createMockDOM() {
    // Create test container
    const testContainer = document.createElement('div');
    testContainer.id = 'navigation-test-container';
    testContainer.style.position = 'absolute';
    testContainer.style.top = '-9999px';
    testContainer.style.left = '-9999px';
    
    // Create header structure
    const header = document.createElement('header');
    header.id = 'header';
    header.className = 'header';
    
    // Create mobile menu button
    const mobileMenuBtn = document.createElement('button');
    mobileMenuBtn.id = 'mobileMenuBtn';
    mobileMenuBtn.className = 'mobile-menu-btn';
    mobileMenuBtn.setAttribute('aria-expanded', 'false');
    
    // Create mobile menu
    const mobileMenu = document.createElement('nav');
    mobileMenu.id = 'mobileMenu';
    mobileMenu.className = 'nav-mobile';
    mobileMenu.setAttribute('aria-hidden', 'true');
    
    // Create navigation links
    const navLinks = this.createNavigationLinks();
    
    // Create sections for scroll spy testing
    const sections = this.createTestSections();
    
    // Assemble DOM structure
    header.appendChild(mobileMenuBtn);
    header.appendChild(mobileMenu);
    navLinks.forEach(link => header.appendChild(link));
    
    testContainer.appendChild(header);
    sections.forEach(section => testContainer.appendChild(section));
    
    // Add to document
    document.body.appendChild(testContainer);
    
    // Store references
    this.mockElements.set('container', testContainer);
    this.mockElements.set('header', header);
    this.mockElements.set('mobileMenuBtn', mobileMenuBtn);
    this.mockElements.set('mobileMenu', mobileMenu);
    this.mockElements.set('navLinks', navLinks);
    this.mockElements.set('sections', sections);
  }

  /**
   * Create navigation links for testing
   * @returns {Array} Array of navigation link elements
   */
  createNavigationLinks() {
    const sections = Object.values(Utils.SECTION_IDS);
    const links = [];
    
    sections.forEach(sectionId => {
      const link = document.createElement('a');
      link.href = `#${sectionId}`;
      link.className = 'nav-link';
      link.setAttribute('data-section', sectionId);
      link.textContent = sectionId.replace('-', ' ').toUpperCase();
      links.push(link);
      
      // Also create mobile version
      const mobileLink = document.createElement('a');
      mobileLink.href = `#${sectionId}`;
      mobileLink.className = 'nav-mobile-link';
      mobileLink.setAttribute('data-section', sectionId);
      mobileLink.textContent = sectionId.replace('-', ' ').toUpperCase();
      links.push(mobileLink);
    });
    
    return links;
  }

  /**
   * Create test sections for scroll spy
   * @returns {Array} Array of section elements
   */
  createTestSections() {
    const sections = [];
    
    Object.values(Utils.SECTION_IDS).forEach(sectionId => {
      const section = document.createElement('section');
      section.id = sectionId;
      section.className = 'section';
      section.style.height = '500px';
      section.style.marginBottom = '20px';
      
      const title = document.createElement('h2');
      title.textContent = `Section: ${sectionId}`;
      section.appendChild(title);
      
      sections.push(section);
    });
    
    return sections;
  }

  /**
   * Clean up test environment
   */
  teardownTestEnvironment() {
    const container = this.mockElements.get('container');
    if (container && container.parentNode) {
      container.parentNode.removeChild(container);
    }
    
    this.mockElements.clear();
    this.navigation = null;
  }

  /**
   * Add a test result
   * @param {string} testName - Name of the test
   * @param {boolean} passed - Whether the test passed
   * @param {string} message - Additional message
   */
  addTestResult(testName, passed, message = '') {
    this.testResults.push({
      name: testName,
      passed,
      message,
      timestamp: new Date().toISOString()
    });
    
    const status = passed ? '✅' : '❌';
    const fullMessage = message ? ` - ${message}` : '';
    console.log(`${status} ${testName}${fullMessage}`);
  }

  /**
   * Test navigation element rendering and structure
   * Validates Requirements 1.1: Navigation menu display
   */
  testNavigationRendering() {
    console.log('\n=== Testing Navigation Rendering ===');
    
    // Test 1: Header element exists
    const header = document.getElementById('header');
    this.addTestResult(
      'Header element exists',
      !!header,
      header ? 'Found header element' : 'Header element not found'
    );

    // Test 2: Navigation links exist and have correct structure
    const navLinks = document.querySelectorAll('.nav-link');
    const expectedSectionCount = Object.keys(Utils.SECTION_IDS).length;
    this.addTestResult(
      'Navigation links exist',
      navLinks.length >= expectedSectionCount,
      `Found ${navLinks.length} links, expected at least ${expectedSectionCount}`
    );

    // Test 3: Navigation links have required attributes
    let linksHaveDataSection = true;
    let linksHaveHref = true;
    
    navLinks.forEach((link, index) => {
      const dataSection = link.getAttribute('data-section');
      const href = link.getAttribute('href');
      
      if (!dataSection) {
        linksHaveDataSection = false;
        this.addTestResult(
          `Navigation link ${index + 1} has data-section`,
          false,
          'Missing data-section attribute'
        );
      }
      
      if (!href || !href.startsWith('#')) {
        linksHaveHref = false;
        this.addTestResult(
          `Navigation link ${index + 1} has valid href`,
          false,
          `Invalid href: ${href}`
        );
      }
    });

    this.addTestResult(
      'All navigation links have data-section attributes',
      linksHaveDataSection
    );

    this.addTestResult(
      'All navigation links have valid href attributes',
      linksHaveHref
    );

    // Test 4: Mobile menu elements exist
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    this.addTestResult(
      'Mobile menu button exists',
      !!mobileMenuBtn,
      mobileMenuBtn ? 'Found mobile menu button' : 'Mobile menu button not found'
    );

    const mobileMenu = document.getElementById('mobileMenu');
    this.addTestResult(
      'Mobile menu exists',
      !!mobileMenu,
      mobileMenu ? 'Found mobile menu' : 'Mobile menu not found'
    );

    // Test 5: Mobile menu has correct ARIA attributes
    if (mobileMenuBtn) {
      const ariaExpanded = mobileMenuBtn.getAttribute('aria-expanded');
      this.addTestResult(
        'Mobile menu button has aria-expanded',
        ariaExpanded !== null,
        `aria-expanded: ${ariaExpanded}`
      );
    }

    if (mobileMenu) {
      const ariaHidden = mobileMenu.getAttribute('aria-hidden');
      this.addTestResult(
        'Mobile menu has aria-hidden',
        ariaHidden !== null,
        `aria-hidden: ${ariaHidden}`
      );
    }

    // Test 6: Target sections exist for navigation
    const sectionsExist = Object.values(Utils.SECTION_IDS).every(sectionId => {
      const section = document.getElementById(sectionId);
      const exists = !!section;
      
      if (!exists) {
        this.addTestResult(
          `Section "${sectionId}" exists`,
          false,
          'Section element not found in DOM'
        );
      }
      
      return exists;
    });

    this.addTestResult(
      'All target sections exist',
      sectionsExist,
      sectionsExist ? 'All sections found' : 'Some sections missing'
    );
  }

  /**
   * Test mobile menu toggle functionality
   * Validates Requirements 1.2: Mobile menu interaction
   */
  testMobileMenuToggle() {
    console.log('\n=== Testing Mobile Menu Toggle ===');
    
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const mobileMenu = document.getElementById('mobileMenu');
    
    if (!mobileMenuBtn || !mobileMenu) {
      this.addTestResult(
        'Mobile menu elements available for testing',
        false,
        'Missing mobile menu button or menu element'
      );
      return;
    }

    // Test 1: Initial state
    const initialMenuOpen = mobileMenu.classList.contains('open');
    const initialBtnActive = mobileMenuBtn.classList.contains('active');
    const initialAriaExpanded = mobileMenuBtn.getAttribute('aria-expanded') === 'true';
    const initialAriaHidden = mobileMenu.getAttribute('aria-hidden') === 'true';

    this.addTestResult(
      'Mobile menu initially closed',
      !initialMenuOpen && !initialBtnActive && !initialAriaExpanded && initialAriaHidden,
      `Menu open: ${initialMenuOpen}, Button active: ${initialBtnActive}, ARIA expanded: ${initialAriaExpanded}, ARIA hidden: ${initialAriaHidden}`
    );

    // Test 2: Menu opens when button is clicked
    if (this.navigation && typeof this.navigation.toggleMobileMenu === 'function') {
      // Simulate button click through navigation method
      this.navigation.toggleMobileMenu();
      
      const menuOpenAfterClick = mobileMenu.classList.contains('open');
      const btnActiveAfterClick = mobileMenuBtn.classList.contains('active');
      const ariaExpandedAfterClick = mobileMenuBtn.getAttribute('aria-expanded') === 'true';
      const ariaHiddenAfterClick = mobileMenu.getAttribute('aria-hidden') === 'false';

      this.addTestResult(
        'Mobile menu opens when toggled',
        menuOpenAfterClick && btnActiveAfterClick && ariaExpandedAfterClick && ariaHiddenAfterClick,
        `Menu open: ${menuOpenAfterClick}, Button active: ${btnActiveAfterClick}, ARIA expanded: ${ariaExpandedAfterClick}, ARIA hidden: ${!ariaHiddenAfterClick}`
      );

      // Test 3: Menu closes when toggled again
      this.navigation.toggleMobileMenu();
      
      const menuClosedAfterSecondClick = !mobileMenu.classList.contains('open');
      const btnInactiveAfterSecondClick = !mobileMenuBtn.classList.contains('active');
      const ariaCollapsedAfterSecondClick = mobileMenuBtn.getAttribute('aria-expanded') === 'false';
      const ariaHiddenAfterSecondClick = mobileMenu.getAttribute('aria-hidden') === 'true';

      this.addTestResult(
        'Mobile menu closes when toggled again',
        menuClosedAfterSecondClick && btnInactiveAfterSecondClick && ariaCollapsedAfterSecondClick && ariaHiddenAfterSecondClick,
        `Menu closed: ${menuClosedAfterSecondClick}, Button inactive: ${btnInactiveAfterSecondClick}, ARIA collapsed: ${ariaCollapsedAfterSecondClick}, ARIA hidden: ${ariaHiddenAfterSecondClick}`
      );
    } else {
      this.addTestResult(
        'Navigation toggle method available',
        false,
        'Navigation class or toggleMobileMenu method not available'
      );
    }

    // Test 4: Menu closes when clicking outside (simulate)
    if (this.navigation && typeof this.navigation.handleOutsideClick === 'function') {
      // Open menu first
      this.navigation.openMobileMenu();
      
      // Simulate outside click
      const outsideClickEvent = new MouseEvent('click', {
        bubbles: true,
        cancelable: true,
        target: document.body
      });
      
      this.navigation.handleOutsideClick(outsideClickEvent);
      
      const menuClosedAfterOutsideClick = !mobileMenu.classList.contains('open');
      this.addTestResult(
        'Mobile menu closes on outside click',
        menuClosedAfterOutsideClick,
        `Menu closed: ${menuClosedAfterOutsideClick}`
      );
    }

    // Test 5: Menu closes on escape key (simulate)
    if (this.navigation && typeof this.navigation.handleEscapeKey === 'function') {
      // Open menu first
      this.navigation.openMobileMenu();
      
      // Simulate escape key
      const escapeKeyEvent = new KeyboardEvent('keydown', {
        key: 'Escape',
        bubbles: true,
        cancelable: true
      });
      
      this.navigation.handleEscapeKey(escapeKeyEvent);
      
      const menuClosedAfterEscape = !mobileMenu.classList.contains('open');
      this.addTestResult(
        'Mobile menu closes on escape key',
        menuClosedAfterEscape,
        `Menu closed: ${menuClosedAfterEscape}`
      );
    }
  }

  /**
   * Test scroll spy functionality
   * Validates Requirements 1.2, 1.3: Scroll spy and active section tracking
   */
  testScrollSpyFunctionality() {
    console.log('\n=== Testing Scroll Spy Functionality ===');
    
    if (!this.navigation) {
      this.addTestResult(
        'Navigation instance available for scroll spy testing',
        false,
        'Navigation class not initialized'
      );
      return;
    }

    // Test 1: Scroll spy observer is set up
    const hasObserver = !!this.navigation.observer;
    this.addTestResult(
      'Scroll spy observer is initialized',
      hasObserver,
      hasObserver ? 'IntersectionObserver found' : 'No IntersectionObserver found'
    );

    // Test 2: Sections are being observed
    const sectionsSetup = this.navigation.sections && this.navigation.sections.length > 0;
    this.addTestResult(
      'Sections are set up for observation',
      sectionsSetup,
      sectionsSetup ? `${this.navigation.sections.length} sections found` : 'No sections configured'
    );

    // Test 3: Active section tracking
    if (typeof this.navigation.setActiveSection === 'function') {
      const testSectionId = Utils.SECTION_IDS.HERO;
      
      // Set active section
      this.navigation.setActiveSection(testSectionId);
      
      // Check if active section is tracked
      const activeSection = this.navigation.getActiveSection ? this.navigation.getActiveSection() : this.navigation.activeSection;
      this.addTestResult(
        'Active section tracking works',
        activeSection === testSectionId,
        `Expected: ${testSectionId}, Got: ${activeSection}`
      );

      // Check if navigation links are updated
      const navLinks = document.querySelectorAll('.nav-link, .nav-mobile-link');
      let activeLinksFound = 0;
      let correctActiveLinks = 0;

      navLinks.forEach(link => {
        const linkSection = link.getAttribute('data-section');
        const isActive = link.classList.contains('active');
        
        if (isActive) {
          activeLinksFound++;
          if (linkSection === testSectionId) {
            correctActiveLinks++;
          }
        }
      });

      this.addTestResult(
        'Navigation links update with active section',
        correctActiveLinks > 0,
        `Found ${correctActiveLinks} correctly active links out of ${activeLinksFound} total active links`
      );
    } else {
      this.addTestResult(
        'setActiveSection method available',
        false,
        'setActiveSection method not found on navigation instance'
      );
    }

    // Test 4: Intersection observer callback functionality
    if (this.navigation.observer && typeof this.navigation.handleIntersection === 'function') {
      // Create mock intersection entries
      const mockEntries = [{
        target: { id: Utils.SECTION_IDS.AI_AGENTS },
        isIntersecting: true,
        intersectionRatio: 0.5
      }];

      try {
        this.navigation.handleIntersection(mockEntries);
        
        const activeSection = this.navigation.getActiveSection ? this.navigation.getActiveSection() : this.navigation.activeSection;
        this.addTestResult(
          'Intersection observer callback processes entries',
          activeSection === Utils.SECTION_IDS.AI_AGENTS,
          `Active section set to: ${activeSection}`
        );
      } catch (error) {
        this.addTestResult(
          'Intersection observer callback handles mock data',
          false,
          `Error: ${error.message}`
        );
      }
    }

    // Test 5: Scroll header functionality
    if (typeof this.navigation.setupScrollHeader === 'function') {
      const header = document.getElementById('header');
      
      if (header) {
        // Simulate scroll by manually adding/removing class
        const initialScrolled = header.classList.contains('scrolled');
        
        // Test adding scrolled class
        Utils.addClass(header, 'scrolled');
        const scrolledAdded = header.classList.contains('scrolled');
        
        // Test removing scrolled class
        Utils.removeClass(header, 'scrolled');
        const scrolledRemoved = !header.classList.contains('scrolled');
        
        this.addTestResult(
          'Header scroll state can be updated',
          scrolledAdded && scrolledRemoved,
          `Initial: ${initialScrolled}, Added: ${scrolledAdded}, Removed: ${scrolledRemoved}`
        );
      }
    }
  }

  /**
   * Test navigation link interactions
   * Validates Requirements 1.2: Navigation link functionality
   */
  testNavigationLinkInteractions() {
    console.log('\n=== Testing Navigation Link Interactions ===');
    
    const navLinks = document.querySelectorAll('.nav-link, .nav-mobile-link');
    
    if (navLinks.length === 0) {
      this.addTestResult(
        'Navigation links available for testing',
        false,
        'No navigation links found'
      );
      return;
    }

    // Test 1: Navigation links have click handlers
    if (this.navigation && typeof this.navigation.handleNavClick === 'function') {
      this.addTestResult(
        'Navigation click handler method exists',
        true,
        'handleNavClick method found'
      );

      // Test 2: Click handler processes link data correctly
      const testLink = navLinks[0];
      const testSectionId = testLink.getAttribute('data-section');
      
      if (testSectionId) {
        // Create mock click event
        const mockClickEvent = {
          preventDefault: () => {},
          target: testLink
        };

        try {
          this.navigation.handleNavClick(mockClickEvent);
          
          const activeSection = this.navigation.getActiveSection ? this.navigation.getActiveSection() : this.navigation.activeSection;
          this.addTestResult(
            'Navigation click handler sets active section',
            activeSection === testSectionId,
            `Expected: ${testSectionId}, Got: ${activeSection}`
          );
        } catch (error) {
          this.addTestResult(
            'Navigation click handler processes events',
            false,
            `Error: ${error.message}`
          );
        }
      }
    } else {
      this.addTestResult(
        'Navigation click handler method exists',
        false,
        'handleNavClick method not found'
      );
    }

    // Test 3: Scroll to element functionality
    if (typeof Utils.scrollToElement === 'function') {
      const testSectionId = Utils.SECTION_IDS.HERO;
      const targetElement = document.getElementById(testSectionId);
      
      if (targetElement) {
        try {
          // This should not throw an error
          Utils.scrollToElement(testSectionId);
          this.addTestResult(
            'scrollToElement function works with valid section',
            true,
            `Successfully called scrollToElement for ${testSectionId}`
          );
        } catch (error) {
          this.addTestResult(
            'scrollToElement function works with valid section',
            false,
            `Error: ${error.message}`
          );
        }
      }

      // Test with invalid section
      try {
        Utils.scrollToElement('non-existent-section');
        this.addTestResult(
          'scrollToElement handles invalid sections gracefully',
          true,
          'No error thrown for invalid section'
        );
      } catch (error) {
        this.addTestResult(
          'scrollToElement handles invalid sections gracefully',
          false,
          `Error: ${error.message}`
        );
      }
    }
  }

  /**
   * Test accessibility features
   * Validates Requirements 1.1, 1.2, 1.3: Accessibility compliance
   */
  testAccessibilityFeatures() {
    console.log('\n=== Testing Accessibility Features ===');
    
    // Test 1: ARIA attributes on mobile menu
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const mobileMenu = document.getElementById('mobileMenu');
    
    if (mobileMenuBtn) {
      const hasAriaExpanded = mobileMenuBtn.hasAttribute('aria-expanded');
      const hasAriaControls = mobileMenuBtn.hasAttribute('aria-controls') || mobileMenuBtn.hasAttribute('aria-label');
      
      this.addTestResult(
        'Mobile menu button has ARIA attributes',
        hasAriaExpanded,
        `aria-expanded: ${hasAriaExpanded}, aria-controls/label: ${hasAriaControls}`
      );
    }

    if (mobileMenu) {
      const hasAriaHidden = mobileMenu.hasAttribute('aria-hidden');
      
      this.addTestResult(
        'Mobile menu has ARIA hidden attribute',
        hasAriaHidden,
        `aria-hidden: ${hasAriaHidden}`
      );
    }

    // Test 2: Focus management
    if (this.navigation && typeof this.navigation.trapFocus === 'function') {
      this.addTestResult(
        'Focus trap functionality exists',
        true,
        'trapFocus method found'
      );
    }

    // Test 3: Keyboard navigation support
    const navLinks = document.querySelectorAll('.nav-link, .nav-mobile-link');
    let keyboardAccessible = true;
    
    navLinks.forEach(link => {
      const tabIndex = link.getAttribute('tabindex');
      const isButton = link.tagName.toLowerCase() === 'button';
      const isLink = link.tagName.toLowerCase() === 'a' && link.hasAttribute('href');
      
      if (!isButton && !isLink && tabIndex !== '0') {
        keyboardAccessible = false;
      }
    });

    this.addTestResult(
      'Navigation elements are keyboard accessible',
      keyboardAccessible,
      keyboardAccessible ? 'All elements focusable' : 'Some elements not focusable'
    );

    // Test 4: Screen reader support
    const hasScreenReaderContent = document.querySelectorAll('.sr-only, .visually-hidden').length > 0;
    this.addTestResult(
      'Screen reader content exists',
      hasScreenReaderContent,
      hasScreenReaderContent ? 'Screen reader content found' : 'No screen reader content found'
    );
  }

  /**
   * Run all navigation tests
   * @returns {Object} Test results summary
   */
  runAllTests() {
    console.log('🧪 Starting Navigation Unit Tests...\n');
    
    // Clear previous results
    this.testResults = [];
    
    try {
      // Set up test environment
      this.setupTestEnvironment();
      
      // Run all test suites
      this.testNavigationRendering();
      this.testMobileMenuToggle();
      this.testScrollSpyFunctionality();
      this.testNavigationLinkInteractions();
      this.testAccessibilityFeatures();
      
      // Calculate results
      const totalTests = this.testResults.length;
      const passedTests = this.testResults.filter(result => result.passed).length;
      const failedTests = totalTests - passedTests;
      const successRate = totalTests > 0 ? Math.round((passedTests / totalTests) * 100) : 0;
      
      // Display summary
      console.log('\n📊 Navigation Test Results Summary:');
      console.log(`Total Tests: ${totalTests}`);
      console.log(`Passed: ${passedTests} ✅`);
      console.log(`Failed: ${failedTests} ❌`);
      console.log(`Success Rate: ${successRate}%`);
      
      if (successRate === 100) {
        console.log('🎉 All navigation tests passed!');
      } else if (successRate >= 80) {
        console.log('👍 Most navigation tests passed. Minor issues may need attention.');
      } else {
        console.log('⚠️ Several navigation tests failed. Review implementation.');
      }
      
      // Clean up
      this.teardownTestEnvironment();
      
      return {
        totalTests,
        passedTests,
        failedTests,
        successRate,
        results: [...this.testResults]
      };
      
    } catch (error) {
      console.error('❌ Error running navigation tests:', error);
      this.teardownTestEnvironment();
      
      return {
        totalTests: 0,
        passedTests: 0,
        failedTests: 1,
        successRate: 0,
        error: error.message,
        results: []
      };
    }
  }

  /**
   * Get detailed test results
   * @returns {Array} Array of test result objects
   */
  getTestResults() {
    return [...this.testResults];
  }

  /**
   * Get failed tests only
   * @returns {Array} Array of failed test result objects
   */
  getFailedTests() {
    return this.testResults.filter(result => !result.passed);
  }
}

// Export for use in other scripts and testing environments
window.NavigationTests = NavigationTests;

// Auto-run tests if this script is loaded directly (not imported)
if (typeof window !== 'undefined' && window.location) {
  // Only auto-run if we're in a test environment or if explicitly requested
  const urlParams = new URLSearchParams(window.location.search);
  if (urlParams.get('runNavigationTests') === 'true' || window.location.pathname.includes('test')) {
    document.addEventListener('DOMContentLoaded', () => {
      // Wait for other scripts to load
      setTimeout(() => {
        const navigationTests = new NavigationTests();
        navigationTests.runAllTests();
      }, 1000);
    });
  }
}