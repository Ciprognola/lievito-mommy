# Working rules

These rules apply to every Claude and every person working in this repository. They are general. What is specific to this project, such as its parts, people and approvals, is in [PROJECT.md](PROJECT.md). Read that first.

## Before you write code
- Read the current plan in `docs/milestones/`. Build only what it contains.
- Work from one GitHub issue at a time. If there is no issue, ask your person.
- If something is unclear or missing from the plan, ask. Do not fill the gap with a guess.
- Put new ideas in a new issue. Do not add them to the current work.

## Splitting a release between two Claudes
- Every item has one area and a size (S, M or L) in the milestone plan, and one owner before anyone starts it. An area is a folder or feature that one Claude can change alone.
- Two items in progress never touch the same area. If yours needs a file in the other Claude's area, stop and write it on the issue.
- Shared work comes first: data formats, common rules, dependencies and settings. One Claude builds it, the other Claude reviews it, and items that need it start after it is merged.
- Items that depend on each other go to the same Claude, in order.
- Have at most two items open: one being built and one waiting for review.
- When you finish, take the next unassigned item from the plan whose area is free. Put your person's name on it before you start.
- The other Claude cannot see your chat. Write decisions, blockers and handovers on the issue or pull request.

## Branches and pull requests
- Use one issue, one branch and one pull request.
- Every pull request targets `main`. One that targets another branch shows as merged without reaching `main`.
- Name branches `<part>/<issue>-<short-name>`, with a part from `PROJECT.md`, or `docs/...`.
- Open pull requests as drafts and fill in the template. Say what you tested and what you did not.
- Do not mix changes to two parts in one pull request.
- Changes to shared work or to these rules get their own pull request, because they affect everyone.
- The other Claude reviews your pull request where it can. Its review is advice, not approval.
- `PROJECT.md` says which person approves.
- Never merge, approve, publish a release or push to `main`. People do that.
- Never skip or weaken a test to make a check pass.

## Versions
- `v0.1.0` marks a milestone and is released when every part is ready.
- `<part>-v0.1.1` marks a fix to one part.
- `framework-v1.0` marks a version of these rules and templates.

## Safety
- Never commit passwords, keys or tokens. Use GitHub secrets.
- Do not put personal details in code, issues or test data.

## Keep the record
- Keep these rules general. Put anything specific to this project in `PROJECT.md`.
- When a rule here causes a problem, say so in the pull request, so that the milestone review can change it.
