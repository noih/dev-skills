---
name: corp-release
description: Release a system to an environment the customer can reach, under the organization's release procedure. Use before releasing or deploying to an environment that is customer-facing or whose customer access is not recorded. Classify the environment, publish a version of each changed repository through its release script, and record versions and changes on the deployment ticket. Not for known internal environments, package publishing, app-store submission or contract deliverables.
---

# Corp Release

A **customer-facing** environment is one the customer can touch. Every change that reaches one leaves a **trail**: deployment ticket → version per repository → commit → changes → deployment result. An internal environment needs no trail.

The project's instructions (`AGENTS.md` or the file it points to) are the record of what is project-specific: which environments are customer-facing, where the deployment ticket lives, and how to deploy. Read them first.

## 1. Classify the environment

The same hosting can be internal in one project and customer-facing in another, so its name or provider decides nothing. Only the project's record or the user does.

- The record lists the target environment clearly: follow it.
- The record is missing, unclear or contradicts what the user just said: ask the user "Can the customer reach `<environment>`?" and wait for the answer. Then write that environment's classification into the project's instructions, so the next release has it. Record only what the user confirmed.
- Internal: this procedure ends here. Carry on with the deployment the user asked for.

## 2. Find the deployment ticket

The project manager opens a ticket for each deployment day in the project's tracker, titled with the deployment date. Find it there. When none exists, ask the user for the ticket and carry on with steps 3 to 5 meanwhile; the ticket is the project manager's to create.

## 3. Give every repository a release script

Each repository publishes through its release script, so that the checks run the same way every time. Publishing or tagging by hand skips them.

A repository's existing script serves when it refuses to publish unless all of these hold, and offers a `--dry-run` that runs every check and publishes nothing:

- the current branch is the default branch;
- tracked files have no uncommitted changes;
- the local commit is the one the remote has for that branch;
- the version is `x.y.z`, `1.0.0` for the first release and higher than every published release after that;
- the branch has commits since the latest release;
- no tag of that version exists yet;
- a release note is given.

When a repository being released has no such script, install one before anything else:

1. Copy [`scripts/release.sh`](scripts/release.sh) from this skill to the repository's `scripts/release.sh`, executable. It publishes a GitHub release with the `gh` CLI and expects the default branch to be `main`; adapt it first when the repository differs.
2. Add `/release-note*.md` to `.gitignore`.
3. Run `./scripts/release.sh --help` to see it start.
4. Commit the two files on their own and bring them to the default branch the way the project merges changes.

## 4. Decide what is released

For each repository, read its latest published release and compare that tag with the default branch.

- No commits since the tag: nothing to release. Note it for the ticket as "no changes".
- Otherwise it gets a new version. Versions are independent per repository and start at `1.0.0`. Where the project has no versioning rule, a fix raises the patch number, a new feature the minor, an incompatible change the major.

Any change that reaches a customer-facing environment gets a version, however small. A one-line fix after `1.0.0` is `1.0.1`.

When this is a retry, or a release was published earlier and is deployed now, read back the existing releases and the ticket's comments first. A repository already released in this round is "released", and only the missing actions are done.

## 5. Write the release note

Write one note per repository in `release-note.md` at its root, which is git-ignored, and pass it with `--note-file`.

- Describe this repository's changes only. A feature that spans repositories is told from each repository's own side: the API field in the server's note, the new column in the app's.
- Write for a reader outside the repository. Say what changed in terms of what a user or caller sees, and explain an internal code name in a phrase the first time it appears.
- Give the ticket key for every change that has one.
- Group changes under a heading per ticket or topic.

Use the language of the project's existing release notes and tickets.

## 6. Publish

1. Run the script with `--dry-run` in each repository and show the user the output: repository, version, commit and note.
2. Publish after the user confirms, unless they already approved publishing these versions. A release is visible to everyone with access to the repository, and its tag is what gets deployed.

The script refuses when the local branch is not what the remote has. When pushing is the user's step, say which branches are ready and wait for the push.

When one repository fails, the others stay as they are. Report each repository as released or failed, fix the cause, and publish only what is missing.

## 7. Deploy the tag

Whoever deploys, deploys from the tag just published, following the project's deployment procedure. A branch can move after the release, so deploying from one breaks the trail.

- Deployment is the user's step: give them the tag of each repository and wait for their word that it ran.
- Deployment is yours: get the user's go-ahead first, unless they already gave it for this release.

Then check, read-only, for each repository that the release is published, that its tag points at the intended commit, and that the deployment ran from that tag and succeeded. Keep the completion time for the ticket.

## 8. Record on the ticket

The ticket is written once the round is done: every repository in it released, deployed and checked. Until then it gets no comment and keeps its state, and the user hears what is still open.

Add one comment per deployment, covering every repository in it. A second deployment on the same day adds a second comment to the same ticket.

The comment stands on its own. A reader without access to a private repository sees a "not found" page behind every release link, so the links support the comment and never replace its content. It holds:

- each released repository with its version, short commit and release link;
- each repository that was not released, and why;
- the changes, summarized for the ticket's readers, with ticket keys;
- when the deployment finished and its result.

Then move the ticket to the project's review state and hand it to the project manager, following the project's convention for who that is, or else by assigning it to the person who opened the ticket. Marking it completed is the project manager's step.

Tracker mechanics follow the `issue-tracking` skill when it is installed.

## Out of scope

Formal deliverables under a contract schedule, such as integration and verification reports, are delivered by email and are not recorded through this procedure.
