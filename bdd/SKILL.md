---
name: bdd
description: "Use before drafting or changing a spec or plan for a feature or behavior change: agree concrete examples with the user where plausible readings give different outcomes, then record them as the scenarios tests must prove. Also use when writing or reviewing `.feature` files, or when asked for BDD/Gherkin. Not for pure refactors, editorial changes or running tests."
user-invocable: true
---

# Behavior-Driven Development

Agree what the behavior is, in concrete examples, before the spec is written. Record the agreed examples once, as scenarios. Work one coherent capability at a time; do not specify the whole project before delivering anything. Make each scenario findable in a test that asserts its outcomes. In Claude Code, use `/bdd`; in Codex, use `$bdd`.

The agent that writes the spec loads this skill before drafting. An agent briefed with agreed scenarios works from them and does not run discovery again; it returns a counterexample or a policy gap to the agent that briefed it. An agent that writes `.feature` text loads this skill for the wording rules; one that only writes step code or tests needs just the scenarios its brief points to.

Scenarios hold the flows and rules a stakeholder would state. Single-endpoint contracts, input validation, and error and boundary enumeration belong to lower-layer tests chosen with `testing` ([Test Layers](../testing/SKILL.md#test-layers)). A small behavior fix may need one regression example. A pure refactor or an editorial change reuses existing scenarios and tests with no new discovery. In a read-only task, report scenario and coverage gaps without editing.

This skill starts no gate, log or dispatch of its own. The project's spec tool owns requirement text and its lifecycle, `testing` owns layers, execution and evidence, and `sdd` tracks readiness when used. None of them is required.

## Agree examples before the spec

Read the goal, the current spec, recorded decisions and the relevant behavior and tests first. Then look for the places where two plausible readings of the request give different outcomes: a boundary, a permission, an exception, a retry, a state transition, an order of events. Write one concrete example for each, chosen so the readings disagree about its outcome. Do not fill a matrix, and do not ask again about a rule that is already decided: cite it.

Show the examples in the reply that precedes the spec, as a short table:

```
# | Rule                        | Example                         | Outcome                                  | Status
1 | Cancel only before shipment | order shipped, customer cancels | rejected; order stays shipped; no refund | proposed (other reading: refund minus a fee)
2 | Only the buyer cancels      | another customer cancels        | rejected; order unchanged                | settled: <decision reference>
```

- `agreed`: the user confirmed it in this conversation.
- `settled`: a recorded decision or the current spec already says so; give the reference.
- `proposed`: the agent's reading. Name the other reading and your pick. It is not acceptance until the user answers.

Where other skills say "agreed scenarios", they mean scenarios written from `agreed` and `settled` rows, scenarios derived from those with the derivation recorded, and scenarios that restate the request where no second reading exists, such as the main path. A scenario from a `proposed` row is not one.

A reply that shows `proposed` rows does not also write the requirements that depend on them; those wait for the answer. Requirements from `agreed` and `settled` rows, and scope no row touches, carry on.

The user's corrections and additions change the rows, and the corrected table is what the spec records ([worked example](REFERENCE.md#example-table)). A scenario the agent wrote carefully is not thereby agreed. When no place in the change has two readings, say so in one line with the decisions relied on, and write the spec; its scenarios then count as agreed.

When no decision-maker is available, keep proposed rows labelled, hold only the work that depends on them and continue the rest. A delegating agent decides only within its own explicit authority.

Trust recorded agreements. A handoff, a new agent or a newly loaded skill does not restart discovery. An example that follows from agreed rules is added with its derivation, without asking. Reopen a decision only for a counterexample, a newly exposed policy gap, or a changed assumption or requirement, and report the previous decision, the new evidence and the impact. A capability found outside the change's scope becomes a separate proposal.

## Record each scenario once

Write the agreed examples into the spec as its scenarios, in the spec tool's own headings and syntax, or in the agreed requirements location when the project has no spec tool. Keep one maintained copy of each scenario:

- Without feature files, the spec's scenario is that copy.
- For a scenario in a suite the project declares feature-driven, the spec states the rule and its examples, and the feature carries the step detail under the same scenario name. Change both in the same change; neither holds a second hand-edited version of the other's text.

Wording, in either form:

- State the starting context, the business event and every observable outcome, including what must not change or happen. Each scenario stands alone; none depends on another having run.
- Use business language. Selectors, clicks, status codes, error codes, field names and database columns stay out unless the project's testing guide declares that format its contract.
- Use concrete values where they distinguish a rule or a boundary. Prefer one rule or event per scenario; a journey with several events is fine when the sequence is what needs proof.
- Make outcomes specific enough to assert. Resolve a contradiction or missing policy before the scenario counts as ready. [REFERENCE.md](REFERENCE.md#feature-wording) has wording examples.

## Bind each scenario to a test

Use the binding the project declares in its instructions or testing guide. Where it declares none, each agreed scenario gets a named test at the layer that observes its outcomes, findable from the scenario by name or by a noted location. An agreed scenario with no test that asserts its outcomes is listed as a gap at acceptance; "probably covered" is not a state. `testing` ([Scenario-Driven Business Tests](../testing/SKILL.md#scenario-driven-business-tests)) holds the full binding and coverage rules.

`.feature` files with step bindings are one such binding, and adopting them is the project's decision: the user makes it once, it is recorded in the project's instructions or testing guide, and an agent neither adopts nor drops it for a task. A project that already adopted them keeps them. In a suite the project declares feature-driven, a scenario-evidenced requirement is proven through the feature and its bindings, and a standalone test does not replace that path. Read [TOOLING.md](TOOLING.md) only in such a project, or when the user has decided to adopt. When asked whether to adopt, [REFERENCE.md](REFERENCE.md#records-and-adoption) lists what makes it pay.

Whatever the binding, three rules hold:

1. **Every outcome has an assertion.** Preconditions and event become setup and action; each outcome, including unchanged state and prohibited side effects, is asserted. A matching name or a generic success or error assertion is not coverage.
2. **No model sits between scenario and result.** An agent may write feature text, step code and tests as reviewed, committed source. While tests are generated or run, no model reads a scenario to translate it, supply a binding or judge a pass: a rerun must execute the same code. Generated wrappers are derived output; fix the source and regenerate. Model calls inside the product under test are unaffected.
3. **Gaps are reported.** A required scenario that is unexecuted, skipped, pending, undefined, or covered only by a manual check or a waiver is reported as such, never as a pass.

[REFERENCE.md](REFERENCE.md#binding-without-feature-files) shows one scenario with three outcomes and the three assertions that cover it.

`testing` holds the rest: layers, writing the failing test first, what to run and when, and when evidence can be reused. Tests for security, algorithms and implementation risk are added there too; agreed scenarios are the backbone of business acceptance, not a ceiling on coverage. A business scenario discovered during development or QA goes through the table above before it changes expected behavior, unless it follows from agreed rules, in which case record the derivation. Expectations are never rewritten to fit the code.
