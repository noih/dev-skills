---
name: code-quality
description: "Use when writing, reviewing, or refactoring an implementation for simplicity, readability, naming, abstractions, error handling, maintainability, or comments while honoring its intended behavior."
user-invocable: false
---

# Code Quality

Use these defaults for how code is written. Follow explicit task constraints and existing project conventions. Keep implementation improvements within the requested scope and preserve the behavior that callers rely on unless the task changes it.

## Quality Principles

Correctness comes first. When efficiency differences are minor or theoretical, prefer readability and simplicity over clever or compressed code. When efficiency differences are large enough to matter in realistic usage, prioritize the more efficient approach while keeping the code as understandable as the constraints allow.

### Avoid

- **Poor naming** — Vague names (`data`, `info`, `temp`, `result`), excessive abbreviations (`usr`, `mgr`), verbose names that add noise, or names that don't match actual behavior. Names should convey purpose without reading the implementation
- **Unnecessary defensive code** — Repeating checks for already-established guarantees. Validate external input at trust boundaries; retain internal invariant checks where state can become invalid or failure would otherwise be hidden
- **Over-abstraction** — Wrappers, helpers, or factories that add indirection without clarifying a responsibility or protecting an invariant. Similar-looking code alone does not justify a shared abstraction
- **Template patterns** — Design patterns (Factory, Strategy, etc.) where simple direct code suffices
- **Inefficient algorithms** — O(n²) when O(n) is achievable, unnecessary iterations, missing hash-based lookups
- **Poor error handling** — Silently swallowed errors, overly broad catch blocks, missing error context
- **Floating-point money** — Avoid binary floating-point for monetary calculations. Use an exact decimal or integer-minor-unit representation suited to the domain's range and scale, with explicit rounding and overflow behavior. Preserve established contracts; language-specific skills provide package defaults when a choice is needed
- **Date/time handling** — Native APIs are enough for timestamps, standard ISO serialization, comparisons, and locale formatting. For calendar arithmetic, custom parsing, or timezone rules, use the project's date library; runtime/framework skills specify my preferred packages when a library is needed. Avoid handwritten calendar and timezone logic.
- **Magic values** — Unexplained numbers and strings; use named constants
- **Dead code** — Unused imports, variables, functions, unreachable code. Don't comment out and keep — delete it (version control has history)
- **Deep nesting** — Nested control flow that obscures the behavior. Use early returns, guard clauses, or extraction when they make the flow easier to follow
- **Long functions** — Mixed responsibilities that are hard to understand together. Length and section comments are signals to inspect, not automatic reasons to split
- **Hidden side effects** — Functions that modify external state, send requests, or write files without the name indicating it. Side effects should be explicit, predictable, and concentrated at clear boundary layers

### Acceptable when

- Meaningful error handling with useful context
- Necessary validation at system boundaries
- Abstractions that clarify a stable responsibility or protect an invariant, even with one caller
- Performance optimizations backed by actual needs
- Idiomatic patterns for the language/framework

## Before Simplifying

Before removing a structure, inspect callers, tests, and relevant history to understand why it exists. Preserve outputs, side effects and their ordering, errors, and edge cases. Counts and nesting depth are signals to inspect, not refactoring gates.

## Comment Conventions

Do not add application/test source comments, even for non-obvious behavior; express behavior in code/tests. Only JSDoc actually consumed by the configured OpenAPI generator is exempt. Deployment files, operational scripts, configuration and standalone docs are outside the prohibition. Most code needs no explanation; put only exceptionally important long-term constraints/decisions in the existing spec, not a copy of every implementation detail.

Project-wide cleanup and new lint enforcement require explicit user authorization or project instructions adopting the policy; loading a skill or fixing a bug alone is not adoption. Authorized adoption removes all prohibited comments, without a legacy baseline, and enforces the narrow OpenAPI exception in existing lint tooling. Preserve already-adopted cleanup/enforcement within write authority; read-only work reports gaps without edits. Resolve competing instructions by hierarchy and explicit user decisions, asking only about unresolved conflicts. Inspect directives, required notices and runtime/generated-output effects before removal; preserve affected material while a concrete conflict remains unresolved. Use `comments` for detailed safe removal and verification when available; these boundaries also apply without it.
