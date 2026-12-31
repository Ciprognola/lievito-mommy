# The Notion pages, forms and buttons

This is what the Notion workspace is made of. Use it to repair a copy or to build the workspace again. [new-project.md](new-project.md) says when.

A Claude connected to Notion can make everything here except the buttons. The buttons are made in Notion itself, by a person or by a Claude using that person's browser. Replacing the whole text of a page that has buttons can remove them, so change only the part that needs it.

## Pages

Work follows one path: Home, 1. Idea, 2. Prototype, 3. Plan, 4. Build, 5. Release, 6. Review, then back to 1. Idea. The six stages and Library are the only pages directly under Home.

| Page | What it shows | Button |
| --- | --- | --- |
| Home | See [Home](#home) | New idea |
| 1. Idea | Ideas by stage, with where each one fits | New idea |
| 2. Prototype | Ideas in Trying, and milestones in Prototype | New milestone |
| 3. Plan | Milestones in Plan, agreed ideas, and cards to do | |
| 4. Build | Milestones in Build, open pull requests, and the card board | |
| 5. Release | Milestones in Release, published releases, and release summaries | |
| 6. Review | Milestones in Review, and decisions and lessons | New decision |
| Library | How we work, Research, and the five full databases | |
| The plan | See [The plan page](#the-plan-page). It sits inside the milestone's page | |

The databases are Ideas, Milestones, Cards, GitHub, and Decisions and lessons.

### Home
Home answers three questions first: what are we making, where are we, and what is waiting for me. In this order:

1. The bar with the path, and the picture
2. One line on what the project is for
3. You: three short steps and the New idea button, next to the product's clickable mockup with a link to open it full screen
4. Ready for you to try: ideas that Claude has finished or is working on
5. The plan: the current step, and a live bar for each step
6. The six stages, folded, with the milestones that are not done
7. What the project is

Put the most important part first in each row, because columns are expected to stack on a phone. The mockup is a synced block, so replacing the file on Home also updates its copies on other pages.

### The plan page
One page for the milestone that is being worked on. In this order: the current step, a live bar for each step, the cards that are left by step, the open decisions, then the card board and the overview prototype, both folded.

The current step is one synced line, also shown on Home and on 3. Plan. Someone changes it by hand when a step is finished.

### The parts of a stage page
Every stage page has the same parts, in this order:

1. The bar with the path
2. A picture with the current stage marked
3. One line on what the stage is for
4. Three boxes: You, Claude, and Ready to move on when. The page's button is in the You box.
5. Live lists of what is in this stage now
6. A link back, and a link to the next stage

### How an idea moves forward

| Stage of the idea | Whose turn | What happens |
| --- | --- | --- |
| New | A person, then Claude | The person writes the idea and presses Ask Claude. Claude checks it, puts one to three pictures of the design on the idea's page, writes where it fits, then sets it to Trying |
| Trying | A person | Looks at the design on the idea's page. Approve: press Next step, then Ask Claude. Change: comment, then press Ask Claude. Reject: set Stage to Not now |
| Agreed, without a milestone | A person, then Claude | The person presses Ask Claude. Claude designs it properly, adds it to the product's mockup, and links it to the suggested milestone, or makes that milestone |
| Agreed, with a milestone | Nobody | The milestone carries it from here |

The work runs on the Claude of the person whose idea it is. See [Ask Claude](#ask-claude).

### The bar
One synced block that holds the path from Home to 6. Review, with a link to each page. The original is on Home. Paste it as a synced copy at the top of every other page and of the idea and milestone templates, so that one change on Home reaches them all.

## Databases

The names marked * are used by the GitHub workflow and must match exactly.

### Ideas

| Field | Type | Options |
| --- | --- | --- |
| Name | Title | |
| Stage | Select | New, Trying, Agreed, Not now |
| Next step, Make a card | Button | See [Buttons](#buttons) |
| What to do now | Formula | See [Formulas](#formulas) |
| Where it fits | Text | Claude's suggestion for the milestone, and why |
| Ask Claude | Button | See [Ask Claude](#ask-claude) |
| Idea by | Person | Whose idea it is |
| Claude | Select | Asked, Working, Finished. Empty means not asked |
| Milestone | Relation | Milestones, two-way with its Ideas field |
| Cards | Relation | Cards, two-way with its From idea field |
| Go to | Formula | A link to 1. Idea. In Trying, to 2. Prototype. Once Agreed, to 3. Plan |

### Milestones

| Field | Type | Options |
| --- | --- | --- |
| Name | Title | |
| Stage | Select | Prototype, Plan, Build, Release, Review, Done |
| Next step, Make a card | Button | See [Buttons](#buttons) |
| What to do now | Formula | See [Formulas](#formulas) |
| Version | Text | |
| Release date | Date | |
| Ideas | Relation | Ideas, two-way with its Milestone field |
| Cards | Relation | Cards, two-way with its For milestone field |
| Go to | Formula | A link to the page of the current stage. Once Done, to 1. Idea |

On both, show the stage, the buttons, Go to and What to do now at the top of the page.

### Cards
The fields are the form, so there is no page template.

| Field | Type | Options |
| --- | --- | --- |
| Name | Title | |
| Status* | Select | To do*, Doing*, Done* |
| For milestone | Relation | Milestones, two-way with its Cards field |
| From idea | Relation | Ideas, two-way with its Cards field |
| Version* | Text | The step of the plan, such as 0.3. Without it, the card shows under "No step yet" |
| Step | Formula | Turns Version into the name of the step, for the lists on the plan page |
| Part, or the name set in `PART_FIELD`* | Select | One option per part, and one for all parts* |
| Type | Select | Feature, Enhancement, Bug, Setup |
| Area | Text | |
| Size | Select | S, M, L |
| Owner | Select | One option per person |
| Needs first | Relation | Cards |
| Done when | Text | |
| GitHub issue* | URL | |
| Google Drive File | Connection | Optional. Links a card to a private file. See [new-project.md](new-project.md#6-make-a-place-for-private-files) |

### GitHub
Filled in by the workflow. Nobody edits it by hand.

Notion's own GitHub connection was tried on the Plus plan on 2026-12-29. Pasting a pull request link as a preview works, and shows its title and state. The GitHub Pull Requests field asks for a more expensive plan, so the workflow is what connects cards and pull requests.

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
Sets Stage to New. Starts with the bar, then:

```markdown
## The idea

Write it in your own words. One sentence is enough. Claude fills in the rest and asks if something is unclear.

**What is it?**

**Who is it for?**

**How do we know it worked?**

## The design

Claude puts a picture of the design here. It is only something to look at.

## You decide

- **Approve:** press Next step at the top, then Ask Claude. Claude then designs it properly and adds it to the mockup on Home.
- **Change:** write a comment and press Ask Claude.
- **Reject:** set Stage at the top to Not now.

- [ ] Person A agrees
- [ ] Person B agrees

## Claude's check

**What I understood:**

**What we already have:**

**Open questions:**

## Where it fits

**Milestone:**

**Why there:**

**What it needs first:**

**Size:** S, M or L
```

### New milestone
Sets Stage to Prototype. Starts with the bar, then:

```markdown
**Goal:** what people can do when this milestone is finished.

## 2. Prototype

Claude joins the designs of the agreed ideas into one, and puts it here. Nobody writes code while the status is Draft.

| Milestone | Version | Date | Real | Only for show | Status |
| --- | --- | --- | --- | --- | --- |
|  |  |  |  |  | Draft |

- [ ] Person A agrees
- [ ] Person B agrees

## 3. Plan

Claude splits the agreed prototype into items and makes a card for each one. Shared work goes first. One area belongs to one Claude. About a third stays unassigned.

| Item | Area | Size | Needs first | Built by |
| --- | --- | --- | --- | --- |
|  |  |  |  |  |

**Not in this milestone:**

Once agreed, a Claude copies this plan to docs/milestones in GitHub.

## 4. Build

The board and the pull requests are in 4. Build.

## 5. Release

- [ ] Every card is Done or moved to a later milestone
- [ ] Each part is checked by a person
- [ ] A person publishes the release on GitHub
- [ ] The summary below is copied to the page 5. Release

**New:**

**Not in it:**

**Known problem:**

## 6. Review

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

| Button | Where | First action | Second action |
| --- | --- | --- | --- |
| New idea | 1. Idea | Add page to Ideas, with the template New idea. Idea by = Whoever clicked | Open Page added |
| New milestone | 2. Prototype | Add page to Milestones, with the template New milestone | Open Page added |
| New decision | 6. Review | Add page to Decisions and lessons. State = Open, Kind = Decision | Open Page added |
| Ask Claude | Each idea | Edit property on This page: Claude = Asked | |
| Make a card | Each milestone | Add page to Cards. For milestone = This page, Status = To do | Open Page added |
| Make a card | Each idea | Add page to Cards. Name = This page's Name, Status = To do, From idea = This page, For milestone = This page's Milestone | Open Page added |
| Next step | Each idea | Edit property on This page: Stage = the first formula below | |
| Next step | Each milestone | Edit property on This page: Stage = the second formula below | |

### Limits
- Next step only changes the stage. It does not check boxes, make cards or publish anything.
- Make a card works at any stage, so check that the idea is Agreed first. Next step also moves an idea out of New, so do not press it before Claude has checked the idea. From an idea without a milestone, the card has no milestone either.

## Ask Claude

The button only sets the idea's Claude field to Asked. The rest is set up once for each person, so an idea always runs on its owner's Claude, whoever presses the button. Runs count towards that person's normal Claude plan.

**Tested on 2026-12-29:** a press started Claude within seconds and a new idea was finished after 73 seconds. A change after a comment took 83 seconds. An idea that went into the shared mockup took just over 2 minutes, and taking it out again took about one. These tests were done before the design moved into the idea's own page.

**Not tested yet:** a new idea with its design in its own page, two runs at the same time, and a second person's button. The task's own phone notification did not arrive in a test, so use the Notion one below.

Each person needs access to Notion, the Notion connector in their Claude, and these three things:

1. **A scheduled task in their own Claude**, without a schedule and with an API trigger. It looks for ideas where Claude is Asked and Idea by is that person. It sets Claude to Working, does the work for the idea's stage, then sets Finished. It must search for Asked, because the request does not say which idea was pressed. Its instructions are in [ask-claude-task.md](ask-claude-task.md).
2. **A view in Ideas** with the filter Idea by = that person. All tasks also share one view, "Waiting for Claude", with the filter Claude = Asked.
3. **An automation in Ideas** for that view. When Claude is set to Asked, it sends a webhook without any fields:
   - Address: the task's own address, `https://api.anthropic.com/v1/claude_code/routines/<task id>/fire`
   - Header `anthropic-version`: `2023-06-01`
   - Header `Authorization`: `Bearer ` and the task's key

**A notification when Claude is done.** Set this up once for the whole project. In Ideas, open ⚡ and make an automation: when Claude is set to Finished, send a notification to the person in Idea by, with the text "Claude is done with your idea. Open it to decide." It can only be made in Notion itself. In a test on 2026-12-31 it arrived in Notion's Inbox. Whether it also shows on a phone is not confirmed yet.

**The key:** only its owner creates it and pastes it, and only into that header. Never write it in a page, a file, the repository or a chat. It can only start that one task. Assume that anyone who can edit the Ideas database may be able to see it.

| Stage of the idea | What Ask Claude does |
| --- | --- |
| New | Checks it, draws the design as a picture in the idea and suggests where it fits |
| Trying | Changes the design after the comments |
| Agreed | Adds it to the product's mockup, then links it to a milestone, or makes one |
| Not now, with a shared mockup | Takes the idea out of the mockup |
| Anything else | Nothing |

**If an idea stays on Asked:** check that Idea by is filled in. If a request was refused, Notion pauses the automation and shows nothing on the idea. Fix the key, then turn the automation on again.

## Formulas

In buttons and their formulas, pick "This page" and its fields from the editor's suggestions. Typing it as plain text does not work.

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
ifs(prop("Claude") == "Asked" and empty(prop("Idea by")), "You: fill in Idea by, then press Ask Claude again", prop("Claude") == "Asked", "Claude: asked, starting soon", prop("Claude") == "Working", "Claude: working on it", prop("Stage") == "New", "You: write the idea, then press Ask Claude", prop("Stage") == "Trying", "You: look at the design. Approve: press Next step. Reject: set Stage to Not now", prop("Stage") == "Agreed" and empty(prop("Milestone")), "You: press Ask Claude to add it to the mockup and a milestone", prop("Stage") == "Agreed", "It is part of a milestone. Follow it there", "Set aside. Press Next step to pick it up again")
```

What to do now, on a milestone:

```
if(prop("Stage") == "Prototype", "Try the prototype of the whole milestone. When both people agree, press Next step", if(prop("Stage") == "Plan", if(empty(prop("Cards")), "Claude: split the work and make the cards", "You: check the cards and who builds them, then press Next step"), if(prop("Stage") == "Build", "Approve and merge pull requests until every card is Done, then press Next step", if(prop("Stage") == "Release", "Do the last checks and publish, then press Next step", if(prop("Stage") == "Review", "Write what we learned, then press Next step", "Finished. Start the next milestone")))))
```

Step, on a card. Replace the step names with the names in your own plan:

```
ifs(empty(prop("Version")), "No step yet", prop("Version") == "0.1", "0.1 First step", prop("Version") == "0.2", "0.2 Second step", prop("Version") == "1.0", "1.0 Stable", "After 1.0")
```

Add one line for every step in your plan. A version that the formula doesn't name shows under "After 1.0". This formula was tested in a copy on 2026-12-31. If Cards also holds cards of other milestones, let the lists on the plan page show only the cards of this milestone.

Go to, on an idea and on a milestone. Replace each `<address of …>` with the address of that page in your own project. A copied project needs this too, because its formulas still open the old pages.

```
ifs(prop("Stage") == "Trying", link("Open 2. Prototype", "<address of 2. Prototype>"), prop("Stage") == "Agreed", link("Open 3. Plan", "<address of 3. Plan>"), link("Open 1. Idea", "<address of 1. Idea>"))
```

```
ifs(prop("Stage") == "Prototype", link("Open 2. Prototype", "<address of 2. Prototype>"), prop("Stage") == "Plan", link("Open 3. Plan", "<address of 3. Plan>"), prop("Stage") == "Build", link("Open 4. Build", "<address of 4. Build>"), prop("Stage") == "Release", link("Open 5. Release", "<address of 5. Release>"), prop("Stage") == "Review", link("Open 6. Review", "<address of 6. Review>"), link("Start again at 1. Idea", "<address of 1. Idea>"))
```
