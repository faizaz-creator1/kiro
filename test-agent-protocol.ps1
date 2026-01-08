# Agent Protocol Content Unit Tests
# Tests definition and explanation content and architecture example rendering
# Requirements: 4.1, 4.2, 4.3, 4.4, 4.5

Write-Host "Agent Protocol Content Unit Tests" -ForegroundColor Cyan
Write-Host "=================================" -ForegroundColor Cyan
Write-Host "Testing definition and explanation content" -ForegroundColor Yellow
Write-Host "Testing architecture example rendering" -ForegroundColor Yellow
Write-Host "Requirements: 4.1, 4.2, 4.3, 4.4, 4.5" -ForegroundColor Yellow
Write-Host ""

# Test counters
$totalTests = 0
$passedTests = 0
$failedTests = 0

function Test-Content {
    param(
        [string]$TestName,
        [bool]$Condition,
        [string]$Message = ""
    )
    
    $script:totalTests++
    
    if ($Condition) {
        $script:passedTests++
        Write-Host "✓ PASS: $TestName" -ForegroundColor Green
        if ($Message) {
            Write-Host "  $Message" -ForegroundColor Gray
        }
    } else {
        $script:failedTests++
        Write-Host "✗ FAIL: $TestName" -ForegroundColor Red
        if ($Message) {
            Write-Host "  $Message" -ForegroundColor Gray
        }
    }
}

# Read the HTML file
try {
    $htmlContent = Get-Content -Path "index.html" -Raw -ErrorAction Stop
    
    Write-Host "=== Testing Agent Protocol Definition Content ===" -ForegroundColor Magenta
    
    # Test 1: Check if Agent Protocol section exists
    $hasAgentProtocolSection = $htmlContent -match 'id="agent-to-agent-protocol"'
    Test-Content "Agent Protocol section exists" $hasAgentProtocolSection
    
    # Test 2: Check section title
    $hasSectionTitle = ($htmlContent -match "Agent-to-Agent Protocol") -and ($htmlContent -match "section-title")
    Test-Content "Section title exists and contains 'Agent-to-Agent Protocol'" $hasSectionTitle
    
    # Test 3: Check definition content
    $hasDefinitionCard = ($htmlContent -match "definition-card") -and ($htmlContent -match "What is Agent-to-Agent Protocol")
    Test-Content "Definition card with explanation exists" $hasDefinitionCard
    
    # Test 4: Check communication mechanisms
    $hasCommunicationMechanisms = ($htmlContent -match "Communication Mechanisms") -and 
                                  ($htmlContent -match "Message Passing") -and
                                  ($htmlContent -match "Event Broadcasting") -and
                                  ($htmlContent -match "Task Delegation") -and
                                  ($htmlContent -match "Resource Sharing")
    Test-Content "Communication mechanisms are documented" $hasCommunicationMechanisms
    
    Write-Host ""
    Write-Host "=== Testing Architecture Examples ===" -ForegroundColor Magenta
    
    # Test 5: Check protocol architecture
    $hasProtocolArchitecture = ($htmlContent -match "Protocol Architecture") -and
                              ($htmlContent -match "protocol-architecture-diagram") -and
                              ($htmlContent -match "Transport Layer") -and
                              ($htmlContent -match "Message Layer") -and
                              ($htmlContent -match "Coordination Layer") -and
                              ($htmlContent -match "Application Layer")
    Test-Content "Protocol architecture diagram exists with all layers" $hasProtocolArchitecture
    
    # Test 6: Check collaboration patterns
    $hasCollaborationPatterns = ($htmlContent -match "Multi-Agent Collaboration Patterns") -and
                               ($htmlContent -match "Hierarchical Coordination") -and
                               ($htmlContent -match "Peer-to-Peer Collaboration") -and
                               ($htmlContent -match "Pipeline Coordination")
    Test-Content "Collaboration patterns are documented" $hasCollaborationPatterns
    
    # Test 7: Check protocol standards
    $hasProtocolStandards = ($htmlContent -match "Protocol Standards") -and
                           ($htmlContent -match "FIPA-ACL Protocol") -and
                           ($htmlContent -match "Event-Driven Messaging") -and
                           ($htmlContent -match "Contract Net Protocol") -and
                           ($htmlContent -match "Secure Agent Protocol")
    Test-Content "Protocol standards are documented" $hasProtocolStandards
    
    # Test 8: Check code examples
    $hasCodeExamples = ($htmlContent -match "code-example") -and
                      ($htmlContent -match "code-block") -and
                      ($htmlContent -match "FIPA-ACL Message") -and
                      ($htmlContent -match "Event Message")
    Test-Content "Code examples are present" $hasCodeExamples
    
    # Test 9: Check architecture examples
    $hasArchitectureExamples = ($htmlContent -match "Multi-Agent System Architectures") -and
                              ($htmlContent -match "Distributed Manufacturing System") -and
                              ($htmlContent -match "Distributed Content Delivery") -and
                              ($htmlContent -match "Collaborative AI Research")
    Test-Content "Architecture examples are documented" $hasArchitectureExamples
    
    # Test 10: Check collaboration benefits
    $hasCollaborationBenefits = ($htmlContent -match "Benefits of Multi-Agent Collaboration") -and
                               ($htmlContent -match "Performance") -and ($htmlContent -match "Efficiency") -and
                               ($htmlContent -match "Reliability") -and ($htmlContent -match "Resilience") -and
                               ($htmlContent -match "Flexibility") -and ($htmlContent -match "Adaptability") -and
                               ($htmlContent -match "Parallel Processing") -and
                               ($htmlContent -match "Fault Tolerance")
    Test-Content "Collaboration benefits are documented" $hasCollaborationBenefits
    
    Write-Host ""
    Write-Host "=== Testing Content Structure ===" -ForegroundColor Magenta
    
    # Test 11: Check visual elements
    $hasVisualElements = ($htmlContent -match "pattern-diagram") -and
                        ($htmlContent -match "architecture-flow") -and
                        ($htmlContent -match "agent-node")
    Test-Content "Visual elements and diagrams are present" $hasVisualElements
    
    # Test 12: Check call-to-action
    $hasCallToAction = ($htmlContent -match "Ready to Build Multi-Agent Systems") -and
                      ($htmlContent -match "section-cta") -and
                      ($htmlContent -match "Explore Agent Frameworks")
    Test-Content "Call-to-action section exists" $hasCallToAction
    
} catch {
    Test-Content "File reading and parsing" $false $_.Exception.Message
}

# Generate test report
Write-Host ""
Write-Host "=== Test Report ===" -ForegroundColor Cyan
Write-Host "Total Tests: $totalTests" -ForegroundColor White
Write-Host "Passed: $passedTests" -ForegroundColor Green
Write-Host "Failed: $failedTests" -ForegroundColor Red

if ($totalTests -gt 0) {
    $passRate = [math]::Round(($passedTests / $totalTests) * 100, 1)
    Write-Host "Pass Rate: $passRate%" -ForegroundColor $(if ($passRate -ge 80) { "Green" } elseif ($passRate -ge 60) { "Yellow" } else { "Red" })
} else {
    Write-Host "Pass Rate: 0%" -ForegroundColor Red
}

Write-Host ""
if ($failedTests -eq 0) {
    Write-Host "All tests passed! Agent Protocol content is properly implemented." -ForegroundColor Green
} else {
    Write-Host "Some tests failed. Please review the Agent Protocol section content." -ForegroundColor Red
}

# Exit with appropriate code
exit $(if ($failedTests -eq 0) { 0 } else { 1 })