# AI Tech Landing Page - Copilot Instructions

## Project Overview
This is a dual-implementation landing page project educating about AI technologies. The primary implementation uses vanilla HTML/CSS/JavaScript, with a secondary React/TypeScript implementation using Vite and Tailwind CSS.

## Architecture
- **Vanilla Implementation** (main): Class-based JavaScript architecture with `App`, `Navigation`, and utility modules in `scripts/`
- **React Implementation** (alternative): Component-based with hooks, constants, and utilities in `src/`
- **Shared Constants**: Section IDs and navigation items defined in both `scripts/utils.js` and `src/constants/index.ts`
- **Styling**: CSS variables in `styles/main.css` for vanilla; Tailwind with custom theme in `tailwind.config.js` for React

## Key Patterns
- **Scroll Spy Navigation**: Uses Intersection Observer API for active section tracking (see `scripts/navigation.js`)
- **Smooth Scrolling**: Custom easing functions in `scripts/utils.js` with configurable duration and offset
- **Mobile-First Responsive**: CSS Grid/Flexbox with breakpoints; Tailwind utilities for React
- **Accessibility**: ARIA labels, keyboard navigation, screen reader announcements
- **Performance**: Throttled scroll handlers, lazy loading considerations

## Developer Workflows
- **Vanilla Development**: Edit HTML in `index.html`, styles in `styles/`, scripts in `scripts/`; open directly in browser
- **React Development**: `npm run dev` starts Vite dev server on port 3000; `npm run build` for production
- **Linting/Formatting**: `npm run lint` and `npm run format` for code quality
- **Testing**: Property-based testing planned with Fast-check for universal behaviors

## Conventions
- **Documentation**: Every file must have header comment explaining purpose, functionality, dependencies (see `.kiro/steering/Coding Standard.md`)
- **Naming**: CamelCase for JS classes/functions; kebab-case for CSS classes; PascalCase for React components
- **Section IDs**: Consistent across implementations using `SECTION_IDS` constants (hero, ai-agents, mcp, etc.)
- **Color System**: Primary blue scale and secondary gray scale defined as CSS variables and Tailwind colors
- **Typography**: Inter for sans-serif, JetBrains Mono for monospace

## Integration Points
- **Build System**: Vite config in `vite.config.ts` with React plugin and custom server settings
- **PostCSS**: Configured in `postcss.config.js` for Tailwind processing
- **Kiro Automation**: Specs in `.kiro/specs/`, coding standards in `.kiro/steering/`

## Examples
- Navigation setup: `new Navigation()` in `scripts/main.js`
- Section routing: `Utils.scrollToSection(id)` with easing
- React component: `<Header activeSection={activeSection} onSectionClick={scrollToSection} />`
- CSS variables: `var(--color-primary-500)` for consistent theming

Reference: `README.md` for full project details, `.kiro/specs/ai-tech-landing-page/tasks.md` for implementation plan.</content>
<parameter name="filePath">c:\Users\faizaz\Desktop\Kiro Landing Page\.github\copilot-instructions.md