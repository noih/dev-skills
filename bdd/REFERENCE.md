# BDD Reference

Read for the example table, binding without feature files, the adoption record, step vocabulary and feature wording. Business policies and values below are illustrative, not default requirements. Gherkin snippets illustrate wording and may need a Feature wrapper to form a complete `.feature` file.

## Example table

Illustrative request: "let customers cancel their orders". Before the spec is drafted, the reply carries the rows whose outcome depends on how the request is read:

```
# | Rule                     | Example                                   | Outcome                                  | Status
1 | Cancel before shipment   | order paid, not shipped; customer cancels | cancelled; full refund                   | proposed (other reading: refund minus a fee)
2 | No cancel after shipment | order shipped; customer cancels           | rejected; order stays shipped; no refund | proposed (other reading: becomes a return request)
3 | Only the buyer cancels   | another customer cancels the order        | rejected; order unchanged                | settled: <account-ownership decision>
```

The user confirms row 1, corrects row 2 and adds a case nobody asked about:

```
1 | Cancel before shipment            | order paid, not shipped; customer cancels  | cancelled; full refund                                   | agreed
2 | After shipment, cancel is a return | order shipped; customer cancels            | order stays shipped; return request opened; no refund    | agreed (corrected)
3 | Only the buyer cancels            | another customer cancels the order         | rejected; order unchanged                                | settled: <account-ownership decision>
4 | Partial shipment                  | two of three items shipped; customer cancels | unshipped item cancelled and refunded; shipped items stay | agreed (added)
```

These four rows become the spec's scenarios. The table is only for what needed an answer: the spec still gets its main-path scenario, and the refund provider's error codes or the maximum length of a cancellation reason go to lower-layer tests, not to the table.

## Binding without feature files

Where the project declares no binding, the spec's scenario and a test share a name. In the spec tool's format:

```
#### Scenario: After shipment, cancel is a return
- WHEN a customer cancels an order that has shipped
- THEN the order stays shipped
- AND a return request is opened for it
- AND no refund is issued
```

In the test suite, at the layer that observes all three outcomes:

```
test "After shipment, cancel is a return"
  given a shipped order
  when  the customer cancels it
  assert the order status is still shipped
  assert one return request exists for the order
  assert no refund was issued
```

Searching for the scenario name finds the test. Where the framework's naming cannot carry it, note the test's location beside the scenario or in the acceptance report. The shared name makes the test findable; the three assertions are what make it coverage. A scenario with no such test is one line in the acceptance report: `Gap: "Partial shipment" has no test asserting the refund amount.`

## Records and adoption

| Artifact | Role |
| --- | --- |
| Spec tool's main specs | Current requirement intent: rules and agreed scenarios in the tool's supported format. |
| Active change or delta | Proposed behavior and recorded decisions; read with main intent until it is synced or archived. A proposal alone is not agreed acceptance. |
| Archives | History of requirements, decisions and evidence; never a second current authority. |
| Named tests | Without feature files: the executable evidence for each agreed scenario. |
| `.feature`, where adopted | Step detail for the agreed scenarios of the current branch or commit, under the spec scenario's name. |
| Step bindings and runner or generator configuration, where adopted | Versioned setup, actions and assertions, and the tool's inputs. |
| Generated tests, if used | Derived output; regenerate from source, never hand-edit. |

**The adoption record.** A project that uses feature files says so in its instructions or testing guide: which suites are feature-driven (a project may hold both kinds), the feature and step paths, the one command that generates and runs them, and who reads the features or the report. An agent reads this record; it does not infer adoption from a stray `.feature` file or decide it for a task.

**What makes feature files pay.** When the user asks whether to adopt, or to extend adoption to another suite, weigh these and give a recommendation; the decision is theirs.

- For: someone reads the features or a report generated from them to confirm behavior; the flows span several roles or steps and are rerun against a real server; a new scenario is mostly composed from steps that already exist; the owner wants a readable contract that is also executable.
- Against: the features were converted one for one from existing tests; nearly every step line has its own definition, so nothing is reused; nobody reads the features or the report.

When the question comes up and a suite shows the signs against, report that with the numbers. Do not audit suites unasked, and do not migrate one away on your own judgment.

**In a feature-driven project.** Link requirements and features by the project's existing conventions; no registry is needed. A direct Gherkin runner and deterministic generation are both valid; before running generated tests, regenerate from current inputs or verify that committed output matches them. Draft features written before the runner is connected show scenario design, not executable evidence, and the missing connection is a reported gap. Suites that have not been migrated keep their conventions until migration is in scope; do not demand wholesale migration or ask again for setup that is already authorized.

For example, a feature branch changes the maximum reservation duration from 120 to 180 minutes. Record the delta and the decision, update the branch's spec scenario, feature rows, bindings and product together, and leave the archive's 120-minute history alone. After a merge or rollback, reconcile these artifacts; do not pick the newest timestamp or overwrite history to settle a disagreement.

**Spec tool compatibility.** Preserve the installed spec tool's required Markdown structure. A scenario that contains only a link to a feature, or a custom artifact schema, does not by itself pass the tool's validator, sync or archive: check those operations against the installed version before adopting such a representation, and record unresolved integration as a gap. Sync and archive happen only within the task's authorization; report pending sync or archive rather than claiming it happened.

## Step vocabulary

Most of the cost of a feature suite is step code, and most of the saving comes from not writing it twice.

- Write Given steps against the API or service layer, not the screen. State set up through a UI is slow and breaks for unrelated reasons.
- Where domain verbs repeat across scenarios (submit, approve, reject, settle), keep one small shared vocabulary and compose new scenarios from it. Look for an existing step before writing a new one.
- Use Examples rows when several cases follow one rule with different values.
- A step that only one scenario will ever use is fine when the alternative is a vague step with hidden branches.

## Feature wording

- **Given** states the initial context independently for each scenario, **When** the meaningful business event, and **Then** its observable results, including side effects that must not occur. A Background describes context applied afresh to each scenario, not state carried between scenarios.
- Example tables, outlines and shared backgrounds are for understanding; use them only when they help. A journey scenario is appropriate when cross-capability behavior needs proof.
- Where the project can lint feature files, it may enforce a maximum number of Examples rows and reject error codes or implementation detail in steps. This is an option, not a requirement.

### Business event versus UI choreography

For an illustrative rule that only members may reserve a room:

```gherkin
# Poor business wording: describes one screen implementation, not the rule.
Scenario: Reserve a room
  Given I click the Members tab
  When I click #room-7 and then the blue Reserve button
  Then I see a green toast

# Better: a test can prove these outcomes at the appropriate boundary.
Scenario: A member reserves an available room
  Given Mira is a member and room 7 is available for 15:00–16:00
  When Mira reserves room 7 for 15:00–16:00
  Then that interval is reserved for Mira
  And no additional reservation is created for any other room or interval
```

Selectors and navigation belong in test implementation unless the UI interaction is itself the specified contract. A journey may include several meaningful events when their sequence is what needs proof; do not split it into order-dependent scenarios merely to keep one When.

### Business rule versus error enumeration

For an illustrative rule that only members may reserve a room:

```gherkin
# Poor: an error-code catalogue; each row is a boundary-layer test case.
Scenario Outline: Reject invalid reservation requests
  When a reservation request is sent with <input>
  Then the response status is <status>
  And the error code is "<code>"

  Examples:
    | input            | status | code                |
    | no session token | 401    | AUTH_REQUIRED       |
    | room ID "abc"    | 400    | INVALID_ROOM_ID     |
    | start after end  | 400    | INVALID_INTERVAL    |
    | a guest account  | 403    | MEMBERSHIP_REQUIRED |

# Better: one example states the business rule.
Scenario: A guest cannot reserve a room
  Given Sol is a guest and room 7 is available for 15:00–16:00
  When Sol tries to reserve room 7 for 15:00–16:00
  Then the reservation is refused
  And room 7 remains available for 15:00–16:00
```

Each error's status, code, and field belong in a boundary-layer test that sends a real request through the application's entry point; similar errors share one table-driven test.

### Boundary Scenario Outline

Illustrative agreed rule: reservations last at least 30 and at most 120 whole minutes, inclusive. Boundary rows distinguish inclusion from an off-by-one error; they are not a required number of examples.

```gherkin
Scenario Outline: Enforce reservation duration limits
  Given Mira is a member and room 7 is available for the requested interval
  When Mira requests a reservation lasting <minutes> minutes
  Then the request is <result>
  And the number of reservations created is <created>

  Examples:
    | minutes | result   | created |
    | 29      | rejected | 0       |
    | 30      | accepted | 1       |
    | 120     | accepted | 1       |
    | 121     | rejected | 0       |
```

Each row has fresh initial context. Do not let an accepted row consume availability for a later row. Beyond a handful of rows, or when the values are technical, write a table-driven lower-layer test instead.

### Structured inputs

A data table supplies one scenario's structured input; it is not a set of independently executed Examples rows. Illustrative agreed rule: a reservation import containing overlapping intervals is rejected atomically.

```gherkin
Scenario: Reject an overlapping reservation import
  Given Mira is a member and room 7 has no reservations
  When Mira imports these reservations for room 7 on 2026-11-03
    | start | end   |
    | 09:00 | 10:00 |
    | 09:30 | 10:30 |
  Then the import is rejected because the intervals overlap
  And room 7 still has no reservations
```

Use a Doc String when exact multiline business content, such as an agreed notice text, is part of the rule; wire formats such as JSON bodies belong in boundary-layer tests, which assert them semantically unless formatting is part of the agreed contract.

### Background and metadata

Illustrative agreed rule: only a reservation's owner may cancel it. Share short, relevant context; keep scenario-specific state visible. The optional tag below is useful only if the project's existing tooling/report uses it; a stable scenario name can provide traceability on its own.

```gherkin
@reservation-ownership
Feature: Cancel a reservation
  Background:
    Given Mira and Sol are members
    And reservation R7 belongs to Mira and is active

  Scenario: The owner cancels
    When Mira cancels reservation R7
    Then reservation R7 is cancelled

  Scenario: Another member cannot cancel
    When Sol cancels reservation R7
    Then cancellation is rejected
    And reservation R7 remains active and belongs to Mira
```

Background describes fresh initial context for both scenarios. The second scenario does not inherit the first scenario's cancelled reservation. Keep agreement status, decision references, and spec version in existing spec/task metadata when useful; a tag never turns proposed policy into agreed acceptance.
