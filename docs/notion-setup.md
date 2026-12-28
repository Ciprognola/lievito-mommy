# The Notion pages, forms and buttons

This is what the Notion workspace is made of. Use it to repair a copy or to build the workspace again. [new-project.md](new-project.md) says when.

A Claude connected to Notion can make everything here except the buttons. The buttons are made in Notion itself, by a person or by a Claude using that person's browser. Replacing the whole text of a page that has buttons can remove them, so change only the part that needs it.

## Pages

| Page | What it holds |
| --- | --- |
| Home | What the project is, its status, the nine steps, release summaries |
| Ideas and prototypes | The ideas, as a board by stage |
| Research | Questions, answers and sources |
| How we work | The framework, and the guide for a new project |

Five databases sit under Home: Ideas, Milestones, Cards, GitHub, Decisions and lessons.

### Navigation bar
One synced block, with its original at the top of Home. Paste it as a synced copy at the top of every other page and of the idea and milestone templates. It holds links to every page and database, and a row with four buttons: New idea, New milestone, New card, New decision. Set the pages to full width, or the button names are cut short.

### The nine steps on Home

| Step | Where | What you do |
| --- | --- | --- |
| 1. Start | Home | See where the project stands |
| 2. Write an idea | Ideas and prototypes | Press New idea and fill it in. Press Next step until it is Agreed |
| 3. Agree the prototype | Milestones | Press New milestone, add the prototype and agree it. Then press Next step |
| 4. Split the work | Milestones | Check who builds what under Plan. Then press Next step |
| 5. Make the cards | Cards | Press New card for each item, or Make a card on an agreed idea |
| 6. Build, review, merge | GitHub | Approve and merge. The card moves by itself |
| 7. Release | Milestones | Run the last check and publish on GitHub. Then press Next step |
| 8. Review | Milestones | Fill in Review. Press New decision for each thing to change next time |
| 9. Use it again | How we work | Start the next project from there |

## Databases

The names marked * are used by the GitHub workflow and must match exactly.

### Ideas

| Field | Type | Options |
| --- | --- | --- |
| Name | Title | |
| Stage | Select | New, Trying, Agreed, Not now |
| Next step, Make a card | Button | See [Buttons](#buttons) |
| What to do now | Formula | See [Formulas](#formulas) |
| Milestone | Relation | Milestones, two-way |

### Milestones

| Field | Type | Options |
| --- | --- | --- |
| Name | Title | |
| Stage | Select | Prototype, Plan, Build, Release, Review, Done |
| Next step | Button | See [Buttons](#buttons) |
| What to do now | Formula | See [Formulas](#formulas) |
| Version | Text | |
| Release date | Date | |
| Ideas | Relation | Ideas, two-way |

### Cards
The fields are the form, so there is no page template.

| Field | Type | Options |
| --- | --- | --- |
| Name | Title | |
| Status* | Select | To do*, Doing*, Done* |
| Milestone | Select | One option per milestone |
| Version* | Text | |
| Part, or the name set in `PART_FIELD`* | Select | One option per part, and one for all parts* |
| Type | Select | Feature, Enhancement, Bug, Setup |
| Area | Text | |
| Size | Select | S, M, L |
| Owner | Select | One option per person |
| Needs first | Relation | Cards |
| Done when | Text | |
| GitHub issue* | URL | |

### GitHub
Filled in by the workflow. Nobody edits it by hand.

| Field | Type | Options |
| --- | --- | --- |
| Name* | Title | |
| Kind* | Select | Pull request*, Release* |
| State* | Select | Draft*, Open*, Merged*, Closed*, Released* |
| Part, or the name set in `PART_FIELD`* | Select | The same as in Cards* |
| Version* | Text | |
| Link* | URL | |
| Updated* | Date | |
| Card* | Relation | Cards |

### Decisions and lessons
The fields are the form, so there is no page template.

| Field | Type | Options |
| --- | --- | --- |
| Name | Title | |
| Kind | Select | Decision, Lesson |
| State | Select | Open, Decided |
| Date | Date | |
| Why | Text | |
| For the next project | Text | |

## Page templates

### New idea
Sets Stage to New. Starts with the navigation bar, then:

```markdown
## The idea

**What is it?**

**Who is it for?**

**How do we know it worked?**

## Try it

Put pictures or a small prototype here, and leave comments.

**Keep:**

**Change:**

**Drop:**

## Agree

- [ ] Person A agrees
- [ ] Person B agrees
```

### New milestone
Sets Stage to Prototype. Starts with the navigation bar, then:

```markdown
**Goal:** what people can do when this milestone is finished.

## 1. Prototype

Put the HTML prototype here. Nobody writes code while the status is Draft.

| Milestone | Version | Date | Real | Only for show | Status |
| --- | --- | --- | --- | --- | --- |
|  |  |  |  |  | Draft |

- [ ] Person A agrees
- [ ] Person B agrees

## 2. Plan

Shared work goes first. One area belongs to one Claude. About a third stays unassigned.

| Item | Area | Size | Needs first | Built by |
| --- | --- | --- | --- | --- |
|  |  |  |  |  |

**Not in this milestone:**

Once agreed, a Claude copies this plan to docs/milestones in GitHub.

## 3. Build

Press New card for each item. The board is in Cards and the pull requests are in GitHub.

## 4. Release

- [ ] Every card is Done or moved to a later milestone
- [ ] Each part is checked by a person
- [ ] A person publishes the release on GitHub
- [ ] The summary below is copied to Home

**New:**

**Not in it:**

**Known problem:**

## 5. Review

| Question | Answer |
| --- | --- |
| How many cards were planned, and how many finished? |  |
| How many days from plan to release? |  |
| What slowed us down? |  |
| Did two items touch the same area, or did one Claude wait? |  |
| What did a Claude get wrong? |  |
| How many pull requests were sent back, and why? |  |
| How many fixes were needed after the release? |  |
| Has Notion, GitHub or Claude added something worth using? |  |
| Which rule changes? |  |

Press New decision for each lesson or rule change.
```

## Buttons

"Page added" is the page that the first action made. Every "Open" action uses Centre peek, a window over the current page.

### In the navigation bar

| Button | First action | Second action |
| --- | --- | --- |
| New idea | Add page to Ideas, with the template New idea | Open Page added |
| New milestone | Add page to Milestones, with the template New milestone | Open Page added |
| New card | Add page to Cards. Status = To do, Milestone = the current one | Open Page added |
| New decision | Add page to Decisions and lessons. State = Open, Kind = Decision | Open Page added |

### On each idea

| Button | Actions |
| --- | --- |
| Next step | Edit property on This page: Stage = the first formula below |
| Make a card | Add page to Cards, with Name = the idea's name, Status = To do, Milestone = the current one. Then open Page added |

### On each milestone

| Button | Actions |
| --- | --- |
| Next step | Edit property on This page: Stage = the second formula below |

### Limits
- New card and Make a card always fill in the same milestone. Change it in both buttons when work moves to the next one.
- Next step only changes the stage. It does not check boxes, make cards or publish anything.
- Make a card works at any stage, so check that the idea is Agreed first.
- A card made from an idea does not link back to it.

## Formulas

In the two button formulas, pick "This page" from the editor's suggestions. Typing it as plain text does not work.

Next step on an idea:

```
lets(s, This page.Stage, ifs(s == "Not now", "New", s == "New", "Trying", "Agreed"))
```

Next step on a milestone:

```
lets(s, This page.Stage, ifs(s == "Prototype", "Plan", s == "Plan", "Build", s == "Build", "Release", s == "Release", "Review", s == "Review", "Done", s == "Done", "Done", "Prototype"))
```

What to do now, on an idea:

```
if(prop("Stage") == "New", "Fill in the three questions, then press Next step", if(prop("Stage") == "Trying", "Try it and comment. When you both like it, press Next step", if(prop("Stage") == "Agreed", "Press Make a card, or choose the milestone it belongs to", "Set aside. Change Stage to New to pick it up again")))
```

What to do now, on a milestone:

```
if(prop("Stage") == "Prototype", "Try the prototype. When both people agree, press Next step", if(prop("Stage") == "Plan", "Split the items and make the cards, then press Next step", if(prop("Stage") == "Build", "Approve and merge pull requests until every card is Done, then press Next step", if(prop("Stage") == "Release", "Do the last checks and publish, then press Next step", if(prop("Stage") == "Review", "Write what we learned, then press Next step", "Finished. Start the next milestone")))))
```
