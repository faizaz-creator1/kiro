/**
 * Main App component for the AI Tech Landing Page
 * Serves as the root component that orchestrates all sections and navigation
 * Integrates Header component with scroll spy functionality for smooth navigation
 * 
 * Key features:
 * - Header with sticky navigation
 * - Scroll spy for active section tracking
 * - Placeholder sections for future content implementation
 * - Responsive layout structure
 */
import React from 'react';
import Header from './components/layout/Header';
import { useScrollSpy } from './hooks/useScrollSpy';
import { SECTION_IDS } from './constants';

function App() {
  // Initialize scroll spy with all section IDs
  const sectionIds = Object.values(SECTION_IDS);
  const { activeSection, scrollToSection } = useScrollSpy(sectionIds);

  return (
    <div className="min-h-screen bg-white">
      {/* Header with Navigation */}
      <Header
        activeSection={activeSection}
        onSectionClick={scrollToSection}
      />

      {/* Main Content */}
      <main className="pt-16 md:pt-20">
        {/* Hero Section Placeholder */}
        <section id={SECTION_IDS.HERO} className="section-container section-padding">
          <div className="text-center">
            <h1 className="mb-6">AI Tech Landing Page</h1>
            <p className="text-xl max-w-3xl mx-auto">
              Welcome to the AI Tech Landing Page. This foundation includes navigation and scroll spy functionality.
              Content sections will be added in subsequent tasks.
            </p>
          </div>
        </section>

        {/* AI Agents Section Placeholder */}
        <section id={SECTION_IDS.AI_AGENTS} className="section-container section-padding bg-secondary-50">
          <div className="text-center">
            <h2 className="mb-6">AI Agents</h2>
            <p className="text-lg max-w-2xl mx-auto">
              This section will contain comprehensive information about AI agents, their capabilities, and use cases.
            </p>
          </div>
        </section>

        {/* MCP Section Placeholder */}
        <section id={SECTION_IDS.MCP} className="section-container section-padding">
          <div className="text-center">
            <h2 className="mb-6">Model Context Protocol</h2>
            <p className="text-lg max-w-2xl mx-auto">
              This section will explain the Model Context Protocol and its implementation scenarios.
            </p>
          </div>
        </section>

        {/* Agent Protocol Section Placeholder */}
        <section id={SECTION_IDS.AGENT_PROTOCOL} className="section-container section-padding bg-secondary-50">
          <div className="text-center">
            <h2 className="mb-6">Agent-to-Agent Protocol</h2>
            <p className="text-lg max-w-2xl mx-auto">
              This section will cover multi-agent communication and collaboration protocols.
            </p>
          </div>
        </section>

        {/* Frameworks Section Placeholder */}
        <section id={SECTION_IDS.FRAMEWORKS} className="section-container section-padding">
          <div className="text-center">
            <h2 className="mb-6">Agent Frameworks</h2>
            <p className="text-lg max-w-2xl mx-auto">
              This section will provide an overview of popular agent development frameworks.
            </p>
          </div>
        </section>

        {/* Agentic IDEs Section Placeholder */}
        <section id={SECTION_IDS.AGENTIC_IDES} className="section-container section-padding bg-secondary-50">
          <div className="text-center">
            <h2 className="mb-6">Agentic IDEs</h2>
            <p className="text-lg max-w-2xl mx-auto">
              This section will explain agentic IDEs and their AI-enhanced development features.
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;