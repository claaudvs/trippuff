---
name: material-motion-ui
description: >
  Generate responsive and expressive UI motion systems using
  Material Design 3 easing, durations, transition patterns,
  and physics-based motion principles for React, Next.js,
  Framer Motion, Tailwind, and modern frontend applications.
tools:
  - Read
  - Edit
  - Grep
---

# Material 3 Motion UI

...
## Purpose

Use this skill to design and implement responsive, expressive, and accessible UI motion based on Material Design 3 motion principles.

This skill helps Claude generate frontend motion specs, animation tokens, component transitions, and implementation guidance using:
- Material 3 easing and duration
- Material 3 transition patterns
- Material 3 motion physics concepts

Material 3 recommends emphasized easing for most transitions, while standard easing is useful for small utility-focused animations. Material 3 also notes that its newer physics system is replacing the older easing/duration model, while M3 transitions currently still use the legacy easing and duration system. :contentReference[oaicite:0]{index=0}

---

## Core Principles

When creating motion, always prioritize:

1. **Clarity**
   - Motion should explain what changed.
   - Avoid decorative animations that do not help the user understand the UI.

2. **Responsiveness**
   - Interactions should feel fast and immediate.
   - Small UI feedback should usually be short and subtle.

3. **Continuity**
   - Motion should preserve spatial relationships between screens, cards, modals, drawers, and shared elements.

4. **Expressiveness**
   - Important transitions can use longer durations, emphasized easing, scale, fade, or shared movement.

5. **Accessibility**
   - Always respect `prefers-reduced-motion`.
   - Avoid excessive bounce, shaking, flashing, or large unexpected movement.

---

## Motion Decision Framework

When Claude is asked to animate a UI, choose the motion type based on intent:

### 1. Small feedback animation

Use for:
- Button press
- Checkbox toggle
- Tab indicator
- Input focus
- Hover state
- Icon micro-interaction

Recommended behavior:
- Short duration
- Subtle scale, opacity, or color transition
- No large movement

Example:
```ts
const microInteraction = {
  duration: 120,
  easing: "standard",
  properties: ["opacity", "scale", "background-color"]
}