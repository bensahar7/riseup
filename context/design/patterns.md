# Hebrew Finance App — Layout & Interaction Patterns
> Analyzed: 2026-06-03

## Layout System
### Page structure
Single-column, vertically scrolling mobile **dashboard/feed of cards**. Top-anchored chrome (status bar → app bar → period selector), then a scrollable stack: onboarding banner → cash-flow card → variable-expenses card → weekly-breakdown section.

### Grid
- Columns: 1 (single column of full-width cards). *(est.)*
- Max width: full device width, with consistent ~16px side gutters insetting every card. *(est.)*
- Vertical gutter between cards: ~20–24px. *(est.)*

### Recurring layout patterns
- **Card feed**: each concept gets its own rounded white card with a kebab menu and a bold title — a modular, reorderable-feeling dashboard.
- **Title → big number → supporting detail** hierarchy inside cards.
- **Label-above-value** stat pairs flanking a progress bar.

## Navigation
### Primary navigation
Top app bar holds utility actions (search, filter, menu, messages, AI). No bottom tab bar is visible in this crop — *primary section nav may live in the hamburger menu or below the fold (`*Not visible*`).*

### Active state treatment
*Not visible* — no selected nav item shown.

### Secondary navigation
- **Period stepper** (`< month ⌄ >`) is the key secondary nav: move between cash-flow periods, or tap the label to jump.
- The banner's leading chevron implies a **horizontal carousel** of tips/steps.

## Interaction Patterns
*Static screenshot — interactions inferred from visual affordances only.*

### Affordances visible
- Chevrons (`<`, `>`, `←`) signal navigation/expansion.
- A **dropdown caret** on the month → tappable picker.
- The **pill "ומה מצב העו״ש?"** with a chevron → inline expander / drill-down ("and what about the checking account?").
- **Kebab menus** on each card → per-card options/settings.

### Data patterns
- Dense financial data is **decomposed into digestible single-metric cards** rather than tables.
- A single headline figure per card, color-coded, with one supporting visualization (progress bar / forecast).
- Progress-bar-as-budget: spending shown against a recommended ceiling.

### Action patterns
- Primary "actions" here are **navigational/exploratory** (drill into cash flow, checking account, weekly breakdown) rather than transactional — consistent with an insights/coaching product, not a banking-transfer product.
- Engagement actions (gamified badge, onboarding steps) are layered onto the data, not separated into a different surface.

### RTL specifics
- Entire layout mirrors for Hebrew: titles and values are trailing-right aligned; "next/back" chevron semantics are mirrored; kebab menus sit at the leading-left corner.
