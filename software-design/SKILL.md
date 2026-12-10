---
name: software-design
description: "Use when designing or reviewing a contract, identity, state ownership, responsibilities, or dependencies, from a function or data model to system architecture. Applies to specs, new implementations, fixes, and refactors that require these decisions."
---

# Software Design

Identify the decision and the behavior it must support. Read the current contract and relevant callers or workflows. Separate the intended change from promises that still apply, including error behavior, side effects, and compatibility when they matter. Surface assumptions that could change the outcome. If a concrete example exposes an unresolved business rule, ask the decision-maker to resolve it.

## Choose the simplest sufficient design

Consider whether an existing contract or boundary can carry the change. Compare viable options against the required behavior. Account for work that falls on callers, migration of existing data, and the cost of operating and recovering the system. Apply KISS to the whole change. Apply YAGNI to speculative features and extension points. Improve cohesion by keeping related behavior together. Reduce coupling through information hiding when a boundary can keep callers independent of details that may change.

Use the relevant SOLID principles to reason about the choice. Keep responsibilities with the same reason to change together. Put established variation behind a stable extension point when it reduces edits to existing behavior. Make substitutes honor the contract that callers rely on. Expose only the operations each caller needs. Keep policy independent of replaceable implementation details. A function, concrete module, or data constraint can supply the boundary.

## Check the semantics that could change the decision

- **Single source of truth.** Identify who can confirm each fact, or how competing updates are reconciled. A client can own its draft and in-flight UI state. A stale local flag must never durably suppress a request the authoritative service would accept.
- **Domain invariants.** State what must hold, for which records, and when. Choose a consistency boundary that enforces the invariant across all write paths, including concurrent writes.
- **Identity.** Decide when two records or requests refer to the same entity or intent over time. Use that meaning to choose identifiers and matching rules, especially when labels can change or collide.
- **Unknown outcomes and idempotency.** A lost write response leaves the business outcome unknown. Report that uncertainty until the authority confirms success or rejection. If callers need to recover the original outcome, give them a way to query it and retry an unavailable status read independently of the write. Replay a write only when the contract recognizes the same intent and prevents duplicate effects, including downstream work.
- **Safety and liveness.** State what must always hold and what must eventually happen under the expected conditions. For a waiting state, identify what releases it and who can still cause that event.
- **Fault isolation and graceful degradation.** Keep independent operations available when a dependency fails. Hold operations whose required guarantees depend on that dependency.
- **Query meaning.** Define the population, units, and time or version when they affect the answer. When the contract promises global ordering or aggregation, apply it to the promised population before slicing it into pages. Define how ties and concurrent edits affect navigation when callers need stable pages.

When a plausible counterexample could change the choice, use it to verify observable behavior at the boundary that owns the guarantee. In a lesson with one seat left, two clients can request it concurrently, and the successful response can be lost. Check that the booking authority confirms at most one enrollment. If the contract promises replay, repeat the successful intent and check that the caller can recover its outcome without creating another enrollment.
