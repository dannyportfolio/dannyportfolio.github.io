# Spec Delta

## ADDED Requirements

### Requirement: Long-Form Reading Progress and Active TOC Tracking

The system SHALL display a reading progress indicator and highlight the active section in the sticky Table of Contents on `/blog/[slug]/` and `/engineering/[slug]/`, respecting `prefers-reduced-motion`.

#### Scenario: Scrolling Through an Article

- **WHEN** a visitor scrolls through a blog post or engineering note
- **THEN** the reading progress bar reflects scroll depth and the corresponding section link in the Table of Contents becomes active

### Requirement: Code Snippet Copy Controls

The system SHALL provide a copy-to-clipboard button on rendered code blocks within blog articles and engineering notes with clear visual and accessible confirmation feedback.

#### Scenario: Copying a Code Block

- **WHEN** a visitor clicks the copy button on a code snippet header
- **THEN** the snippet text is copied to the clipboard and the button briefly displays a copied confirmation state

### Requirement: Technical Content Cross-Linking

The system SHALL link related projects, engineering notes, and blog posts on detail pages using verified topic and domain relationships.

#### Scenario: Discovering Related Systems and Reading

- **WHEN** a visitor finishes reading a blog post, engineering note, or case study with related technical items
- **THEN** clickable cards or links navigate directly to the connected system briefs and companion articles

### Requirement: Static RSS 2.0 Feed Generation

The system SHALL generate a valid static RSS 2.0 XML feed at `/feed.xml` during `next build` (`output: "export"`) containing published blog articles and engineering notes, and expose feed discovery in document metadata.

#### Scenario: Validating Static RSS Export

- **WHEN** the production static site is built
- **THEN** `out/feed.xml` exists as valid RSS 2.0 XML containing absolute `https://dannyportfolio.github.io` URLs, titles, descriptions, and publication dates
