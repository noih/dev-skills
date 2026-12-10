# Software design principles

When a change affects shared state, a workflow, or the meaning of a result, choose a principle below that could change the design decision. Try one plausible sequence of events in which the proposed design would give the wrong answer. If the requirement already settles the outcome, correct the design. Ask the decision-maker when the example exposes an unresolved business rule.

## State and identity

- **Single source of truth.** For each business fact, identify the authority that can confirm it or the reconciliation rule that resolves competing updates. A client owns its draft and knows when it is waiting for a response. It may cache a confirmed result or show a tentative change. For a server-owned operation, base durable decisions such as completion and eligibility to retry on the service contract. Can someone recover the outcome after closing the client that sent the request?
- **Domain invariants.** State what must hold, for which records, and at what point. Enforce it where all relevant writes meet, including concurrent writes from different clients. If a drawing lesson has one seat left and two people enroll at once, at most one enrollment may be confirmed. Disabling a button can prevent a second click in one window. The booking service must still uphold the capacity rule.
- **Entity identity.** Decide what makes two records refer to the same thing over time. A choir can contain two singers with the same name, and a singer can change their name. Attendance history should follow the person in both cases. Choose identifiers and matching rules from that meaning.

## Failure and progress

- **Partial failure and idempotency.** Distinguish an authoritative rejection, an unavailable status query, and a write whose outcome is unknown. A timeout can occur after the write commits. Give the caller a way to find the original outcome even if the first response was lost. Retry a status read when appropriate. Replay a write only under a contract that identifies the same intent and protects its effects, including any downstream work. A request key in the client alone provides no such guarantee.
- **Safety and liveness.** State what must always hold and what should eventually happen under defined conditions. For a waiting state, identify the event that releases it and who can still produce that event. If a submission deadline disables editing while publication waits for every draft to be finished, one abandoned draft can block publication indefinitely. Decide how drafts count at the deadline.
- **Fault isolation and graceful degradation.** Identify the dependencies each operation actually needs. When a dictionary download fails, a text editor can keep typing and saving available while showing that spell checking is unavailable. If a missing dependency enforces a required guarantee, keep the dependent operation unavailable until that guarantee can be met.

## Query semantics

- **Define what the result describes.** Specify the population, units, and relevant time or version when they affect the answer. Apply ordering and aggregation over the population promised to the caller. For a globally sorted glossary, put “aardvark” on a later input page. It must appear before “zebra” on the first output page. Decide how ties or concurrent edits affect navigation when the caller relies on stable pages.

Use the same counterexample during implementation and review. Verify the observable outcome at the boundary that owns it. For a lost write response, allow the write to take effect before dropping the response, then check both what the caller learns and how many times the effect occurred.
