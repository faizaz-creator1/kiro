/**
 * Constants and configuration values for the AI Tech Landing Page
 * Contains navigation items, section IDs, and other application constants
 */

// Navigation section IDs - will be used for scroll spy and navigation
export const SECTION_IDS = {
  HERO: 'hero',
  AI_AGENTS: 'ai-agents',
  MCP: 'model-context-protocol',
  AGENT_PROTOCOL: 'agent-to-agent-protocol',
  FRAMEWORKS: 'agent-frameworks',
  AGENTIC_IDES: 'agentic-ides',
} as const;

// Navigation menu items
export const NAVIGATION_ITEMS = [
  { id: SECTION_IDS.AI_AGENTS, label: 'AI Agents', href: `#${SECTION_IDS.AI_AGENTS}` },
  { id: SECTION_IDS.MCP, label: 'MCP', href: `#${SECTION_IDS.MCP}` },
  { id: SECTION_IDS.AGENT_PROTOCOL, label: 'Agent Protocol', href: `#${SECTION_IDS.AGENT_PROTOCOL}` },
  { id: SECTION_IDS.FRAMEWORKS, label: 'Frameworks', href: `#${SECTION_IDS.FRAMEWORKS}` },
  { id: SECTION_IDS.AGENTIC_IDES, label: 'Agentic IDEs', href: `#${SECTION_IDS.AGENTIC_IDES}` },
] as const;

// Scroll behavior configuration
export const SCROLL_CONFIG = {
  OFFSET: 80, // Offset for sticky header
  DURATION: 800, // Smooth scroll duration in ms
} as const;

// Breakpoints (matching Tailwind CSS defaults)
export const BREAKPOINTS = {
  SM: 640,
  MD: 768,
  LG: 1024,
  XL: 1280,
  '2XL': 1536,
} as const;