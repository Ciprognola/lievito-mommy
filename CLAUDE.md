# Working rules

These rules apply to every Claude and every person working in this repository.

## Before you write code
- Read the current plan in `docs/milestones/`. Build only what it contains.
- Work from one GitHub issue at a time. If there is no issue, ask your person.
- If something is unclear or missing from the plan, ask. Do not fill the gap with a guess.
- Put new ideas in a new issue. Do not add them to the current work.

## Branches and pull requests
- Use one issue, one branch and one pull request.
- Name branches `android/<issue>-<short-name>`, `web/...`, `shared/...` or `docs/...`.
- Open pull requests as drafts and fill in the template. Say what you tested and what you did not.
- Do not mix `android/` and `web/` changes in one pull request.
- Changes to `shared/` or to this file get their own pull request, because they affect both apps.
- Never merge, approve, publish a release or push to `main`. People do that.
- Never skip or weaken a test to make a check pass.

## Versions
- `v0.1.0` marks a milestone and is released when both apps are ready.
- `android-v0.1.1` and `web-v0.1.1` mark fixes to one app.

## Safety
- Never commit passwords, keys or tokens. Use GitHub secrets.
- Do not put personal details in code, issues or test data.

## Keep the record
- When a rule here causes a problem, say so in the pull request, so that the milestone review can change it.
