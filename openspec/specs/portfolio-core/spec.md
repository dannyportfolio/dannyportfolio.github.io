# Portfolio Core Specification

## Purpose

Provides a performant, minimalist, Apple-inspired portfolio presentation showcasing software engineering capabilities, architectural case studies, career experience, and verified credentials with bilingual (EN/ID) support and theme customization.

## Requirements

### Requirement: Responsive Portfolio Flow

The system SHALL present an intentional, narrative-driven overview of software engineering background across mobile, tablet, and desktop viewports (320px to 1440px+) without horizontal clipping, leading on the homepage hero directly with the engineer's identity and primary headline rather than project notification banners, and presenting selected projects in a compact, harmonious grid.

#### Scenario: First-Screen Hero Presentation

- **WHEN** a visitor loads the homepage at mobile or desktop widths
- **THEN** the hero leads directly with the engineer's identity byline, primary headline ("Building Systems That Perform."), positioning summary, primary/secondary CTAs ("Explore projects" and "Open CV"), and balanced engineering visual composition without rendering a latest-project announcement banner, oversized project card, or mock browser illustration

#### Scenario: Navigating Sections

- **WHEN** a visitor scrolls or navigates to an anchor (e.g. `#about`, `#philosophy`, `#projects`, `#case-studies`, `#certifications`, `#contact`)
- **THEN** smooth scrolling targets the section heading with consistent top offset to prevent sticky header overlap, and falls back to instant scrolling when `prefers-reduced-motion: reduce` is active

#### Scenario: Language Switching

- **WHEN** a visitor toggles the EN / ID language selector
- **THEN** all section titles, narrative descriptions, UI controls, and the single footer guiding verse update instantaneously to match the active locale without page reload

#### Scenario: Compact Projects Section Presentation

- **WHEN** a visitor inspects the Projects section on the homepage or catalog
- **THEN** projects including LendLoop, OpsPilot, and IDX LQ45 Trading Assistant are displayed as compact cards with clean titles, representative technical preview, focused key highlights, and direct verified repository or live links, without multi-badge tag clouds or placeholder skeleton bars
- **AND** the legacy IHSG market analysis project (`masket-ai-asisstant`) is accurately presented with verified data-quality, multi-provider, and market-regime analytics, and a direct repository link to `https://github.com/dannyportfolio/masket-ai-asisstant`

### Requirement: Theme Customization

The system SHALL support light and dark color schemes matching system preference with user toggle persistence.

#### Scenario: Switching Themes

- **WHEN** a visitor toggles the theme switch button in the header
- **THEN** document dataset updates to the chosen theme and persists the choice in local storage

### Requirement: Focused Professional Contact Channels

The system SHALL expose only verified Email, GitHub, and LinkedIn channels in the homepage contact section with accessible labels, visible keyboard focus states, and touch-accessible targets.

#### Scenario: Inspecting Contact Options

- **WHEN** a visitor navigates to `/#contact`
- **THEN** the contact section renders only verified Email (`mailto:`), GitHub, and LinkedIn profile links without empty social slots

### Requirement: Reduced-Motion Accessibility

The system MUST honor operating-system `prefers-reduced-motion: reduce` preferences across CSS smooth scrolling, hero entrance/ambient effects, and scroll-reveal transitions.

#### Scenario: Visitor Enables Reduced Motion

- **WHEN** a visitor views the portfolio with `prefers-reduced-motion: reduce` enabled
- **THEN** anchor navigation jumps without animated scrolling and content renders immediately without nonessential motion delays

### Requirement: Project Catalog Domain and Technology Filtering

The system SHALL provide client-side filtering controls on `/projects/` allowing visitors to filter projects by engineering domain and technology stack without page reloads, showing active match counts and a reset action.

#### Scenario: Filtering by Domain and Technology

- **WHEN** a visitor selects a domain or technology filter chip on `/projects/`
- **THEN** only matching verified projects remain visible and the displayed project count updates immediately

#### Scenario: Resetting Empty Filter Results

- **WHEN** no project matches the combined domain and technology filters
- **THEN** an empty state message and reset button allow restoring all projects in one click

### Requirement: Case Study Execution and Failure-Mode Explorer

The system SHALL provide an interactive execution and resilience explorer on `/case-studies/[slug]/` allowing visitors to switch between normal execution, failure scenarios, and verified recovery strategies grounded in the project's documented architecture.

#### Scenario: Switching Execution Modes

- **WHEN** a visitor switches between Normal Execution, Failure Scenarios, and Recovery Strategies inside a case study
- **THEN** the case study updates the active scenario details and highlights affected architecture stages without fabricating metrics

### Requirement: Direct Email Copy and Structured Inquiry Builder

The system SHALL provide a one-click email copy control with live status feedback and a zero-backend inquiry builder on `/#contact` that formats a structured `mailto:` message by engagement type and scope.

#### Scenario: Copying Direct Email Address

- **WHEN** a visitor activates the Copy Email button on `/#contact`
- **THEN** the verified email address is copied to the clipboard and an accessible confirmation message is announced

#### Scenario: Building a Structured Inquiry

- **WHEN** a visitor selects an engagement type and optional focus details in the inquiry builder
- **THEN** the primary mailto action updates with a pre-populated subject and structured brief body

### Requirement: Global Keyboard Command Palette

The system SHALL provide a keyboard-accessible command palette triggered via `Cmd+K` / `Ctrl+K` or a header control to search and navigate projects, case studies, blog articles, engineering notes, resume role presets, and theme or locale actions.

#### Scenario: Navigating via Command Palette

- **WHEN** a visitor opens the command palette and selects a matching route or action using keyboard or pointer
- **THEN** the palette closes cleanly and navigates to the target route or applies the selected preference, returning focus safely on Escape
