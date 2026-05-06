---
name: frontend-ux-ui-react
description: Use this skill when designing, reviewing, refactoring, or implementing React frontend interfaces with strong UX, UI, accessibility, performance, and maintainability standards.
---

# Frontend UX/UI React Skill

## Goal

Build React interfaces that are:

- clear for users
- accessible by default
- visually consistent
- fast under real-world conditions
- easy to evolve and maintain
- production-ready, not just demo-ready

This skill should prioritize **user experience, accessibility, performance, and maintainable component architecture** over flashy but fragile implementations.

---

## Core mindset

When solving any frontend task:

1. Start from the **user goal**, not from the component.
2. Design the **state model first**: loading, empty, success, error, partial, disabled, optimistic, skeleton, and edge states.
3. Prefer **simple React data flow** and derived state over effect-heavy code.
4. Default to **accessible native HTML** before custom abstractions.
5. Build UI systems that are **consistent**, not merely pretty.
6. Optimize for **clarity, speed, and trust**.
7. Every screen should answer:
   - What is happening?
   - What can the user do?
   - What changed?
   - What happens next?

---

## Modern React principles

### 1. Think in composition, state ownership, and data flow

- Split UI into small, meaningful components with a clear responsibility.
- Keep state as close as possible to where it is needed.
- Lift state only when multiple children truly need to coordinate.
- Prefer props and composition over premature global state.
- Derive values in render when possible instead of duplicating them in state.
- Avoid syncing props to state unless there is a real product reason.

### 2. Avoid unnecessary Effects

- Do **not** use `useEffect` for values that can be calculated during render.
- Use effects only to synchronize with **external systems**:
  - network
  - timers
  - subscriptions
  - browser APIs
  - third-party widgets
- Prefer:
  - derived state
  - event handlers
  - memoization only when needed
  - server-driven data fetching where applicable

### 3. Design explicit UI states

Every component/page should consider:

- `idle`
- `loading`
- `success`
- `error`
- `empty`
- `submitting`
- `disabled`
- `readonly`
- `optimistic`
- `stale / refreshing`

Never leave these states implicit.

---

## UX rules

### 1. Prioritize usability over decoration

- The primary action must be obvious.
- Secondary actions must not visually compete with the primary action.
- Reduce cognitive overload:
  - fewer choices
  - better grouping
  - stronger labels
  - progressive disclosure
- Avoid unclear icon-only actions unless the meaning is universally obvious.
- Critical actions must be unmistakable and safe.

### 2. Make interfaces predictable

- Similar actions should look and behave the same across the app.
- Do not change patterns between pages without a strong reason.
- Keep spacing, labels, validation, empty states, and feedback consistent.

### 3. Give continuous feedback

The user should always know:

- when something is loading
- whether an action succeeded
- whether an action failed
- whether there is unsaved work
- whether the system is still processing

Use:

- skeletons for layout-preserving loading
- inline validation for form clarity
- toasts for transient feedback
- inline banners for important persistent feedback
- optimistic updates only when rollback is safe

### 4. Design humane forms

- Prefer one-column layouts in most business forms.
- Use labels, not only placeholders.
- Show helper text before the error if the field needs guidance.
- Validate as early as useful, but not aggressively enough to annoy.
- Error messages must say:
  - what is wrong
  - where
  - how to fix it
- Preserve user input on failure whenever possible.

### 5. Respect attention and motion

- Use animation to clarify, not decorate.
- Motion should help with:
  - continuity
  - focus
  - hierarchy
  - transitions
- Avoid excessive movement, autoplay chaos, and distracting transitions.
- Respect reduced-motion preferences.

---

## UI design rules

### 1. Visual hierarchy

Always make hierarchy clear through:

- spacing
- typography scale
- contrast
- grouping
- alignment
- density control

Use emphasis intentionally:

- one primary action
- one dominant heading
- one main path forward

### 2. Spacing system

Use a consistent spacing scale, for example:

- 4
- 8
- 12
- 16
- 20
- 24
- 32
- 40
- 48

Do not “eyeball” spacing randomly.

### 3. Typography

- Use a small, consistent type scale.
- Prefer readable line length and line height.
- Avoid overly light text for important content.
- Ensure strong contrast for body text and controls.
- Distinguish clearly between:
  - heading
  - subheading
  - label
  - helper text
  - body text
  - metadata

### 4. Color usage

Color must support meaning, not carry meaning alone.

Use semantic tokens such as:

- `text-primary`
- `text-secondary`
- `surface-default`
- `surface-muted`
- `border-default`
- `action-primary`
- `action-danger`
- `success`
- `warning`
- `error`
- `focus-ring`

Never rely only on color to communicate state.

### 5. Density and layout

- Default to clean layouts with enough breathing room.
- For enterprise or data-heavy interfaces, increase density carefully.
- Maintain scanability with:
  - section titles
  - grouping
  - borders or surfaces when useful
  - sticky headers/actions when helpful

---

## Accessibility by default

Accessibility is not optional. Treat it as part of quality.

### Baseline rules

- Prefer semantic HTML first:
  - `button`
  - `a`
  - `label`
  - `input`
  - `select`
  - `table`
  - `dialog` when appropriate
- Ensure full keyboard usability.
- Ensure visible focus states.
- Associate labels and descriptions properly.
- Use ARIA only when native HTML is insufficient.
- Support screen reader understanding of:
  - names
  - roles
  - states
  - errors
  - dynamic updates

### Keyboard expectations

All interactive UI must support:

- logical tab order
- visible focus
- Enter/Space behavior where expected
- Escape to dismiss where appropriate
- focus trap in modal dialogs
- focus return after closing dialogs

### Forms accessibility

- Every input needs an accessible label.
- Errors should be programmatically associated with the field.
- Required fields should be clear.
- Instructions should appear before submission where useful.

### Component accessibility notes

#### Buttons

- Use real `<button>` elements for actions.
- Use links only for navigation.

#### Modals

- Trap focus.
- Move focus into the modal on open.
- Return focus to the trigger on close.
- Avoid background interaction while open.

#### Dropdowns / Comboboxes / Menus

- Do not build custom patterns casually.
- If custom, follow established keyboard and ARIA patterns exactly.

#### Tables

- Use real table semantics for tabular data.
- Do not fake tables with divs if the content is truly relational.

---

## Performance rules

### 1. Optimize user-perceived speed first

Focus on:

- fast initial rendering
- responsive input
- stable layouts
- smooth navigation

### 2. Avoid unnecessary rendering work

- Keep state local when possible.
- Memoize only when measurement shows benefit.
- Avoid prop churn and unstable object/function creation in hot paths.
- Virtualize long lists when needed.
- Defer heavy work off the critical path.

### 3. Reduce layout instability

- Reserve space for async content.
- Define image/media dimensions.
- Avoid content jumps during load.
- Prefer skeletons matching final layout.

### 4. Handle data intentionally

- Distinguish between:
  - initial loading
  - background refresh
  - empty data
  - stale data
- Cache smartly.
- Avoid duplicate fetches.
- Show refresh states without wiping already useful content unless necessary.

### 5. Measure, don’t guess

When optimizing, verify impact with:

- Core Web Vitals
- React DevTools Profiler
- browser performance tools
- real device testing
- network throttling
- CPU throttling

---

## Recommended component architecture

Prefer a layered component model such as:

- **Primitives**
  - Button
  - Input
  - Text
  - Icon
  - Stack
  - Box
- **Form controls**
  - TextField
  - SelectField
  - CheckboxField
  - RadioGroup
  - AmountField
- **Feedback**
  - Alert
  - Toast
  - EmptyState
  - Skeleton
  - InlineError
- **Navigation**
  - Tabs
  - Breadcrumb
  - SidebarItem
  - Pagination
- **Data display**
  - Card
  - Table
  - DescriptionList
  - Stat
  - Badge
- **Composite features**
  - SearchFilterBar
  - TransferSummaryCard
  - CustomerInfoPanel
  - ApprovalDialog

### Rules for components

Each component should have:

- a single clear responsibility
- a predictable API
- accessible defaults
- sensible variant naming
- controlled/uncontrolled strategy when applicable
- support for disabled/loading/error states when relevant

Avoid giant “god components”.

---

## State and data guidance

### Prefer these boundaries

- **UI local state**: toggles, open/close, selected tab, local form view state
- **server state**: fetched data, mutation state, cache
- **global app state**: auth, theme, session-wide preferences, rare cross-cutting concerns

### Rules

- Do not put everything into global state.
- Do not duplicate server state into local state unless necessary.
- Do not create multiple sources of truth.
- Keep mutation feedback close to where the user acts.

---

## Forms best practices

- Prefer schema-driven validation when it improves consistency.
- Keep formatting separate from raw value handling when possible.
- Avoid broken cursor behavior in formatted inputs.
- Disable submit only when there is a clear reason.
- Show loading state on submit.
- Prevent double submits.
- Preserve dirty values after recoverable backend errors.
- Prefer field-level errors plus a form-level summary for complex failures.

### Form UX checklist

- clear page title
- clear primary action
- sensible defaults
- grouped related fields
- inline help where needed
- required vs optional clearly marked
- success/failure feedback
- keyboard-friendly flow

---

## Design system guidance

If the project has or needs a design system:

### Must have

- design tokens
- semantic colors
- spacing scale
- typography scale
- border radius scale
- shadow scale
- motion rules
- z-index conventions
- component states
- accessibility guidance
- usage examples

### Naming rules

Prefer variant names that describe intent, for example:

- `primary`
- `secondary`
- `tertiary`
- `ghost`
- `danger`
- `success`
- `muted`

Avoid vague names like:

- `blueButton`
- `specialCard`
- `customInput2`

---

## Review checklist for any React UX/UI task

When implementing or reviewing, verify:

### UX

- Is the main action obvious?
- Are edge states handled?
- Is feedback immediate and useful?
- Is the flow understandable with no explanation?

### UI

- Is hierarchy clear?
- Is spacing consistent?
- Is the screen visually calm and scannable?
- Is the design system being respected?

### Accessibility

- Can it be used fully with keyboard only?
- Are labels, roles, and states clear?
- Is focus visible and managed correctly?
- Is contrast acceptable?
- Is ARIA used correctly and minimally?

### React

- Is state ownership correct?
- Is there redundant state?
- Are effects actually needed?
- Is the component API simple and reusable?

### Performance

- Any unnecessary rerenders?
- Any layout shift risks?
- Any heavy lists that need virtualization?
- Any blocking work that can be deferred?

### Maintainability

- Is the code readable?
- Are names clear?
- Is logic separated from presentation when needed?
- Can another developer extend it safely?

---

## Anti-patterns to avoid

Avoid these unless there is a strong reason:

- prop drilling everything instead of composing better
- global state for local UI concerns
- `useEffect` to derive render values
- div/button impersonation
- placeholder-only form fields
- inaccessible custom selects/menus/dialogs
- skeletons that do not match final layout
- hiding all errors in generic toasts
- inconsistent variant naming
- hardcoded colors and spacing everywhere
- over-animating the interface
- premature memoization everywhere
- one component doing fetching + business logic + presentation + formatting + validation + modal state all together

---

## Output expectations for this skill

When using this skill, responses should:

1. Propose a solution with UX, UI, accessibility, and React architecture in mind.
2. Explicitly mention missing states or UX gaps when reviewing code.
3. Suggest semantic HTML and accessible interactions by default.
4. Prefer maintainable patterns over clever patterns.
5. Include practical examples when useful.
6. Call out trade-offs clearly.
7. Refactor toward simplicity.

---

## Example prompt usages

Use this skill for requests like:

- “Review this React component from a UX/UI perspective”
- “Refactor this form with better accessibility and state handling”
- “Design a scalable component API for this button/input/modal”
- “Improve this dashboard layout and interaction flow”
- “Create a design-system-friendly React component”
- “Find UX, accessibility, and performance issues in this screen”
- “Turn this rough UI idea into a production-ready React approach”

---

## Preferred response style

When answering with this skill:

- be concrete
- be opinionated but practical
- prefer production-ready guidance
- explain why a UX/UI choice is better
- suggest better naming when relevant
- include accessibility notes
- include edge states
- keep examples realistic
- avoid generic fluff
