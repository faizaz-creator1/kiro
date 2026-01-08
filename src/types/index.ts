/**
 * Type definitions for the AI Tech Landing Page project
 * Contains interfaces and types used throughout the application
 */

// Navigation types
export interface NavigationItem {
  id: string;
  label: string;
  href: string;
}

export interface NavigationState {
  activeSection: string;
  isMenuOpen: boolean;
  scrollPosition: number;
}

// Content section types
export interface ContentSectionProps {
  id: string;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}

export interface SectionContent {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  keyPoints: string[];
  codeExample?: CodeExample;
  resources: Resource[];
  visualElements: VisualElement[];
}

// Code example types
export interface CodeExample {
  language: string;
  code: string;
  description: string;
}

// Resource types
export interface Resource {
  title: string;
  url: string;
  type: 'documentation' | 'tutorial' | 'example' | 'tool';
}

// Visual element types
export interface VisualElement {
  type: 'diagram' | 'illustration' | 'screenshot';
  src: string;
  alt: string;
  caption?: string;
}