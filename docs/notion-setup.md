# Set up the Notion workspace

This is what the Notion workspace is made of. Use it to repair a copy or to build the workspace again. [new-project.md](new-project.md) says when.

A Claude connected to Notion can make everything here except the buttons and the automations. Those are made in Notion itself, by a person or by a Claude using that person's browser. Replacing the whole text of a page that has buttons can remove them, so change only the part that needs it.

**The names here are general.** Part A and Part B stand for the project's parts, and Person A and Person B for the people who own them. Replace them with your own names, also in the formulas. A project with more parts adds one workspace, one option and one line in the formulas for each. The formulas use "Both" for the option for all parts.

## Pages

One shared Home, one workspace for each part, and the Library. Nothing is kept twice: every list is a view of the same databases, and the field Part decides where something shows.

| Page | What it is for |
| --- | --- |
| Home | Manage all parts together: what waits for whom, the shared board, and the way to 1.0 |
| Part A, Part B | The daily work of one part. Its owner can do everything there, and the other person can see it |
| Library | How we work, Research and the full databases |

- **The bar:** one synced block at the top of every page and of both page templates, with links to Home, each part and Library. The original is on Home, so one change there reaches all copies.
- **Part = all parts:** shows on Home and in every workspace.
- **Part is empty:** an idea about how the project is run. It shows in no workspace.

### Home
In this order:

1. The bar and the picture
2. A link to each workspace
3. The button New shared idea
4. Waiting for: the ideas that need someone, grouped by who has to act
5. Board: the cards of the current milestones, for all parts
6. The way to 1.0: each 0.1 step with the progress of each part, and its fixes under it
7. Library, and folded: the product's mockup, what the project is, and the framework

### A workspace
In this order:

1. The bar and the picture
2. The button New idea, which fills in this part
3. Waiting for the owner of this part
4. A link to the part's mockup, if there is one
5. Ideas by status
6. The builds of this part
7. Its board
8. Folded: open pull requests, and closed ideas

### The lists
"Own" means that Part is this part or all parts.

| Where | List | Database and layout | Filter | Grouping and sorting |
| --- | --- | --- | --- | --- |
| Home | Waiting for | Ideas, gallery | Part and Waiting for are not empty | By Waiting for, empty groups hidden |
| Home | Board | Cards, board | Board is not empty | Columns by Status, rows by Board |
| Home | The way to 1.0 | Milestones, table with each part's progress | Product is the product | By Version |
| Workspace | Waiting for the owner | Ideas, list | Own. Waiting for is the owner or both people | |
| Workspace | Ideas | Ideas, list | Own. Status is not Released and not Not now | By Status, empty groups hidden |
| Workspace | Builds | Milestones, table with this part's progress | Product is the product. Stage is not Not planned | By Version |
| Workspace | Board | Cards, board | Own. Board is not empty | Columns by Status |
| Workspace | Open pull requests | GitHub, list | Own. Kind is Pull request, State is Open. A draft shows once it is ready for review | |
| Workspace | Closed ideas | Ideas, list | Own. Status is Released or Not now | |

If the framework has a milestone of its own, leave it out of both boards.

### How an idea moves forward

| Status | Whose turn | What happens |
| --- | --- | --- |
| New | A person, then Claude | The person writes the idea and presses Ask Claude. Claude checks it, puts one to three pictures of the design on the idea's page and writes where it fits |
| Decide | A person | Looks at the design. Yes: press Approve. Change: write a comment and press Ask Claude. No: set Stage to Not now |
| Building | Claude, then a person | After Approve, Claude starts by itself. It adds the idea to its part's mockup, if there is one, and links the milestone. Then a person presses Make a card for each step |
| Check | A person | Every card is Done. Try the result, then press Approve |
| Ready | Nobody | It goes out with its milestone |
| Released | Nobody | Its milestone is released |
| Not now | Nobody | Set aside. Set Stage to New to pick it up again |

The work runs on the Claude of the person whose idea it is. See [Ask Claude](#ask-claude).

### Versions
Each 0.1 step is one milestone, and all parts share it. A fix or an enhancement after its release is a card in the same milestone with its own version, such as 0.1.1. It gets its own line under that step in The way to 1.0.

## Databases

The names marked * are used by the GitHub workflow and must match exactly.

### Ideas

| Field | Type | Options |
| --- | --- | --- |
| Name | Title | |
| Part | Select | One option per part, and one for all parts. Empty for an idea about the framework |
| Stage | Select | New, Decide, Building, Ready, Not now. Set by people, buttons and Claude |
| Status | Formula | The stage, plus Check and Released. The lists use this field |
| Waiting for | Formula | Claude, the owner of the part, both people, or empty |
| What to do now | Formula | One sentence with the next step |
| Idea by | Person | Whose idea it is |
| Claude | Select | Asked, Working, Finished. Empty means not asked |
| Milestone | Relation | Milestones, two-way with its Ideas field |
| Where it fits | Text | Claude's suggestion for the milestone, and why |
| Cards | Relation | Cards, two-way with its From idea field |
| Go to | Formula | A link to the workspace of its part |
| Ask Claude, Approve, Make a card | Button | See [Buttons](#buttons) |

### Milestones

| Field | Type | Options |
| --- | --- | --- |
| Name | Title | |
| Version | Text | |
| Release date | Date | |
| Product | Select | One option for the product and one for the framework. The way to 1.0 shows only the product |
| Stage | Select | Not planned, Prototype, Plan, Build, Release, Review, Done |
| Part A, Part B | Formula | The progress of each part, with a line for each fix |
| What to do now | Formula | One sentence with the next step |
| Go to | Formula | A link to Home |
| Ideas | Relation | Ideas, two-way with its Milestone field |
| Cards | Relation | Cards, two-way with its For milestone field |
| Next step, Make a card | Button | See [Buttons](#buttons) |

On both, show the stage, the buttons, Go to and What to do now at the top of the page. Make one milestone for each 0.1 step up to 1.0 at the start, with the Stage Not planned.

### Cards
The fields are the form, so there is no page template.

| Field | Type | Options |
| --- | --- | --- |
| Name | Title | |
| Status* | Select | To do*, Doing*, Done* |
| For milestone | Relation | Milestones, two-way with its Cards field |
| From idea | Relation | Ideas, two-way with its Cards field |
| Version* | Text | The milestone's version, such as 0.1. For a fix or an enhancement after the release, its own version, such as 0.1.1 |
| Board | Formula | The card's milestone while that is current. The boards show only cards that have a value here |
| Step | Formula | Optional. Turns Version into the name of a step, for a plan page with its own steps |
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

One sentence is enough. Then press Ask Claude at the top.

**What is it?**

**Who is it for?**

**How do we know it worked?**

## The design

Claude puts a picture of the design here. It is only something to look at.

## You decide

- **Yes:** press Approve at the top. Claude goes on by itself.
- **Change it:** write a comment and press Ask Claude.
- **No:** set Stage to Not now.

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

For an idea about all parts, or about the framework, Claude adds a box for each person under "You decide".

### New milestone
Sets Stage to Prototype and Product to the product. Starts with the bar, then this text. The names in angle brackets are links to those pages.

```markdown
**Goal:** what people can do when this milestone is finished.

## Prototype

Claude joins the designs of the agreed ideas into one prototype, and puts it here. Nobody writes code while the status is Draft.

| Milestone | Version | Date | Real | Only for show | Status |
| --- | --- | --- | --- | --- | --- |
|  |  |  |  |  | Draft |

- [ ] Person A agrees
- [ ] Person B agrees

## Plan

Claude splits the agreed prototype into items and makes a card for each one. Shared work goes first. One area belongs to one Claude. About a third stays unassigned.

| Item | Area | Size | Needs first | Built by |
| --- | --- | --- | --- | --- |
|  |  |  |  |  |

**Not in this milestone:**

Once agreed, a Claude copies this plan to docs/milestones in GitHub.

## Build

The board is on <Home>. The pull requests are in each workspace, <Part A> and <Part B>.

## Release

- [ ] Every card is Done or moved to a later milestone
- [ ] Each part is checked by a person
- [ ] A person publishes the release on GitHub
- [ ] The summary below is filled in

**New:**

**Not in it:**

**Known problem:**

## Review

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

Add each lesson or rule change to <Decisions and lessons>.
```

## Buttons

"Page added" is the page that the first action made. Every "Open" action uses Centre peek, a window over the current page.

| Button | Where | First action | Second action |
| --- | --- | --- | --- |
| New idea | Each workspace | Add page to Ideas, with the template New idea. Part = that part, Idea by = Whoever clicked | Open Page added |
| New shared idea | Home | The same, with Part = all parts | Open Page added |
| Ask Claude | Each idea | Edit property on This page: Claude = Asked | |
| Approve | Each idea | Edit property on This page: Stage = the first formula below, Claude = the second | |
| Make a card | Each idea | Add page to Cards. Name = This page's Name, Status = To do, From idea = This page, For milestone = This page's Milestone, Part = This page's Part | Open Page added |
| Make a card | Each milestone | Add page to Cards. For milestone = This page, Status = To do | Open Page added |
| Next step | Each milestone | Edit property on This page: Stage = the third formula below | |

### Limits
- Next step only changes the stage. It does not check boxes, make cards or publish anything.
- Approve does not check that every card is Done, so press it a second time only when the status is Check.
- Make a card on a milestone leaves Part empty. Fill it in, or the card shows only on Home and counts for no part. A card without a milestone shows on no board.
- No button fills in Version. Type it on the card.

## Ask Claude

The button only sets the idea's Claude field to Asked. The rest is set up once for each person, so an idea always runs on its owner's Claude, whoever presses the button. Runs count towards that person's normal Claude plan.

**Tested on 2026-12-31, on a computer:** a new idea for each of two parts, finished in 1 to 1.5 minutes. A change after a comment. An approval, which started Claude by itself and took about 2 minutes with a mockup. Taking a rejected idea out of the mockup.

**Not tested yet:** the pages on a phone, the second Approve, two runs at the same time, and a second person's button. The task's own phone notification did not arrive in a test, so use the Notion one below.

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
| Decide | Changes the design after the comments |
| Building | Adds it to its part's mockup, if there is one, then links it to an existing milestone. A milestone that was Not planned moves to Prototype |
| Not now, with a shared mockup | Takes the idea out of the mockup |
| Anything else | Nothing |

**If an idea stays on Asked:** check that Idea by is filled in. If a request was refused, Notion pauses the automation and shows nothing on the idea. Fix the key, then turn the automation on again.

## Formulas

In buttons and their formulas, pick "This page" and its fields from the editor's suggestions. Typing it as plain text does not work.

Approve, for Stage:

```
lets(s, This page.Stage, ifs(s == "Decide", "Building", s == "Building", "Ready", s))
```

Approve, for Claude. This starts Claude by itself after the first yes:

```
if(This page.Stage == "Decide", "Asked", This page.Claude)
```

Next step on a milestone:

```
lets(s, This page.Stage, ifs(s == "Prototype", "Plan", s == "Plan", "Build", s == "Build", "Release", s == "Release", "Review", s == "Review", "Done", s == "Done", "Done", "Prototype"))
```

Status, on an idea:

```
ifs(prop("Stage") == "Not now", "Not now", prop("Stage") == "New" or empty(prop("Stage")), "New", prop("Stage") == "Decide", "Decide", prop("Milestone").some(current.prop("Stage") == "Review" or current.prop("Stage") == "Done"), "Released", prop("Stage") == "Ready", "Ready", length(prop("Cards")) > 0 and prop("Cards").every(current.prop("Status") == "Done"), "Check", "Building")
```

Waiting for, on an idea:

```
ifs(prop("Claude") == "Asked" or prop("Claude") == "Working", "Claude", ["New", "Decide", "Check"].includes(prop("Status")) or (prop("Status") == "Building" and empty(prop("Cards"))), ifs(prop("Part") == "Part B", "Person B", prop("Part") == "Both", "Both of you", "Person A"), "")
```

What to do now, on an idea:

```
ifs(prop("Claude") == "Asked" and empty(prop("Idea by")), "Fill in Idea by, then press Ask Claude again", prop("Claude") == "Asked", "Claude starts in a moment", prop("Claude") == "Working", "Claude is working on it", prop("Status") == "New", "Write the idea, then press Ask Claude", prop("Status") == "Decide", "Look at the design below, then press Approve", prop("Status") == "Building" and empty(prop("Milestone")), "Press Ask Claude to put it in a milestone", prop("Status") == "Building" and empty(prop("Cards")), "Press Make a card for each step", prop("Status") == "Building", "Being built. Its cards are on the board", prop("Status") == "Check", "Try it. If it works, press Approve", prop("Status") == "Ready", "Nothing. It goes out with its milestone", prop("Status") == "Released", "Nothing. It is released", "Set aside. Set Stage to New to pick it up again")
```

What to do now, on a milestone:

```
ifs(prop("Stage") == "Not planned", "Press Next step when you start planning it", prop("Stage") == "Prototype", "Try the prototype. When both people agree, press Next step", prop("Stage") == "Plan" and empty(prop("Cards")), "Claude splits the work and makes the cards", prop("Stage") == "Plan", "Check the cards and who builds them, then press Next step", prop("Stage") == "Build", "Merge pull requests until every card is Done, then press Next step", prop("Stage") == "Release", "Do the last checks and publish, then press Next step", prop("Stage") == "Review", "Write what we learned, then press Next step", "Released. Fixes get a version such as 0.1.1")
```

The progress of Part A, on a milestone. Make the same for each part:

```
lets(cs, prop("Cards").filter(current.prop("Part") == "Part A" or current.prop("Part") == "Both"), main, cs.filter(not test(current.prop("Version"), "^[0-9]+[.][0-9]+[.][0-9]+")), fix, cs.filter(test(current.prop("Version"), "^[0-9]+[.][0-9]+[.][0-9]+")), n, length(main), d, length(main.filter(current.prop("Status") == "Done")), k, if(n == 0, 0, floor(d * 5 / n)), if(prop("Stage") == "Not planned", "Not planned yet", if(n == 0, "No cards yet", repeat("●", k) + repeat("○", 5 - k) + " " + format(d) + " of " + format(n)) + fix.map(current.prop("Version")).unique().sort().map(lets(v, current, "\n" + v + ": " + format(length(fix.filter(current.prop("Version") == v and current.prop("Status") == "Done"))) + " of " + format(length(fix.filter(current.prop("Version") == v))))).join("")))
```

Board, on a card:

```
lets(m, prop("For milestone").first(), if(empty(m) or m.prop("Stage") == "Not planned" or (m.prop("Stage") == "Done" and prop("Status") == "Done"), "", m.prop("Name")))
```

Go to, on an idea and then on a milestone. Replace each `<address of …>` with the address of that page in your own project. A copied project needs this too, because its formulas still open the old pages.

```
ifs(prop("Part") == "Part A", link("Part A workspace", "<address of Part A>"), prop("Part") == "Part B", link("Part B workspace", "<address of Part B>"), link("Home", "<address of Home>"))
```

```
link("Home", "<address of Home>")
```

Step, on a card. Only needed for a plan page with its own steps. Replace the step names with your own, and add one line for every step, because a version that the formula doesn't name shows under "After 1.0":

```
ifs(empty(prop("Version")), "No step yet", prop("Version") == "0.1", "0.1 First step", prop("Version") == "0.2", "0.2 Second step", prop("Version") == "1.0", "1.0 Stable", "After 1.0")
```
