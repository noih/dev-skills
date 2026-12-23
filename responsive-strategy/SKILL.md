---
name: responsive-strategy
description: "Use for responsive web layout work and audits, including desktop-only layouts, container breakpoints, overflow, reflow at zoom, hover-only actions and controls obscured by browser bars or the on-screen keyboard."
---

# Responsive strategy

## Scope

Use the user's stated support range first, then project requirements, designs and established conventions. Fill gaps with the defaults below. Measure viewport width in CSS pixels. These are verification targets, not prescribed CSS breakpoints.

| Product | Default coverage |
| --- | --- |
| Desktop-only business application | Full functionality from 1280px. Design around 1440px and check for excessive stretching at 1920px or wider. |
| Desktop and tablet | Full functionality from 768px. |
| General site with phone support | Full functionality from 375px. Design around 390px on phones and 1440px on desktops. Check larger phones at 430px. |
| Specialized workspace or editor | Derive the minimum from the space needed for the core workflow. |

With the desktop default, spot-check 1024–1279px for usability. A collapsed sidebar or locally scrolling table is fine if essential actions remain reachable. Report these findings separately from full-support failures. Skip smaller widths and phone-specific layouts unless requested.

With the phone default, spot-check 360px for readable content and reachable actions. Report usability issues there separately from full-support failures. Check 320px only when explicitly requested or required by the project or applicable accessibility criteria.

Viewport limits do not set a minimum component width. A desktop side panel can still be narrow. Assess zoom and accessibility requirements independently of device support.

Reproduce the affected flow with real content. Record the failing state, viewport and available component width. For new layouts, identify what must remain readable and operable as space shrinks.

Reuse the project's design tokens, components and layout conventions. Keep fixes local to the affected flow. For a review, report evidence and proposed fixes without editing.

## Layout decisions

- Start with wrapping, flexible tracks and bounded media. Add a breakpoint when the current arrangement stops working with the longest realistic labels, values and translations.
- Resize in both directions. Reuse a nearby project breakpoint if it switches before content collides or becomes unreadable.
- Use viewport queries for the page shell. Use container queries when the same component has different space in a main column, dialog or side panel.
- Put `container-type: inline-size` on a wrapper whose parent allocates its width. Query that wrapper to style descendants. A shrink-to-fit wrapper can collapse when containment removes its content's sizing contribution.
- Prefer CSS for presentation. In server-rendered views, keep initial markup consistent across server and client. Avoid branching on `window.innerWidth` during hydration.

## Diagnose overflow

Find the first element that needs more room than its parent provides. Inspect computed sizes and constraints up the ancestor chain before changing a breakpoint.

- **Flex or grid item refuses to shrink.** Check its automatic minimum. Try `min-inline-size: 0` on the item or `minmax(0, 1fr)` on a flexible grid track. Check where the content goes once the box shrinks.
- **One value pushes the layout wider.** Check long identifiers, URLs, translations and forced no-wrap styles. Allow wrapping where readable, using `overflow-wrap: anywhere` for unbroken text when appropriate.
- **Media or a fixed panel protrudes.** Check intrinsic width, padding, gaps and explicit minimums. Constrain media to the available width while preserving its aspect ratio.
- **Page looks clean but content disappears.** Inspect clipping, ellipsis and overlays. Avoid hiding overflow on the page to silence a failing measurement.

## Input and viewport

- Keep essential actions keyboard accessible with visible focus. Use hover as an enhancement. Check `hover` and `pointer` capabilities and allow enough space between touch targets on touch and hybrid devices.
- Preserve browser zoom. For fluid text, include a font-relative term such as `rem` in the preferred value of `clamp()`. Verify enlargement and reflow in the rendered page.
- For a full-height shell that follows browser controls, consider `dvh`. For a stable section that must fit while those controls are visible, consider `svh`.
- Allow for safe-area insets on edge-aligned controls. Where software keyboards are in scope, check the focused field and submit action with the keyboard open. Viewport units alone cannot guarantee keyboard clearance.

## Responsive transformations

Choose the narrow layout around the user's task. Preserve information, actions, selection and a logical focus order through the change.

- **Tables.** Keep comparison columns aligned and confine horizontal scrolling to the table when needed. For item-by-item reading, cards can work if values retain their labels and actions.
- **Navigation and toolbars.** Move secondary actions into an accessible menu or drawer. Keep the primary action reachable and return focus to the trigger on dismissal.
- **List and detail.** When switching to one pane, provide a way back that restores the selected item and scroll position.

## Verification

Use the project's runner for existing regressions. For exploration, use an isolated browser session such as Playwright CLI without adding a project dependency. Use the project's browser test setup for repeatable checks.

1. Reproduce the original state. Check the supported minimum and a representative wide view. Test just below, at and above affected viewport breakpoints within scope. For container queries, vary the parent width at a fixed supported viewport.
2. At each width, check for page-level horizontal overflow in the rendered document.

   ```js
   document.documentElement.scrollWidth <= document.documentElement.clientWidth
   ```

   A false result calls for tracing the excess width. A true result still requires a visual check for clipped text, overlapping controls and unreachable content. Exercise intentional scrolling inside components.
3. Complete the affected flow by keyboard and supported pointer inputs, including touch where applicable. Check zoom or text enlargement separately from viewport resizing. Resize with an active selection or open panel where relevant.
4. For sticky controls and full-height views, check short windows. Where supported devices warrant it, test landscape orientation, browser bars expanding and collapsing, and the software keyboard. Use real hardware when available.

Report the widths, states and input methods checked, any remaining failures, and which observations came from emulation or hardware. Identify untested device behavior explicitly.
