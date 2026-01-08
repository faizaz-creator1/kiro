/**
 * Agent Protocol Content Validation Script
 * 
 * This script validates the Agent-to-Agent Protocol section content
 * to ensure all required elements are present and properly implemented.
 * 
 * Primary purpose:
 * - Test definition and explanation content (Requirements 4.1, 4.2)
 * - Test architecture example rendering (Requirements 4.3, 4.4, 4.5)
 * 
 * Key functionality:
 * - Validates section structure and content presence
 * - Checks communication mechanisms documentation
 * - Verifies protocol architecture diagrams
 * - Tests collaboration patterns and examples
 * - Validates benefits and call-to-action content
 * 
 * Dependencies: Requires DOM access to the main HTML page
 * Usage: Include in HTML page and call validateAgentProtocolContent()
 */

// Test results storage
const agentProtocolTestResults = {
    navigation: [],
    definition: [],
    architecture: [],
    overall: []
};

/**
 * Add a test result to the specified category
 * @param {string} category - Test category (definition, architecture, overall)
 * @param {string} test - Test name
 * @param {boolean} passed - Whether the test passed
 * @param {string} message - Additional message
 */
function addAgentProtocolTestResult(category, test, passed, message = '') {
    agentProtocolTestResults[category].push({
        test,
        passed,
        message,
        timestamp: new Date().toISOString()
    });
    
    const status = passed ? '✓ PASS' : '✗ FAIL';
    console.log(`[${category.toUpperCase()}] ${status}: ${test}${message ? ' - ' + message : ''}`);
}

/**
 * Test Agent Protocol definition and explanation content
 * Validates Requirements 4.1, 4.2
 */
function testAgentProtocolDefinition() {
    console.log('\n=== Testing Agent Protocol Definition Content ===');
    
    // Test 1: Check if Agent Protocol section exists
    const agentProtocolSection = document.getElementById('agent-to-agent-protocol');
    addAgentProtocolTestResult('definition', 'Agent Protocol section exists', !!agentProtocolSection);
    
    if (!agentProtocolSection) {
        addAgentProtocolTestResult('definition', 'Cannot proceed without section', false, 'Section not found');
        return;
    }
    
    // Test 2: Check section title
    const sectionTitle = agentProtocolSection.querySelector('.section-title');
    addAgentProtocolTestResult('definition', 'Section title exists', !!sectionTitle);
    
    if (sectionTitle) {
        const titleText = sectionTitle.textContent.trim();
        addAgentProtocolTestResult('definition', 'Title contains "Agent-to-Agent Protocol"', 
            titleText.includes('Agent-to-Agent Protocol'), `Title: "${titleText}"`);
    }
    
    // Test 3: Check section subtitle
    const sectionSubtitle = agentProtocolSection.querySelector('.section-subtitle');
    addAgentProtocolTestResult('definition', 'Section subtitle exists', !!sectionSubtitle);
    
    if (sectionSubtitle) {
        const subtitleText = sectionSubtitle.textContent.toLowerCase();
        const hasKeyTerms = subtitleText.includes('communication') && 
                           subtitleText.includes('protocol') &&
                           (subtitleText.includes('agent') || subtitleText.includes('collaborate'));
        addAgentProtocolTestResult('definition', 'Subtitle mentions key concepts', hasKeyTerms);
    }
    
    // Test 4: Check definition card
    const definitionCard = agentProtocolSection.querySelector('.definition-card');
    addAgentProtocolTestResult('definition', 'Definition card exists', !!definitionCard);
    
    if (definitionCard) {
        const cardTitle = definitionCard.querySelector('.card-title');
        addAgentProtocolTestResult('definition', 'Definition card has title', !!cardTitle);
        
        const cardDescription = definitionCard.querySelector('.card-description');
        addAgentProtocolTestResult('definition', 'Definition card has description', !!cardDescription);
        
        if (cardDescription) {
            const descText = cardDescription.textContent.toLowerCase();
            const hasDefinitionTerms = descText.includes('agent') && 
                                     descText.includes('communication') &&
                                     descText.includes('protocol');
            addAgentProtocolTestResult('definition', 'Description contains definition terms', hasDefinitionTerms);
        }
    }
    
    // Test 5: Check communication mechanisms
    const characteristicsList = agentProtocolSection.querySelector('.characteristics-list');
    addAgentProtocolTestResult('definition', 'Communication mechanisms list exists', !!characteristicsList);
    
    if (characteristicsList) {
        const listItems = characteristicsList.querySelectorAll('.characteristic-item');
        addAgentProtocolTestResult('definition', 'Has multiple communication mechanisms', 
            listItems.length >= 4, `Found ${listItems.length} mechanisms`);
        
        const listText = characteristicsList.textContent.toLowerCase();
        addAgentProtocolTestResult('definition', 'Mentions message passing', listText.includes('message'));
        addAgentProtocolTestResult('definition', 'Mentions event broadcasting', listText.includes('event'));
        addAgentProtocolTestResult('definition', 'Mentions task delegation', listText.includes('task') || listText.includes('delegation'));
        addAgentProtocolTestResult('definition', 'Mentions resource sharing', listText.includes('resource'));
    }
}

/**
 * Test architecture examples and diagrams
 * Validates Requirements 4.3, 4.4, 4.5
 */
function testAgentProtocolArchitecture() {
    console.log('\n=== Testing Agent Protocol Architecture Examples ===');
    
    const agentProtocolSection = document.getElementById('agent-to-agent-protocol');
    if (!agentProtocolSection) {
        addAgentProtocolTestResult('architecture', 'Cannot test without section', false);
        return;
    }
    
    // Test 1: Check protocol architecture diagram
    const architectureCard = agentProtocolSection.querySelector('.architecture-card');
    addAgentProtocolTestResult('architecture', 'Protocol architecture card exists', !!architectureCard);
    
    const architectureDiagram = agentProtocolSection.querySelector('.protocol-architecture-diagram');
    addAgentProtocolTestResult('architecture', 'Protocol architecture diagram exists', !!architectureDiagram);
    
    if (architectureDiagram) {
        const protocolLayers = architectureDiagram.querySelectorAll('.protocol-layer');
        addAgentProtocolTestResult('architecture', 'Protocol layers exist', 
            protocolLayers.length >= 4, `Found ${protocolLayers.length} layers`);
        
        const layerText = architectureDiagram.textContent.toLowerCase();
        addAgentProtocolTestResult('architecture', 'Contains Transport Layer', layerText.includes('transport'));
        addAgentProtocolTestResult('architecture', 'Contains Message Layer', layerText.includes('message'));
        addAgentProtocolTestResult('architecture', 'Contains Coordination Layer', layerText.includes('coordination'));
        addAgentProtocolTestResult('architecture', 'Contains Application Layer', layerText.includes('application'));
    }
    
    // Test 2: Check collaboration patterns
    const collaborationSection = agentProtocolSection.querySelector('.collaboration-section');
    addAgentProtocolTestResult('architecture', 'Collaboration patterns section exists', !!collaborationSection);
    
    const patternCards = agentProtocolSection.querySelectorAll('.pattern-card');
    addAgentProtocolTestResult('architecture', 'Collaboration pattern cards exist', 
        patternCards.length >= 3, `Found ${patternCards.length} patterns`);
    
    if (patternCards.length > 0) {
        const patternsText = Array.from(patternCards).map(card => card.textContent.toLowerCase()).join(' ');
        addAgentProtocolTestResult('architecture', 'Contains Hierarchical pattern', patternsText.includes('hierarchical'));
        addAgentProtocolTestResult('architecture', 'Contains Peer-to-Peer pattern', patternsText.includes('peer-to-peer'));
        addAgentProtocolTestResult('architecture', 'Contains Pipeline pattern', patternsText.includes('pipeline'));
    }
    
    // Test 3: Check protocol standards
    const standardsSection = agentProtocolSection.querySelector('.protocol-standards-section');
    addAgentProtocolTestResult('architecture', 'Protocol standards section exists', !!standardsSection);
    
    const standardCards = agentProtocolSection.querySelectorAll('.standard-card');
    addAgentProtocolTestResult('architecture', 'Protocol standard cards exist', 
        standardCards.length >= 4, `Found ${standardCards.length} standards`);
    
    // Test 4: Check code examples
    const codeExamples = agentProtocolSection.querySelectorAll('.code-example');
    addAgentProtocolTestResult('architecture', 'Code examples exist', 
        codeExamples.length >= 4, `Found ${codeExamples.length} examples`);
    
    // Test 5: Check architecture examples
    const examplesSection = agentProtocolSection.querySelector('.architecture-examples-section');
    addAgentProtocolTestResult('architecture', 'Architecture examples section exists', !!examplesSection);
    
    const exampleCards = agentProtocolSection.querySelectorAll('.example-card');
    addAgentProtocolTestResult('architecture', 'Architecture example cards exist', 
        exampleCards.length >= 3, `Found ${exampleCards.length} examples`);
    
    // Test 6: Check collaboration benefits
    const benefitsSection = agentProtocolSection.querySelector('.collaboration-benefits-section');
    addAgentProtocolTestResult('architecture', 'Collaboration benefits section exists', !!benefitsSection);
    
    const benefitCategories = agentProtocolSection.querySelectorAll('.benefit-category');
    addAgentProtocolTestResult('architecture', 'Benefit categories exist', 
        benefitCategories.length >= 3, `Found ${benefitCategories.length} categories`);
    
    // Test 7: Check call-to-action
    const ctaSection = agentProtocolSection.querySelector('.section-cta');
    addAgentProtocolTestResult('architecture', 'Call-to-action section exists', !!ctaSection);
}

/**
 * Generate comprehensive test report
 */
function generateAgentProtocolTestReport() {
    console.log('\n=== Agent Protocol Content Test Report ===');
    
    let totalTests = 0;
    let passedTests = 0;
    let failedTests = 0;
    
    // Count all tests
    Object.values(agentProtocolTestResults).forEach(category => {
        category.forEach(test => {
            totalTests++;
            if (test.passed) {
                passedTests++;
            } else {
                failedTests++;
            }
        });
    });
    
    console.log(`Total Tests: ${totalTests}`);
    console.log(`Passed: ${passedTests}`);
    console.log(`Failed: ${failedTests}`);
    
    if (totalTests > 0) {
        const passRate = ((passedTests / totalTests) * 100).toFixed(1);
        console.log(`Pass Rate: ${passRate}%`);
    }
    
    // Show failed tests
    if (failedTests > 0) {
        console.log('\nFailed Tests:');
        Object.entries(agentProtocolTestResults).forEach(([category, tests]) => {
            tests.filter(test => !test.passed).forEach(test => {
                console.log(`  [${category.toUpperCase()}] ${test.test}: ${test.message}`);
            });
        });
    }
    
    return {
        total: totalTests,
        passed: passedTests,
        failed: failedTests,
        passRate: totalTests > 0 ? ((passedTests / totalTests) * 100).toFixed(1) : 0
    };
}

/**
 * Main validation function for Agent Protocol content
 * Tests both definition content and architecture examples
 */
function validateAgentProtocolContent() {
    console.log('Agent Protocol Content Unit Tests');
    console.log('=================================');
    console.log('Testing definition and explanation content');
    console.log('Testing architecture example rendering');
    console.log('Requirements: 4.1, 4.2, 4.3, 4.4, 4.5\n');
    
    // Run all tests
    testAgentProtocolDefinition();
    testAgentProtocolArchitecture();
    
    // Generate report
    const report = generateAgentProtocolTestReport();
    
    // Return results for external use
    return report;
}

// Auto-run tests when DOM is loaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', validateAgentProtocolContent);
} else {
    // DOM already loaded, run tests immediately
    setTimeout(validateAgentProtocolContent, 100);
}