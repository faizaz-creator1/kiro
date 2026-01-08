/**
 * Validation script for AI Tech Landing Page navigation and hero section
 * Tests core functionality to ensure everything is working correctly
 */

// Test results storage
const testResults = {
    navigation: [],
    hero: [],
    overall: []
};

/**
 * Add a test result
 * @param {string} category - Test category (navigation, hero, overall)
 * @param {string} test - Test name
 * @param {boolean} passed - Whether the test passed
 * @param {string} message - Additional message
 */
function addTestResult(category, test, passed, message = '') {
    testResults[category].push({
        test,
        passed,
        message,
        timestamp: new Date().toISOString()
    });
    
    const status = passed ? '✓ PASS' : '✗ FAIL';
    console.log(`[${category.toUpperCase()}] ${status}: ${test}${message ? ' - ' + message : ''}`);
}

/**
 * Test navigation functionality
 */
function testNavigation() {
    console.log('\n=== Testing Navigation Functionality ===');
    
    // Test 1: Check if navigation elements exist
    const header = document.getElementById('header');
    addTestResult('navigation', 'Header element exists', !!header);
    
    const navLinks = document.querySelectorAll('.nav-link');
    addTestResult('navigation', 'Navigation links exist', navLinks.length >= 5, `Found ${navLinks.length} links`);
    
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    addTestResult('navigation', 'Mobile menu button exists', !!mobileMenuBtn);
    
    const mobileMenu = document.getElementById('mobileMenu');
    addTestResult('navigation', 'Mobile menu exists', !!mobileMenu);
    
    // Test 2: Check if target sections exist
    const expectedSections = ['hero', 'ai-agents', 'model-context-protocol', 'agent-to-agent-protocol', 'agent-frameworks', 'agentic-ides'];
    expectedSections.forEach(sectionId => {
        const section = document.getElementById(sectionId);
        addTestResult('navigation', `Section "${sectionId}" exists`, !!section);
    });
    
    // Test 3: Check if JavaScript classes are available
    addTestResult('navigation', 'Utils class available', typeof Utils !== 'undefined');
    addTestResult('navigation', 'Navigation class available', typeof Navigation !== 'undefined');
    
    // Test 4: Check navigation data attributes
    navLinks.forEach((link, index) => {
        const dataSection = link.getAttribute('data-section');
        addTestResult('navigation', `Nav link ${index + 1} has data-section`, !!dataSection, `data-section="${dataSection}"`);
    });
    
    // Test 5: Test mobile menu functionality
    if (mobileMenuBtn && mobileMenu) {
        const initialMenuState = mobileMenu.classList.contains('open');
        
        // Simulate click
        mobileMenuBtn.click();
        
        setTimeout(() => {
            const newMenuState = mobileMenu.classList.contains('open');
            addTestResult('navigation', 'Mobile menu toggle works', initialMenuState !== newMenuState);
            
            // Close menu if it was opened
            if (newMenuState) {
                mobileMenuBtn.click();
            }
        }, 100);
    }
}

/**
 * Test hero section functionality
 */
function testHeroSection() {
    console.log('\n=== Testing Hero Section Functionality ===');
    
    // Test 1: Check if hero section exists
    const heroSection = document.getElementById('hero');
    addTestResult('hero', 'Hero section exists', !!heroSection);
    
    // Test 2: Check hero content elements
    const heroTitle = document.querySelector('.hero-title');
    addTestResult('hero', 'Hero title exists', !!heroTitle);
    
    const heroDescription = document.querySelector('.hero-description');
    addTestResult('hero', 'Hero description exists', !!heroDescription);
    
    const heroCTA = document.querySelector('.hero-cta');
    addTestResult('hero', 'Hero CTA button exists', !!heroCTA);
    
    const heroStats = document.querySelector('.hero-stats');
    addTestResult('hero', 'Hero stats section exists', !!heroStats);
    
    const heroVisual = document.querySelector('.hero-visual');
    addTestResult('hero', 'Hero visual section exists', !!heroVisual);
    
    // Test 3: Check floating cards
    const floatingCards = document.querySelectorAll('.floating-card');
    addTestResult('hero', 'Floating cards exist', floatingCards.length >= 5, `Found ${floatingCards.length} cards`);
    
    // Test 4: Check hero CTA functionality
    if (heroCTA) {
        const href = heroCTA.getAttribute('href');
        addTestResult('hero', 'Hero CTA has valid href', href && href.startsWith('#'), `href="${href}"`);
        
        // Test CTA click (without actually navigating)
        const originalHref = heroCTA.href;
        addTestResult('hero', 'Hero CTA is clickable', !!originalHref);
    }
    
    // Test 5: Check hero animations
    const heroElements = document.querySelectorAll('.hero-content > *');
    addTestResult('hero', 'Hero content elements exist', heroElements.length > 0, `Found ${heroElements.length} elements`);
    
    // Test 6: Check floating card interactivity
    floatingCards.forEach((card, index) => {
        const cardTitle = card.querySelector('.card-title');
        const cardIcon = card.querySelector('.card-icon');
        addTestResult('hero', `Floating card ${index + 1} has title and icon`, !!(cardTitle && cardIcon));
        
        // Check if card is clickable
        const hasTabIndex = card.getAttribute('tabindex') !== null;
        const hasRole = card.getAttribute('role') !== null;
        addTestResult('hero', `Floating card ${index + 1} is accessible`, hasTabIndex && hasRole);
    });
}

/**
 * Test overall page functionality
 */
function testOverallFunctionality() {
    console.log('\n=== Testing Overall Page Functionality ===');
    
    // Test 1: Check if page loaded correctly
    addTestResult('overall', 'Page loaded completely', document.readyState === 'complete');
    
    // Test 2: Check if CSS is loaded
    const computedStyle = window.getComputedStyle(document.body);
    const fontFamily = computedStyle.fontFamily;
    addTestResult('overall', 'CSS loaded correctly', fontFamily.includes('Inter') || fontFamily.includes('system-ui'));
    
    // Test 3: Check if all scripts loaded
    addTestResult('overall', 'Main app initialized', typeof app !== 'undefined');
    
    // Test 4: Check responsive design
    const container = document.querySelector('.container');
    if (container) {
        const containerStyle = window.getComputedStyle(container);
        const maxWidth = containerStyle.maxWidth;
        addTestResult('overall', 'Container has max-width', maxWidth && maxWidth !== 'none');
    }
    
    // Test 5: Check accessibility features
    const skipLink = document.querySelector('.skip-link');
    addTestResult('overall', 'Skip link exists', !!skipLink);
    
    const langAttribute = document.documentElement.getAttribute('lang');
    addTestResult('overall', 'Document has lang attribute', !!langAttribute);
    
    // Test 6: Check meta tags
    const viewportMeta = document.querySelector('meta[name="viewport"]');
    addTestResult('overall', 'Viewport meta tag exists', !!viewportMeta);
    
    const descriptionMeta = document.querySelector('meta[name="description"]');
    addTestResult('overall', 'Description meta tag exists', !!descriptionMeta);
}

/**
 * Test scroll functionality
 */
function testScrollFunctionality() {
    console.log('\n=== Testing Scroll Functionality ===');
    
    // Test Utils scroll functions
    if (typeof Utils !== 'undefined') {
        addTestResult('overall', 'Utils.scrollToElement function exists', typeof Utils.scrollToElement === 'function');
        addTestResult('overall', 'Utils.smoothScrollTo function exists', typeof Utils.smoothScrollTo === 'function');
        addTestResult('overall', 'Utils.getScrollPercentage function exists', typeof Utils.getScrollPercentage === 'function');
        
        // Test scroll percentage calculation
        const scrollPercentage = Utils.getScrollPercentage();
        addTestResult('overall', 'Scroll percentage calculation works', typeof scrollPercentage === 'number' && scrollPercentage >= 0);
    }
}

/**
 * Run all tests
 */
function runAllTests() {
    console.log('🚀 Starting AI Tech Landing Page Validation Tests...\n');
    
    // Wait for DOM to be fully loaded
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => {
            setTimeout(runTests, 500); // Give a bit more time for scripts to initialize
        });
    } else {
        setTimeout(runTests, 500);
    }
}

function runTests() {
    testNavigation();
    testHeroSection();
    testOverallFunctionality();
    testScrollFunctionality();
    
    // Print summary
    setTimeout(printSummary, 1000);
}

/**
 * Print test summary
 */
function printSummary() {
    console.log('\n' + '='.repeat(50));
    console.log('📊 TEST SUMMARY');
    console.log('='.repeat(50));
    
    let totalTests = 0;
    let totalPassed = 0;
    
    Object.keys(testResults).forEach(category => {
        const results = testResults[category];
        const passed = results.filter(r => r.passed).length;
        const total = results.length;
        
        totalTests += total;
        totalPassed += passed;
        
        const percentage = total > 0 ? Math.round((passed / total) * 100) : 0;
        const status = percentage === 100 ? '✅' : percentage >= 80 ? '⚠️' : '❌';
        
        console.log(`${status} ${category.toUpperCase()}: ${passed}/${total} (${percentage}%)`);
        
        // Show failed tests
        const failed = results.filter(r => !r.passed);
        if (failed.length > 0) {
            failed.forEach(test => {
                console.log(`   ❌ ${test.test}: ${test.message}`);
            });
        }
    });
    
    const overallPercentage = totalTests > 0 ? Math.round((totalPassed / totalTests) * 100) : 0;
    const overallStatus = overallPercentage === 100 ? '🎉' : overallPercentage >= 80 ? '👍' : '⚠️';
    
    console.log('\n' + '-'.repeat(50));
    console.log(`${overallStatus} OVERALL: ${totalPassed}/${totalTests} tests passed (${overallPercentage}%)`);
    
    if (overallPercentage === 100) {
        console.log('🎉 All tests passed! Navigation and hero section are working correctly.');
    } else if (overallPercentage >= 80) {
        console.log('👍 Most tests passed. Minor issues may need attention.');
    } else {
        console.log('⚠️ Some tests failed. Please review the issues above.');
    }
    
    console.log('='.repeat(50));
    
    // Return results for programmatic access
    return {
        totalTests,
        totalPassed,
        percentage: overallPercentage,
        results: testResults
    };
}

// Auto-run tests when script loads
runAllTests();

// Export for manual testing
window.validateFunctionality = {
    runAllTests,
    testNavigation,
    testHeroSection,
    testOverallFunctionality,
    testScrollFunctionality,
    printSummary,
    results: testResults
};