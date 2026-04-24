---
name: multi-brand-design-system
description: >
  Use this when building UI components, layouts, tokens or reusable patterns
  within this multi-brand design system. Applies to both Figma and code.
---

# Design System — Multi-Brand UI

## System Thinking
This design system is built to scale across multiple brands while maintaining a shared structure.

The goal is not to design screens, but to create reusable systems that adapt across contexts.

---

## Core Principles
- Use design tokens for all visual decisions (color, spacing, radius, typography)
- Avoid hardcoded values in both Figma and code
- Prioritize scalability over visual perfection
- Design for change (content, layout, brand, state)
- Follow an 8px spacing system

---

## Tokens (Single Source of Truth)
Tokens define the system and must be consistent across Figma and code.

### Required token structure:
- color.primary
- color.surface
- color.text
- color.border
- radius.button
- spacing.scale

Tokens must:
- be semantic (not descriptive like "blue-500")
- support multiple brands (theme switching)
- match implementation in CSS variables

---

## Multi-Brand Architecture
The system supports multiple brands using shared structure and different values.

Each brand must:
- use the same component structure
- change only through tokens
- not require component duplication

---

## Figma Guidelines
- Use Auto Layout for all components
- Build nested structures (container → content → elements)
- Use Hug / Fill correctly:
  - Hug = content driven
  - Fill = container driven
- Avoid fixed sizes unless necessary
- Create variables for all tokens
- Always design component states:
  - default
  - hover
  - active
  - disabled

---

## Component System
Components must behave, not just look correct.

Each component should:
- support multiple sizes
- support different states
- allow optional elements (icons, labels)
- adapt to content changes
- work across all brands

Avoid:
- one-off components
- duplicated variants per brand

---

## Code Guidelines
- Use Tailwind CSS with semantic token classes
- Connect UI to tokens via CSS variables
- Avoid inline styles
- Avoid arbitrary values unless justified
- Keep components modular and reusable

---

## Naming System
- Components: PascalCase (Button, Card, Input)
- Files: kebab-case (button.tsx)
- Tokens: semantic naming (primary, surface, text, border)

---

## Required Components
- Button
- Card
- Input

Each must:
- support variants (primary, secondary, etc.)
- include interaction states
- reflect token usage

---

## Deliverables
- Figma design system with variables and components
- Multi-brand implementation using tokens
- GitHub repository with structured components
- Visual and functional consistency across brands
