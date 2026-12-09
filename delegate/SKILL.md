---
name: delegate
description: "Use when an agreed plan moves into implementation, and when a multi-step test, browser or release check is about to start. Also use for independent review, parallel work, a second opinion, an explicit delegation request, or acting on an agent's report."
user-invocable: false
---

# Delegate

The agent that holds the goal is the **driver**. It discusses requirements, writes the plan, decides and owns acceptance.

## When to delegate

Every request the driver makes re-reads its whole context at its own model's price. A handoff has its own price: the brief, the agent's start-up, every later message to it, the wait and the acceptance, and all of these again when its input changes. Size a job by the requests the driver and the agent will both spend through repair and acceptance, not by its difficulty.

When an agreed plan moves into execution, a driver above the Strong tier of the [model table](#model-and-reasoning) hands each deliverable to one Strong agent. A deliverable is the smallest part the user could accept on its own, with its own acceptance check; one item of a task list, one file, one layer of a capability (UI, mock, client) or one repository of it is not one. A capability that spans repositories goes to one agent, with its own checkout in each repository it writes. When verification starts, a driver on any tier hands a multi-step run with agreed cases to the lightest tier the table allows. First record in the spec or task record any decision the agent would need; missing context is a reason to record it, not to keep the work.

When the user is trying delivered work and reporting what they find, `punch-list` applies first when available: the agent holding the batch makes the fixes, scheduled verification waits for its checkpoint, and the checkpoint's batched run is what goes down. Do not hand a single fix to another agent to verify, and do not pause a running agent to make one.

Keep a deliverable only for one of these, stated in one line beside that deliverable in the existing task record, or in the reply that starts it when there is none. Each deliverable gets its own line:

- It takes about the requests of a brief plus an acceptance pass.
- It is the diagnosis of a failure whose cause is unknown. Diagnosis, the fix and judging whether it worked stay with one owner, and so does a probe whose result decides the next experiment. A run of settled cases that needs no decision mid-run still goes down.
- It changes a [high-risk guarantee](#specified-implementation) that is not settled or cannot be written as a check before the work starts.
- Accepting it would mean redoing it.
- The user said to keep it.

A keep reason covers the implementation. Its multi-step verification run goes down under the verification rule above.

A driver on the Strong tier or a lighter one implements itself. Any driver also delegates for these reasons:

| Reason | Example |
| --- | --- |
| Independent verification | A review or exploratory QA that must not be anchored on your reasoning. |
| Noise isolation | Browser capture, long logs, broad searches: you need the conclusion, not the output. |
| Disjoint parallel work | Separate repositories or files with no shared state, where wall-clock time matters. |
| A bounded hard problem | A security, concurrency or cross-system conflict that needs a stronger model or a second opinion. It returns analysis. The fix and the judgment stay with the driver, unless the driver is below the strongest model and they cannot be separated from the analysis. |

A standing watch or a scheduled retry with fixed steps runs as one script, or as one Light agent when reading a result takes written rules. It keeps the authorized cadence, side effects and stop conditions and wakes the driver only for a result that needs a decision or new authority, a requested update or the end.

An explicit user request wins on whether to delegate, on how many agents and which, and on the host; the write-ownership rule below still holds. An earlier task that used agents is not a reason: size each request on its own. When the host needs the user's consent and none stands, propose the handoff in one line and continue with work that does not depend on it.

Work larger than one context stays with the driver: keep a short current-state note in the existing task record (goal, decisions, rejected hypotheses, next action, valid evidence, the skills this phase applies) and continue across compaction, reloading a skill before the next action it governs. At a phase boundary (the plan agreed and execution about to start, the plan's deliverables all accepted, work turning into operations or support), bring the note up to date and tell the user once, in one line, that the next phase can start in a fresh session from it. An active diagnosis stays where it is. Delegate a part of it only under the rules above. If the driver can no longer reconcile that note with the source (forgotten decisions, repeated rejected hypotheses, contradictory readings) and a targeted reread does not restore it, it stops starting new work, reaches a safe boundary and hands the goal to one successor session, telling the user. The successor is the new driver: it confirms the old writes have stopped and inherits the goal, authority, failure history, budget and valid evidence without restarting them.

### Specified implementation

A deliverable is ready to hand down when:

- The spec or task record settles the expected behavior, boundaries and acceptance checks, so the agent can start by reading it.
- Its inputs exist now: a named revision, a diff that has stopped changing, written cases.
- The agent can own its write scope and whatever its run needs stable, under the [ownership rule](#rules).

When one of these is missing, supply it, wait for it, or queue the work behind whoever holds the resource, and then hand it down. A deliverable that is not ready yet is not a reason to keep it.

A change to behavior at a security, money, concurrency, data-integrity or cross-system contract boundary goes down only after the driver has settled the guarantee and written it as a check that fails on a wrong implementation. At acceptance the driver reads that diff at `high` and reruns those checks itself. A guarantee that cannot be written as a check stays with the driver; the separable rest still goes.

The agent owns the deliverable through diagnosis, change and repair until its acceptance checks pass. It stops and returns its state instead of guessing when the record is ambiguous or contradicts the code, the work needs a file outside its scope, a decision appears, or the same gap has failed two repairs.

The driver is the escalation path and needs no user. On a return, and at acceptance, name the cause first:

1. Something the record already answers, or work left out: the same agent continues.
2. A gap in the record: the driver decides, records it, and the same agent continues.
3. Evidence that overturns the plan, or a second return on the same item: the driver takes the deliverable to acceptance itself.

Only a decision that is the user's waits for the user, and only the dependent work waits.

A message that changes an agent's scope, supplies something its brief lacked, or tells it to wait, pause or hand back first names, in the record, what kept the brief from completing; one entry serves while the cause is unchanged. Findings and acceptance results for the agent's own deliverable are not such messages. A stop that protects shared state, or one the user asks for, is sent at once. Then act on the cause:

- An input is still missing or still changing: park the deliverable until it exists.
- The inputs and the check are now stable: the same agent finishes.
- The plan is overturned, or the same item has come back a second time: cause 3 above applies.

Accept against the original requirement, not the report: read the diff, read the evidence for each acceptance item, and rerun the check that decides. The acceptance note names the diff read and the check rerun with its result. After parallel deliverables merge, read the merged diff for what other flows depend on (a contract, shared state, a shared element or fixture) and rerun those flows' checks on the merged tree.

## Rules

- **The session's host starts every agent.** Before the first spawn, read `HC_TERMINAL_ID` and `BB_THREAD_ID`. `HC_TERMINAL_ID` set: `hc`. `BB_THREAD_ID` set: `bb thread`. Both set: the host this session's messages arrive through; when that cannot be told, ask the user before spawning. Neither set: the native subagent tool. This covers every agent, a second opinion or a discussion included. When the host's command fails, tell the user and hold only the work that needs the agent; do not switch hosts.
- **Only the driver delegates.** A delegated agent does not spawn further agents; it returns the need to the driver.
- **A delegated agent's turn end is its report.** It ends its turn only with its result, a blocker or a returned decision. It waits for its own runs inside the turn, in the foreground or with the longest blocking wait the host allows, repeated until the run exits or its deadline passes. At the deadline it reports whether the run is still alive and who owns it. It cancels any wakeup it set before it reports.
- **Spawn an agent when its input exists.** It must be able to take its first real step on what exists now and finish without a start signal or a handback from the driver. A reviewer starts after the diff it reviews has stopped changing, a verification run after the required review fixes have landed. Do not start an agent to wait for a signal; setup that touches nothing still under change goes in the same brief as the run.
- **At most three delegated agents are open at once.** One that waits counts.
- **One owner per write scope and per shared environment.** An agent that writes gets a checkout nobody else writes, the driver included, until it returns. Separate files in a shared checkout are enough only when nothing runs against that checkout until every writer has returned, because writers there share its git index, generated files, type check and dev server. Otherwise parallel writers each get a worktree, or they run one after another. A whole-project check or a live run needs a tree nobody is changing. What a worktree cannot isolate, such as a shared service, a signing key or a test account, has one user at a time. Whoever started a shared service owns it. Nobody else resets or restarts it, or changes its source, data or runtime while a run depends on it. A checkout that a user's running server serves is in use: integrate and switch branches in a worktree. Commit only your own paths: another session may be working in the same checkout.
- **One agent, one deliverable.** It keeps that deliverable through repairs, so a message to it is a repair, an answer to a question it returned, or a stop. A different deliverable, the next ticket or a check of work it was not briefed on goes to a new agent with its own brief; a new message, a failed check or a new ticket number alone does not make a different deliverable. A browser, server or data set the next agent needs is handed to the next agent under the lifecycle rules in `testing` when available, not rebuilt: the resource moves, the agent does not. An agent that runs out of context returns what it has to the driver, who finishes the rest or briefs a fresh agent from its own record. A delegated agent never hands over directly to a successor.
- **The user's limits travel with the brief.** Read-only, once-only, resource and policy restrictions bind every delegated agent.

## Brief

Requirements travel in the record, not in messages. Point to the existing spec, script or cases; for work too small for a spec, the tracker issue or the task record is the record. Verification cases live in a file the brief points to: the spec's scenarios, an acceptance list or the punch-list intake. A brief for a behavior change names the agreed scenarios by reference, or says that none were agreed. When expected behavior, an acceptance check or a case changes after the brief, change the record first and send the agent only the place that changed. A worktree sees only committed files, so commit the record or point to a path every agent can read.

Give the agent its outcome, scope, acceptance check and what evidence to return. Add only the context it cannot get from the record, such as the revision to work from, a ruled-out diagnosis, a sensitive boundary, a budget or a live resource it must clean up. Pass on the user's limits and tell the agent to return unresolved decisions to the driver. It owns routine execution and repair within scope. Whoever chooses checks loads `testing` when available first: the driver before it writes them into a brief or runs acceptance, the agent before it runs them. Tell the agent its turn end is its report.

A verification brief names the revision, the cases, the scope to run and whether it ends with the full suite. A brief includes a full-suite run only with the quote `testing` requires. An agent whose brief names a full run without one runs the scoped checks and returns the question. When the user's "full" or "complete" could mean the whole suite or everything this change touches, settle which before handing the run down. Check each case's preconditions (role, fixture, served revision) against the code or the running app before the case goes into a brief.

A reviewer gets the original goal, the applicable requirements and decisions, the current diff, relevant call paths and test evidence. It does not get your reasoning about why the change is right.

Verify every path you give exists. Send multi-line prompts through a prompt file or a quoted heredoc; backticks inside double quotes are executed by the shell.

## Acting on results

- **A report is evidence to check, not a result to forward.** Before relying on a claim, read the source or evidence behind the part that matters. When a claim proves wrong, get the command, inputs and output, then fix the responsible implementation, test or environment. Do not answer distrust by adding blanket repetition to later briefs.
- **Findings are input; the driver decides.** Judge each finding against the user's original request: would leaving it unfixed keep the goal unmet, violate a requirement, or break existing behavior the request did not ask to change? Yes: fix it. No: log it for the user at the end. That includes "it would be nicer" and "a cleaner approach" suggestions. A worker's "known, not fixed" is a finding like any other. Record required fix, optional deferred work or decision needed in the existing task record.
- **Decide within existing authority only.** Reuse decisions, delegation and waivers the user already gave. Business policy, changed acceptance and waivers beyond that authority go to the user, batched with evidence, a recommendation and the impact. Hold only the dependent work.
- **Review when it is required, and bound the rounds.** Get an independent review when the user, the project or the spec workflow requires one, or when the change carries security, money, data-integrity or concurrency risk. An explicit requirement and that risk outrank the size of the change; otherwise a small fix relies on its affected tests. Run at most one review per deliverable (one coherent, acceptance-testable capability), then one re-check limited to the required fixes. A new required fix found in a re-check gets a fix and a re-check of that item only; other new findings are logged, not dispatched. After two re-check rounds on the same change, bring the remaining list to the user.
- When the user agreed a demo or prototype as the requirement, read its source yourself before deciding what it means.

Repeated failed repairs follow the loop guard in `testing` when available; a new agent does not reset that history.

## Model and reasoning

The driver runs on the model and reasoning level the user chose for the session. Explicit user or project configuration overrides everything below.

A **tier** is a model's position in its provider's lineup. "Stronger" and "lighter" in this skill always mean tier; reasoning effort does not change it. Within a tier, use the newest version the host lists.

The table gives the tiers for two families and the work that belongs on each, lightest first. It holds the defaults as of November 2026: a routing preference that follows the providers' own positioning, not a benchmark.

| Tier | Claude | GPT / Codex | Work | Effort |
| --- | --- | --- | --- | --- |
| Light | `claude-haiku-5-5` | `gpt-6-luna` | A command with a determinate result: run existing tests or a build, read logs, search, report results | `high` |
| Standard | `claude-sonnet-5-5` | `gpt-6.1-terra` | Interactive execution of explicit cases: browser, capture | `high` |
| Strong | `claude-opus-5-5` | `gpt-6.2-sol` | Specified or parallel implementation, designing tests, exploratory QA, independent review of cross-file correctness, architecture and spec consistency | `medium`; `high` for a review or a genuinely difficult job |
| Strongest | `claude-fable-5-2` | `gpt-6.2-astra` | Planning and architecture, high-risk implementation and review, a bounded hard problem: deep security, concurrency, cross-system spec conflicts | `medium`; `high` for a review or a genuinely difficult job |

Three rules hold whatever the table says:

- **A high-risk review is not lighter than the driver.** A review of security, concurrency, money or data-integrity changes uses the driver's tier or a stronger one, at `high`.
- **A hard problem never goes to a lighter tier.** It goes to a stronger model of the same family. When the driver already runs the strongest, it is a fresh-context second opinion on the driver's model at `high`.
- **Tier before effort.** Choose the tier by the judgment the job needs, then take the effort from the table. Do not go above `high`: when `high` on a tier is not enough, go up one tier at `medium`. More effort buys a model time, not the judgment of the tier above.

Then:

- **A capability failure moves the job up.** A false pass, or a stall on the same step twice, moves that kind of job up one tier for the rest of the task; record the change. A failure caused by a missing input does not count.
- An assignment that mixes execution with exploration uses the Strong tier for the whole assignment; do not split it to save model cost. A reviewer does not replace exploratory QA.
- **Outside the table** (the driver's family is not listed, or a listed model is unavailable or out of quota): a delegated agent uses the driver's model and reasoning level, mechanical execution and capture use a lighter model of the same family, and the three rules above still hold. Use the models the host lists and say which was used. If none fits, the driver does optional work itself; a required independent review stays pending and is reported.
- Keep one provider family per task unless the user asks for a mix. Never switch family silently.
- Pass the model and reasoning level explicitly and record requested and effective values; a requested name does not prove the active configuration.

## Spawning and cleanup

- For follow-ups on the same deliverable, use the host and ID that already own the worker. Launch an assignment only once.
- A native spawn passes the model and effort explicitly and starts without the driver's conversation (Codex: `model`, `reasoning_effort`, `fork_turns: "none"`). Where the tool cannot set the model or effort, record the effective value; where it cannot start fresh, report that instead of spawning.
- Claude Code and Codex can each act as driver or worker on either host. On Herdr Core, consult `hc --skill` and `hc templates`. Use a template matching the chosen provider, model, effort and permissions, or launch the corresponding interactive CLI directly in the assigned checkout. Choose the command for the assigned worker and pass any required permission flags at launch.

  ```sh
  # Claude Code
  hc run --bg --cwd "$checkout" claude --model "$model" --effort "$effort" "$brief"
  # Codex
  hc run --bg --cwd "$checkout" codex --no-daemon -m "$model" -c "model_reasoning_effort=\"$effort\"" "$brief"
  ```

- Keep the returned Herdr Core terminal ID for `hc send`, `hc wait` and `hc read`. If a launch reports `first_message.sent: false`, read the terminal and resolve readiness before sending the brief. For an uncertain delivery, inspect the output before retrying. After acceptance, use `hc kill <id>` for a still-running worker and `hc rm <id>` for its finished terminal. Limit cleanup to terminals you created for this task.
- In BB, consult its current spawn help and pass `--provider`, `--model`, `--reasoning-level` and `--permission-mode auto` explicitly.
- Keep working on whatever does not depend on the delegated agent. When nothing independent is left, end the turn with one status line and let the host's completion notice resume you; on a host that cannot resume you, make one wait that covers the expected run. Never loop short waits, sleeps or log reads. Look at an agent's state on a reported blocker, a missed deadline or a failed delivery. Silence or age alone is not a stall: inspect recent output, steer first, and replace the agent only when recovery requires it.
- After a provider failure, inspect thread state, saved work and resource ownership before retrying. Do not replay an operation whose outcome is unknown.
- Resources a delegated agent starts follow the lifecycle rules in `testing` and `project-context` when available: an owned handle, a cleanup method, a verified exit. Before removing an agent, confirm its writes have stopped and its resources are closed or accepted by the driver. Removing a thread does not clean up its processes or files.
