# Working rules

These rules apply to every Claude and every person working in this repository. They are general. What is specific to this project, such as its parts, people and approvals, is in [PROJECT.md](PROJECT.md). Read that first.

## Before you write code
- Read the current plan in `docs/milestones/`. Build only what it contains.
- Work from one GitHub issue at a time. If there is no issue, ask your person.
- If something is unclear or missing from the plan, ask. Do not fill the gap with a guess.
- Put new ideas in Notion, with the New idea button. If you cannot reach Notion, open an issue. Do not add them to the current work.

## When there is a new idea
A person presses Ask Claude on the idea, or tells Claude in a chat. The Claude of the person whose idea it is does the work.

1. Check it: write what you understood, what already exists, and your open questions on the idea's page. Never change the person's own words or write as if you were them. Never invent a fact: ask instead.
2. Show the design of that one idea as a picture on its own page. It is only something to look at, so write no code and leave the product's mockup as it is. A small and quick model is enough.
3. Suggest where it fits: the milestone, why there, what it needs first and its size. Suggest only milestones that exist. Then set the idea to Decide.
4. A person looks at it and decides: approve, change or reject. Only a person approves or rejects an idea.
5. After that yes, design it properly and add it to the mockup of its part, if there is one. Then link it to its milestone.

The picture helps people decide on one idea. The milestone's prototype joins the agreed ideas, and both people agree on it before anyone writes code.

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
- Open pull requests as drafts and fill in the template. Say what you tested and what you did not. Mark one as ready only when nothing is left to do but approve it.
- Do not mix changes to two parts in one pull request.
- Changes to shared work or to these rules get their own pull request, because they affect everyone.
- The other Claude reviews your pull request where it can. Its review is advice, not approval.
- `PROJECT.md` says which person approves.
- Never merge, approve, publish a release or push to `main`. People do that.
- Never skip or weaken a test to make a check pass.
- Say that something is finished only after you checked the result. If a step failed or was skipped, say that first.

## Versions
- `v0.1.0` marks a milestone and is released when every part is ready.
- `<part>-v0.1.1` marks a fix to one part.
- `framework-v1.0` marks a version of these rules and templates.

## Where things go
Ask who may see it. If you are not sure, treat it as private and ask your person.

| Place | What goes there | Who can see it |
| --- | --- | --- |
| GitHub | Code, rules, agreed plans, agreed prototypes, invented test data | Everyone, when the repository is public |
| Notion | Ideas, plans, cards, decisions, research, and links to private files | Members of the workspace |
| Google Drive | Personal files, photos, backups, large files, and anything that cannot be public | Only the people the folder is shared with |
| None of them | Passwords, keys, tokens and recovery codes | Only their owner |

- When a prototype goes to GitHub, replace real names with general ones first.
- Notion links to a private file and does not hold a copy. It does keep the file's name, so keep private details out of file names. Never put that link, or what the file says, in GitHub.
- Work only in the project's own Drive folder, even if you can open other files.
- Never change who can see a file or folder. People do that.
- Someone else's personal files go in only when that person agrees.

## Safety
- Never commit passwords, keys or tokens. Use GitHub secrets.
- Do not put personal details in code, issues or test data.

## Keep the record
- Keep these rules general. Put anything specific to this project in `PROJECT.md`.
- When a rule here causes a problem, say so in the pull request, so that the milestone review can change it.
