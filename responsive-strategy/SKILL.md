---
name: responsive-strategy
description: Design, fix, or verify responsive web layouts when a task involves mobile or narrow screens, viewport or container breakpoints, overflow, reflow, or input and viewport changes across devices.
---

# Responsive Strategy

## Design for the available space

- Reproduce the affected page or component with the project's existing design system, spacing, components, and breakpoint conventions. Keep the change within the requested flow.
- Resize until real content becomes cramped, clipped, or unreadable. Prefer flexible sizing and wrapping where they keep the intended layout working. Use viewport breakpoints for page-level changes and container breakpoints when a reusable component depends on its parent's width. Choose a breakpoint where the content needs it and reuse a project breakpoint when it fits.
- Exercise the longest realistic labels and values, including translated labels or unbroken strings where supported. Keep the primary action reachable and confine intentional horizontal scrolling, such as a wide data table, to the component that needs it.
- Preserve browser zoom, readable reflow, touch target spacing, logical focus order, and visible focus. Check that sticky bars and overlays leave focused controls reachable when the on-screen keyboard opens. Account for safe-area insets around edge-aligned controls when the layout uses those edges.

## Verify the affected flow

1. Use the project's runner for existing regression tests and start the app with its documented command. If the project supports Playwright, use its configured runner for repeatable checks. For an exploratory Playwright pass use a fresh automation browser or isolated context and keep its session scoped to the task.
2. Check at 320 CSS px, immediately below, at, and above each affected viewport breakpoint, and at a representative wide width. For a container breakpoint, also resize the component's parent across the threshold. Confirm the intended layout and the absence of unintended page overflow with the longest realistic data.
3. Complete the affected flow with keyboard and touch input. Check visible focus, menus and overlays, and zoom or text enlargement. Where browser chrome, safe areas, touch, or the software keyboard affect the result, check a real device when available. Record which findings came from Playwright emulation and which came from hardware.

## Optional source check

From a project, run `node <skill-dir>/scripts/check-responsive.mjs <file-or-directory> [...]` if Node.js is available and static hints would help. Target affected source files or directories. The read-only checker scans `.html`, `.htm`, and `.css` and skips symlink entries. It reports `path:line` hints for zoom-disabling viewport directives, literal `width` or `min-width` of at least `768px`, and literal `100vh` heights without a later `100dvh` or `100svh` declaration for the same property in the rule. Exit codes are `0` for a clean scan, `1` for hints, and `2` for usage or read errors.

The checker recognizes simple source patterns. Templates, inline styles, computed values, and overrides across rules need separate inspection. Treat each hint as a candidate to verify in the rendered layout.

Run the checker test with `node --test <skill-dir>/scripts/check-responsive.test.mjs`.
