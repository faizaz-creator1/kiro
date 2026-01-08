/**
 * Validation script for navigation unit tests
 * Verifies that the navigation tests run correctly and produce expected results
 * 
 * This script can be run in Node.js or browser environment to validate
 * the navigation test implementation meets the requirements.
 */

class NavigationTestValidator {
  constructor() {
    this.validationResults = [];
  }

  /**
   * Add a validation result
   * @param {string} testName - Name of the validation test
   * @param {boolean} passed - Whether the validation passed
   * @param {string} message - Additional message
   */
  addValidationResult(testName, passed, message = '') {
    this.validationResults.push({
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
   * Validate that the NavigationTests class exists and has required methods
   */
  validateTestClassStructure() {
    console.log('\n=== Validating NavigationTests Class Structure ===');
    
    // Check if NavigationTests class exists
    const hasNavigationTests = typeof NavigationTests !== 'undefined';
    this.addValidationResult(
      'NavigationTests class exists',
      hasNavigationTests,
      hasNavigationTests ? 'Class found' : 'Class not found'
    );

    if (!hasNavigationTests) return;

    // Check required methods
    const requiredMethods = [
      'setupTestEnvironment',
      'teardownTestEnvironment',
      'testNavigationRendering',
      'testMobileMenuToggle',
      'testScrollSpyFunctionality',
      'testNavigationLinkInteractions',
      'testAccessibilityFeatures',
      'runAllTests'
    ];

    const testInstance = new NavigationTests();
    
    requiredMethods.forEach(methodName => {
      const hasMethod = typeof testInstance[methodName] === 'function';
      this.addValidationResult(
        `Method ${methodName} exists`,
        hasMethod,
        hasMethod ? 'Method found' : 'Method missing'
      );
    });

    // Check if test results array is initialized
    const hasTestResults = Array.isArray(testInstance.testResults);
    this.addValidationResult(
      'Test results array initialized',
      hasTestResults,
      hasTestResults ? 'Array found' : 'Array not initialized'
    );
  }

  /**
   * Validate that required dependencies are available
   */
  validateDependencies() {
    console.log('\n=== Validating Dependencies ===');
    
    // Check Utils class
    const hasUtils = typeof Utils !== 'undefined';
    this.addValidationResult(
      'Utils class available',
      hasUtils,
      hasUtils ? 'Utils class found' : 'Utils class missing'
    );

    if (hasUtils) {
      // Check required Utils properties
      const requiredUtilsProps = ['SECTION_IDS', 'SCROLL_CONFIG', 'addClass', 'removeClass', 'scrollToElement'];
      
      requiredUtilsProps.forEach(prop => {
        const hasProp = Utils[prop] !== undefined;
        this.addValidationResult(
          `Utils.${prop} available`,
          hasProp,
          hasProp ? 'Property found' : 'Property missing'
        );
      });
    }

    // Check Navigation class
    const hasNavigation = typeof Navigation !== 'undefined';
    this.addValidationResult(
      'Navigation class available',
      hasNavigation,
      hasNavigation ? 'Navigation class found' : 'Navigation class missing'
    );

    // Check DOM environment
    const hasDocument = typeof document !== 'undefined';
    this.addValidationResult(
      'DOM environment available',
      hasDocument,
      hasDocument ? 'Document object found' : 'Document object missing'
    );
  }

  /**
   * Run a sample test to validate functionality
   */
  async validateTestExecution() {
    console.log('\n=== Validating Test Execution ===');
    
    if (typeof NavigationTests === 'undefined') {
      this.addValidationResult(
        'Test execution validation',
        false,
        'NavigationTests class not available'
      );
      return;
    }

    try {
      const testInstance = new NavigationTests();
      
      // Test setup
      testInstance.setupTestEnvironment();
      
      const hasSetupElements = testInstance.mockElements && testInstance.mockElements.size > 0;
      this.addValidationResult(
        'Test environment setup works',
        hasSetupElements,
        hasSetupElements ? `${testInstance.mockElements.size} mock elements created` : 'No mock elements created'
      );

      // Test a single test method
      testInstance.testNavigationRendering();
      
      const hasResults = testInstance.testResults.length > 0;
      this.addValidationResult(
        'Test method produces results',
        hasResults,
        hasResults ? `${testInstance.testResults.length} test results generated` : 'No test results generated'
      );

      // Test cleanup
      testInstance.teardownTestEnvironment();
      
      const cleanedUp = testInstance.mockElements.size === 0;
      this.addValidationResult(
        'Test environment cleanup works',
        cleanedUp,
        cleanedUp ? 'Mock elements cleaned up' : 'Mock elements not cleaned up'
      );

    } catch (error) {
      this.addValidationResult(
        'Test execution validation',
        false,
        `Error: ${error.message}`
      );
    }
  }

  /**
   * Validate test coverage against requirements
   */
  validateRequirementsCoverage() {
    console.log('\n=== Validating Requirements Coverage ===');
    
    // Requirements from task: 1.1, 1.2, 1.3
    const requirements = {
      '1.1': 'Navigation menu display',
      '1.2': 'Navigation link functionality and mobile menu interaction', 
      '1.3': 'Navigation visibility during scrolling'
    };

    // Expected test categories that should cover these requirements
    const expectedTestCategories = [
      'Navigation Rendering',      // Covers 1.1
      'Mobile Menu Toggle',        // Covers 1.2
      'Scroll Spy Functionality',  // Covers 1.2, 1.3
      'Navigation Link Interactions', // Covers 1.2
      'Accessibility Features'     // Covers 1.1, 1.2, 1.3
    ];

    if (typeof NavigationTests === 'undefined') {
      this.addValidationResult(
        'Requirements coverage validation',
        false,
        'NavigationTests class not available'
      );
      return;
    }

    const testInstance = new NavigationTests();
    
    // Check if test methods exist for each category
    expectedTestCategories.forEach(category => {
      const methodName = 'test' + category.replace(/\s+/g, '');
      const hasMethod = typeof testInstance[methodName] === 'function';
      
      this.addValidationResult(
        `Test coverage for ${category}`,
        hasMethod,
        hasMethod ? 'Test method exists' : 'Test method missing'
      );
    });

    // Validate that tests cover the specific requirements mentioned in task details
    const taskRequirements = [
      'navigation rendering',
      'mobile menu toggle', 
      'scroll spy functionality'
    ];

    taskRequirements.forEach(requirement => {
      const methodName = 'test' + requirement.split(' ').map(word => 
        word.charAt(0).toUpperCase() + word.slice(1)
      ).join('');
      
      const hasMethod = typeof testInstance[methodName] === 'function';
      
      this.addValidationResult(
        `Task requirement: ${requirement}`,
        hasMethod,
        hasMethod ? 'Covered by test method' : 'Not covered'
      );
    });
  }

  /**
   * Validate test file structure and documentation
   */
  validateTestDocumentation() {
    console.log('\n=== Validating Test Documentation ===');
    
    if (typeof NavigationTests === 'undefined') {
      this.addValidationResult(
        'Test documentation validation',
        false,
        'NavigationTests class not available'
      );
      return;
    }

    // Check if class has proper JSDoc comments (by checking toString)
    const classString = NavigationTests.toString();
    const hasClassDocumentation = classString.includes('/**') || classString.includes('*');
    
    this.addValidationResult(
      'Test class has documentation',
      hasClassDocumentation,
      hasClassDocumentation ? 'Documentation found' : 'No documentation found'
    );

    // Check if test methods have documentation
    const testInstance = new NavigationTests();
    const testMethods = [
      'testNavigationRendering',
      'testMobileMenuToggle', 
      'testScrollSpyFunctionality'
    ];

    testMethods.forEach(methodName => {
      if (typeof testInstance[methodName] === 'function') {
        const methodString = testInstance[methodName].toString();
        const hasMethodDoc = methodString.includes('/**') || methodString.includes('*');
        
        this.addValidationResult(
          `Method ${methodName} has documentation`,
          hasMethodDoc,
          hasMethodDoc ? 'Documentation found' : 'No documentation found'
        );
      }
    });
  }

  /**
   * Run all validation tests
   * @returns {Object} Validation results summary
   */
  async runAllValidations() {
    console.log('🔍 Starting Navigation Tests Validation...\n');
    
    // Clear previous results
    this.validationResults = [];
    
    try {
      // Run all validation suites
      this.validateDependencies();
      this.validateTestClassStructure();
      await this.validateTestExecution();
      this.validateRequirementsCoverage();
      this.validateTestDocumentation();
      
      // Calculate results
      const totalValidations = this.validationResults.length;
      const passedValidations = this.validationResults.filter(result => result.passed).length;
      const failedValidations = totalValidations - passedValidations;
      const successRate = totalValidations > 0 ? Math.round((passedValidations / totalValidations) * 100) : 0;
      
      // Display summary
      console.log('\n📊 Navigation Tests Validation Summary:');
      console.log(`Total Validations: ${totalValidations}`);
      console.log(`Passed: ${passedValidations} ✅`);
      console.log(`Failed: ${failedValidations} ❌`);
      console.log(`Success Rate: ${successRate}%`);
      
      if (successRate === 100) {
        console.log('🎉 All validations passed! Navigation tests are properly implemented.');
      } else if (successRate >= 80) {
        console.log('👍 Most validations passed. Minor issues may need attention.');
      } else {
        console.log('⚠️ Several validations failed. Review test implementation.');
      }
      
      return {
        totalValidations,
        passedValidations,
        failedValidations,
        successRate,
        results: [...this.validationResults]
      };
      
    } catch (error) {
      console.error('❌ Error running validations:', error);
      
      return {
        totalValidations: 0,
        passedValidations: 0,
        failedValidations: 1,
        successRate: 0,
        error: error.message,
        results: []
      };
    }
  }

  /**
   * Get detailed validation results
   * @returns {Array} Array of validation result objects
   */
  getValidationResults() {
    return [...this.validationResults];
  }

  /**
   * Get failed validations only
   * @returns {Array} Array of failed validation result objects
   */
  getFailedValidations() {
    return this.validationResults.filter(result => !result.passed);
  }
}

// Export for use in other scripts
if (typeof window !== 'undefined') {
  window.NavigationTestValidator = NavigationTestValidator;
}

// For Node.js environment
if (typeof module !== 'undefined' && module.exports) {
  module.exports = NavigationTestValidator;
}

// Auto-run validation if this script is loaded directly
if (typeof window !== 'undefined' && window.location) {
  const urlParams = new URLSearchParams(window.location.search);
  if (urlParams.get('runValidation') === 'true') {
    document.addEventListener('DOMContentLoaded', () => {
      setTimeout(async () => {
        const validator = new NavigationTestValidator();
        await validator.runAllValidations();
      }, 1000);
    });
  }
}