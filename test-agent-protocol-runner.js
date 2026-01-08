/**
 * Agent Protocol Content Test Runner
 * 
 * This script provides automated testing for the Agent-to-Agent Protocol section
 * content validation. It tests the presence and correctness of definition content
 * and architecture examples as specified in the requirements.
 * 
 * Requirements tested:
 * - 4.1: Agent-to-Agent Protocol definition and communication mechanisms
 * - 4.2: Multi-agent collaboration and coordination explanation
 * - 4.3: Multi-agent system architecture examples
 * - 4.4: Protocol descriptions and standards
 * - 4.5: Collaboration benefits illustration
 * 
 * Usage: Run with Node.js after starting a local HTTP server
 */

const fs = require('fs');
const path = require('path');

// Test results tracking
const testResults = {
    total: 0,
    passed: 0,
    failed: 0,
    tests: []
};

/**
 * Add a test result
 * @param {string} testName - Name of the test
 * @param {boolean} passed - Whether the test passed
 * @param {string} message - Additional message
 */
function addTestResult(testName, passed, message = '') {
    testResults.total++;
    if (passed) {
        testResults.passed++;
    } else {
        testResults.failed++;
    }
    
    testResults.tests.push({
        name: testName,
        passed,
        message,
        timestamp: new Date().toISOString()
    });
    
    const status = passed ? '✓ PASS' : '✗ FAIL';
    console.log(`${status}: ${testName}${message ? ' - ' + message : ''}`);
}

/**
 * Test Agent Protocol content by parsing the HTML file
 */
function testAgentProtocolContent() {
    console.log('\n=== Testing Agent Protocol Content ===');
    
    try {
        // Read the main HTML file
        const htmlContent = fs.readFileSync('index.html', 'utf8');
        
        // Test 1: Check if Agent Protocol section exists
        const hasAgentProtocolSection = htmlContent.includes('id="agent-to-agent-protocol"');
        addTestResult('Agent Protocol section exists', hasAgentProtocolSection);
        
        // Test 2: Check section title
        const hasSectionTitle = htmlContent.includes('Agent-to-Agent Protocol') && 
                               htmlContent.includes('section-title');
        addTestResult('Section title exists and contains "Agent-to-Agent Protocol"', hasSectionTitle);
        
        // Test 3: Check definition content
        const hasDefinitionCard = htmlContent.includes('definition-card') && 
                                 htmlContent.includes('What is Agent-to-Agent Protocol?');
        addTestResult('Definition card with explanation exists', hasDefinitionCard);
        
        // Test 4: Check communication mechanisms
        const hasCommunicationMechanisms = htmlContent.includes('Communication Mechanisms:') &&
                                         htmlContent.includes('Message Passing') &&
                                         htmlContent.includes('Event Broadcasting') &&
                                         htmlContent.includes('Task Delegation') &&
                                         htmlContent.includes('Resource Sharing');
        addTestResult('Communication mechanisms are documented', hasCommunicationMechanisms);
        
        // Test 5: Check protocol architecture
        const hasProtocolArchitecture = htmlContent.includes('Protocol Architecture') &&
                                      htmlContent.includes('protocol-architecture-diagram') &&
                                      htmlContent.includes('Transport Layer') &&
                                      htmlContent.includes('Message Layer') &&
                                      htmlContent.includes('Coordination Layer') &&
                                      htmlContent.includes('Application Layer');
        addTestResult('Protocol architecture diagram exists with all layers', hasProtocolArchitecture);
        
        // Test 6: Check collaboration patterns
        const hasCollaborationPatterns = htmlContent.includes('Multi-Agent Collaboration Patterns') &&
                                       htmlContent.includes('Hierarchical Coordination') &&
                                       htmlContent.includes('Peer-to-Peer Collaboration') &&
                                       htmlContent.includes('Pipeline Coordination');
        addTestResult('Collaboration patterns are documented', hasCollaborationPatterns);
        
        // Test 7: Check protocol standards
        const hasProtocolStandards = htmlContent.includes('Protocol Standards') &&
                                   htmlContent.includes('FIPA-ACL Protocol') &&
                                   htmlContent.includes('Event-Driven Messaging') &&
                                   htmlContent.includes('Contract Net Protocol') &&
                                   htmlContent.includes('Secure Agent Protocol');
        addTestResult('Protocol standards are documented', hasProtocolStandards);
        
        // Test 8: Check code examples
        const hasCodeExamples = htmlContent.includes('code-example') &&
                              htmlContent.includes('code-block') &&
                              htmlContent.includes('FIPA-ACL Message') &&
                              htmlContent.includes('Event Message');
        addTestResult('Code examples are present', hasCodeExamples);
        
        // Test 9: Check architecture examples
        const hasArchitectureExamples = htmlContent.includes('Multi-Agent System Architectures') &&
                                      htmlContent.includes('Distributed Manufacturing System') &&
                                      htmlContent.includes('Distributed Content Delivery') &&
                                      htmlContent.includes('Collaborative AI Research');
        addTestResult('Architecture examples are documented', hasArchitectureExamples);
        
        // Test 10: Check collaboration benefits
        const hasCollaborationBenefits = htmlContent.includes('Benefits of Multi-Agent Collaboration') &&
                                       htmlContent.includes('Performance & Efficiency') &&
                                       htmlContent.includes('Reliability & Resilience') &&
                                       htmlContent.includes('Flexibility & Adaptability') &&
                                       htmlContent.includes('Parallel Processing') &&
                                       htmlContent.includes('Fault Tolerance');
        addTestResult('Collaboration benefits are documented', hasCollaborationBenefits);
        
        // Test 11: Check visual elements
        const hasVisualElements = htmlContent.includes('pattern-diagram') &&
                                htmlContent.includes('architecture-flow') &&
                                htmlContent.includes('agent-node') &&
                                htmlContent.includes('floating-card');
        addTestResult('Visual elements and diagrams are present', hasVisualElements);
        
        // Test 12: Check call-to-action
        const hasCallToAction = htmlContent.includes('Ready to Build Multi-Agent Systems?') &&
                              htmlContent.includes('section-cta') &&
                              htmlContent.includes('Explore Agent Frameworks');
        addTestResult('Call-to-action section exists', hasCallToAction);
        
    } catch (error) {
        addTestResult('File reading and parsing', false, error.message);
    }
}

/**
 * Test content structure and organization
 */
function testContentStructure() {
    console.log('\n=== Testing Content Structure ===');
    
    try {
        const htmlContent = fs.readFileSync('index.html', 'utf8');
        
        // Test 1: Check section organization
        const hasProperSectionStructure = htmlContent.includes('agent-protocol-content') &&
                                         htmlContent.includes('section-header') &&
                                         htmlContent.includes('content-grid');
        addTestResult('Section has proper organizational structure', hasProperSectionStructure);
        
        // Test 2: Check content hierarchy
        const hasContentHierarchy = htmlContent.includes('section-title') &&
                                   htmlContent.includes('section-subtitle') &&
                                   htmlContent.includes('card-title') &&
                                   htmlContent.includes('card-description');
        addTestResult('Content follows proper hierarchy', hasContentHierarchy);
        
        // Test 3: Check responsive design elements
        const hasResponsiveElements = htmlContent.includes('container') &&
                                    htmlContent.includes('content-grid') &&
                                    htmlContent.includes('collaboration-patterns');
        addTestResult('Responsive design elements are present', hasResponsiveElements);
        
        // Test 4: Check accessibility elements
        const hasAccessibilityElements = htmlContent.includes('section-badge') &&
                                       htmlContent.includes('card-icon') &&
                                       htmlContent.includes('layer-icon');
        addTestResult('Accessibility elements (icons, badges) are present', hasAccessibilityElements);
        
    } catch (error) {
        addTestResult('Content structure analysis', false, error.message);
    }
}

/**
 * Generate test report
 */
function generateTestReport() {
    console.log('\n=== Test Report ===');
    console.log(`Total Tests: ${testResults.total}`);
    console.log(`Passed: ${testResults.passed}`);
    console.log(`Failed: ${testResults.failed}`);
    console.log(`Pass Rate: ${testResults.total > 0 ? ((testResults.passed / testResults.total) * 100).toFixed(1) : 0}%`);
    
    if (testResults.failed > 0) {
        console.log('\nFailed Tests:');
        testResults.tests
            .filter(test => !test.passed)
            .forEach(test => {
                console.log(`  - ${test.name}: ${test.message}`);
            });
    }
    
    // Write detailed report to file
    const report = {
        summary: {
            total: testResults.total,
            passed: testResults.passed,
            failed: testResults.failed,
            passRate: testResults.total > 0 ? ((testResults.passed / testResults.total) * 100).toFixed(1) : 0,
            timestamp: new Date().toISOString()
        },
        tests: testResults.tests
    };
    
    fs.writeFileSync('agent-protocol-test-report.json', JSON.stringify(report, null, 2));
    console.log('\nDetailed test report saved to: agent-protocol-test-report.json');
}

/**
 * Main test execution
 */
function runTests() {
    console.log('Agent Protocol Content Unit Tests');
    console.log('=================================');
    console.log('Testing definition and explanation content');
    console.log('Testing architecture example rendering');
    console.log('Requirements: 4.1, 4.2, 4.3, 4.4, 4.5\n');
    
    testAgentProtocolContent();
    testContentStructure();
    generateTestReport();
    
    // Exit with appropriate code
    process.exit(testResults.failed > 0 ? 1 : 0);
}

// Run tests if this file is executed directly
if (require.main === module) {
    runTests();
}

module.exports = {
    runTests,
    testAgentProtocolContent,
    testContentStructure,
    testResults
};