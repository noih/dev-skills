# dev-skills

Personal directory of agent skills.

## Install

```bash
npx skills@latest add noih/dev-skills
```

Interactive prompts will guide you through skill and agent selection. Keep each selected skill's supporting files together with its `SKILL.md`; references inside that directory belong to the skill, not a required sibling installation.

```bash
npx skills@latest update
npx skills@latest remove       # project-level
npx skills@latest remove -g    # global
```

## Conventions

These skills record my personal defaults, not universal requirements. Explicit task constraints and existing project conventions take precedence. Preserve package and style preferences when a choice is needed; do not add dependencies, layers, or unrelated cleanup merely to satisfy a default.

The `comments` policy prohibits new comments in application and test source code; an existing comment style alone does not override it. JSDoc consumed by the project's OpenAPI generator is the only exception. Deployment files, operational scripts, configuration, and standalone documentation are outside the prohibition. Resolve conflicting project or skill requirements using the instruction hierarchy and applicable explicit user decisions; ask only when a concrete conflict remains unresolved. Most code needs no explanation; only exceptionally important constraints or decisions worth preserving long-term belong in the existing spec.

Project-wide adoption requires explicit user authorization or project instructions enabling it; loading a skill or fixing a bug alone is not adoption. Authorized adoption removes all existing prohibited source comments without a legacy baseline and, in projects with lint tooling, adds or configures lint enforcement with the narrow OpenAPI exception. Maintain already-adopted requirements without repeated approval or weaker gates. Read-only reviews report gaps without edits; unadopted projects do not acquire a lint gate from skill loading. The `comments` skill defines scope, safe removal, conflict handling, enforcement, and verification.

`bdd` agrees concrete examples with the user before a spec is written and records them once as the scenarios tests must prove; `testing` binds each scenario to a test and places contracts, validation, errors, and boundaries in lower-layer tests. The spec tool's main specs hold current requirement intent, active changes hold deltas and decisions, and archives retain history; `.feature` files carry step detail for those scenarios in projects that adopted them. `sdd` manages development progress and stage readiness for solo or delegated work. `delegate` covers the cases where another agent does a bounded job. `punch-list` handles findings the user reports after trying delivered work: bounded fixes with checkpointed verification, escalated back to the development workflow per its six rules, never lowering the `testing` / `code-review` bar. They can be used independently or together, sharing progress and verification evidence. `testing` selects verification by risk and total cost, including agent tokens, while preserving the agreed quality bar; it owns execution and evidence rules. `code-review` provides the review method; `project-context` provides repository context and basic resource ownership. Workflow skills apply those rules without creating competing completion criteria.

The main flow is examples agreed with the user → spec scenarios → a test for each scenario → implementation → acceptance evidence → review. How a scenario binds to a test is the project's choice, and feature files with step bindings are one such choice, made once by the project and recorded in its instructions or testing guide. `testing` holds the binding, coverage and acceptance rules ([Scenario-Driven Business Tests](testing/SKILL.md#scenario-driven-business-tests)). Pure refactors reuse existing behavior evidence. See [records and adoption](bdd/REFERENCE.md#records-and-adoption) for what makes feature files pay and for spec-tool compatibility limits; this repository supplies policy, not a runner or verified integration.

The agent holding the goal plans, decides and owns acceptance. `delegate` applies when an agreed plan moves into implementation and when verification starts: a driver on the strongest model hands each settled deliverable down a tier, any driver hands a multi-step verification run to a lighter agent, and keeping the work needs one of a short list of reasons. It prices the handoff as well as the driver's own work: an agent starts when its input exists, owns one deliverable, reads requirements from the record and is waited for without polling. The skill also covers independent review, model selection and how to act on findings.

`delegate` replaces the removed `lead` skill, whose leader dispatched a team and never wrote code. If `lead` is still installed after an update, remove it with `npx skills remove`, and drop any project instruction that tells an agent to act as a leader.

`issue-tracking` records progress, blockers, handoffs, and QA/review follow-ups in the project's chosen tracker or existing local task record. Resolve the destination in order: explicit user choice → existing project tracker/local record → configured personal/environment default only when no project destination exists; GitHub hosting or unavailable tracker access does not justify choosing GitHub Issues. It is optional alongside `sdd`, `testing`, `code-review`, `delegate`, `punch-list`, and `road`; keep project mappings private or in project instructions. Use the selected connector's current tool descriptions and usage guides for platform mechanics. These are workflow instructions, not a background sync service or verified live integrations.

`ui-parity` compares a reference and an implementation, repairs confirmed UI/UX deviations, and produces a report whose current screenshot pairs the leader has visually reviewed. It owns comparison criteria, state matching and evidence freshness; `delegate` can supply delegation rules and `testing` verification without duplicate gates. The leader is the agent that holds the task and makes the repairs; its specialized browser/repair worker model profiles are resolved per host. Related cases share context where useful, with independent groups parallelized and bounded handoffs. The package is self-contained; it provides workflow instructions and a report outline, not a browser runner or automatic visual acceptance engine.

## Compatibility

Skill names, descriptions, and Markdown bodies use the shared Agent Skills format. Preserve existing `user-invocable` fields: in Claude Code, this extension controls direct user invocation, and `false` hides or disables slash-command invocation while still allowing model selection. Codex does not document this field as an invocation control, so this repository makes no claim about its runtime treatment.

Codex can optionally set `policy.allow_implicit_invocation: false` in `agents/openai.yaml` to prevent automatic invocation while keeping explicit `$skill-name` invocation available. This is not a translation of `user-invocable: false`; add it only when explicit-only Codex behavior is requested. None is needed here.

Common-format validation, platform-extension checks, and actual platform loading are distinct. A failure from one validator does not by itself prove runtime rejection. See the official [Claude Code skills](https://code.claude.com/docs/en/skills), [OpenAI skills](https://learn.chatgpt.com/docs/build-skills), and [Agent Skills specification](https://agentskills.io/specification) documentation.

## Skills

> **Optional `sdd` companion:** `grill-me` can supply spec questioning when its installed version and downstream targets are callable through the current harness and invocation policy. Installation alone does not guarantee availability; `sdd` documents fallback behavior for missing, unavailable, or incompatible companions:
>
> ```bash
> npx skills@latest add mattpocock/skills
> ```

Choose the entrypoint for the task below; this is not a mandatory pipeline. Scenario discovery, stage tracking, delegation, verification and post-delivery fixes are separate jobs. Skills can work independently or share existing decisions and evidence when combined.

| Skill | Activation | Use when you need to… |
| --- | --- | --- |
| `project-context` | Auto | Find relevant repository/package instructions, commands and versions before work; own resources and handoffs even outside testing. |
| `bdd` | Explicit / natural language | Agree concrete examples with the user before a spec is written, and record them as the scenarios tests must prove. Pure refactors reuse behavior evidence. |
| `sdd` | Explicit / natural language | Track an active spec's progress and test/review readiness in solo or delegated work; it does not author/archive the spec or manage Git. |
| `delegate` | Auto | Hand settled implementation and multi-step verification to another agent unless a listed reason keeps them, brief it, route its model and act on its report; the agent holding the goal plans, decides and owns acceptance. |
| `testing` | Auto | Choose sufficient evidence, design tests, run the right scope safely, and reuse valid results without false passes or unnecessary reruns. |
| `code-review` | Auto | Review a concrete change for production risks and evidence gaps; a review request alone does not authorize fixes or new gates. |
| `punch-list` | Explicit / natural language | Repair user-reported deviations after trying delivered work, with intake, bounded fixes and checkpointed verification; new scope returns to development. |
| `ui-parity` | Explicit / natural language | Compare implementation UI/UX with a reference, fix confirmed differences, and deliver current matched screenshots with leader-reviewed decisions. |
| `responsive-strategy` | Auto | Design, fix, or verify responsive web layouts across viewport and container sizes, including zoom, touch, and keyboard behavior. |
| `issue-tracking` | Natural language / auto | Record meaningful progress, blockers and follow-ups in the chosen tracker/local record under existing authority; no automatic mirror or extra gate. |
| `road` | Explicit / natural language | Manage ordered Work Items pointing to specs and synchronize their location-based status; this is distinct from implementation or issue completion. |
| `corp-release` | Explicit / natural language | Release to an environment the customer can reach: classify the environment, publish a version of each changed repository through its release script, and record versions and changes on the deployment ticket. |
| `daily-work-report` | Explicit / natural language | Draft a PM-facing daily update from work evidence or supplied notes; not implementation, code review or time tracking. |
| `video-notes` | Explicit / natural language | Turn accessible video files into connected notes using speech, on-screen text, and visual evidence; save to the user's chosen knowledge system. Acquisition is separate. |
| `commit-conventions` | Auto | Stage/split coherent commits or write English Conventional Commit messages without AI-attribution trailers, preserving WIP/handoff semantics. |
| `comments` | Auto | Apply the source-comment prohibition and consumed-OpenAPI-JSDoc exception; distinguish daily work, authorized adoption and established enforcement. |
| `software-design` | Auto | Decide what a function, data model, or system promises and where responsibilities, state, and dependencies belong. |
| `code-quality` | Auto | Assess or improve how an implementation is written, including naming, readability, abstractions, and error handling, while honoring its intended behavior. |
| `backend-principles` | Auto | Choose backend responsibility/layer boundaries or domain modeling when justified; preserve existing architecture. |
| `api-design` | Auto | Design/review REST contracts: resources, response shapes, pagination, errors, idempotency and versioning. |
| `nodejs` | Auto | Work on Node.js modules, async errors, processes, filesystem operations and runtime configuration. |
| `react` | Auto | Work on React UI, hooks/state, forms and styling, including exact parity when that is the agreed task. |
| `rust` | Auto | Work on Rust ownership/errors, async code, Cargo and runtime-aware tests. |
| `sql-conventions` | Auto | Choose schema, migration, query, index, transaction and connection conventions without needless existing-data migrations. |
| `typescript` | Auto | Work on TypeScript contracts, narrowing, imports, nullability and precise money representations. |
| `security` | Auto | Inspect input, identity, ownership, secrets, payments/PII, callbacks and other trust boundaries in context. |

Conditional references are read before their relevant action, including a mid-task change of activity. For example, testing's browser recipes apply before browser work; execution recipes apply before reporter overrides, piped/background execution or repetition calculations. Ordinary direct foreground tests do not require reading both. If needed material is unavailable, disclose the gap and hold only operations whose required safeguards cannot be established; continue known-safe alternatives and independent work without claiming unread content was read.

Activation means how a skill is normally triggered:

- `Explicit / natural language` — call the skill directly using your agent's explicit skill invocation mechanism, such as Claude Code slash commands or Codex `$skill` mentions / skill selector, or describe the matching workflow in natural language.
- `Natural language / auto` — ask for the workflow in natural language; compatible agents may also activate it when the task clearly matches.
- `Auto` — supporting rules and conventions that compatible agents apply automatically when the task matches.

## License

MIT
