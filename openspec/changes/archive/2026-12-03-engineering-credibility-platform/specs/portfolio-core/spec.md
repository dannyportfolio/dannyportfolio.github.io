# Spec Delta

## ADDED Requirements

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
