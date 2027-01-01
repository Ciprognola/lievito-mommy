# Set up the Notion workspace

This is what the Notion workspace is made of. Use it to repair a copy or to build the workspace again. [new-project.md](new-project.md) says when. The formulas are in [notion-formulas.md](notion-formulas.md).

A Claude connected to Notion can make everything here except the buttons, the automations and the bar display of a number. Those are made in Notion itself, by a person or by a Claude using that person's browser. Replacing the whole text of a page that has buttons can remove them, so change only the part that needs it.

**The names here are general.** Part A and Part B stand for the project's parts, and Person A and Person B for the people who own them. Replace them with your own names, also in the formulas. The option for all parts is called "Both". A project with more parts adds one page, one option and one line in the formulas for each.

**A release, a milestone and a build are the same thing:** one 0.1 step. Milestones is the name of the database, and the texts in Notion say build.

## How the work flows

### From an idea to a card

| Step | Who | What happens |
| --- | --- | --- |
| 1. You write it | A person | Writes one sentence and presses Ask Claude |
| 2. Claude draws it | Claude | Puts a picture of the design in the idea, checks it and suggests a release |
| 3. You decide | A person | Yes: press Approve. Change: write a comment and press Ask Claude. Another release: choose it under Milestone, then press Approve. No: set Stage to Not now |
| 4. Claude plans it | Claude | Starts by itself after Approve. Puts the idea in its release, makes one to four cards and fills in the release's page |
| 5. It is built | Claude | The cards move to Done on the board, after a person starts the release |
| 6. You try it | A person | Tries the result and presses Approve again. It goes out with its release |

The top of each idea shows these steps live: the current one, who acts, what to do now, and its release with its cards. The work runs on the Claude of the person whose idea it is. See [Ask Claude](#ask-claude).

While Claude works, the top also lists its small steps and the time of the last change. A person can keep the page open, and it updates by itself.

An idea can go into any release that is not closed, by its size and by what is already planned. If it depends on something that no card makes yet, Claude makes a card for that too, in the same release. The rules are in [CLAUDE.md](../CLAUDE.md), and the exact steps in [ask-claude-task.md](ask-claude-task.md).

### From planning to a closed release
The field Phase shows where a release is. Nobody sets it by hand.

| Phase | When | What happens |
| --- | --- | --- |
| Backlog | A lower version is not closed yet | Approved ideas and their cards can already go in |
| Planning | It is the lowest version that is not closed | People approve ideas until there is enough. Holds shows how much is in it, such as "2 small, 1 large" |
| Building | A person pressed Start or close | The cards move to Done. New features go to a later release |
| Ready to close | Every card is Done | People do the checks on the page, publish the release on GitHub, then press Start or close |
| Closed | A person pressed it again | The next version is in Planning by itself |

Closing in Notion publishes nothing on GitHub. A fix after the release is a card in the closed milestone, with its own version such as 0.1.1. It shows on the board and does not open the milestone again.

After each approved idea, Claude fills in the release's page: a picture of its goal and pictures of its screens. Its cards show there by themselves. Questions that are still open stand in the card they concern, with a line for the answer. A person answers them there before anyone builds that card. Ticking boxes, agreeing on the prototype, and starting or closing stay with people.

To reject an idea that was already approved, set Stage to Not now and press Ask Claude. Cards that nobody started leave the release and the board, and stay linked to the idea. Cards that are being built or done stay where they are, and so does a card that another idea needs first. To bring the idea back, set Stage to Decide and press Approve. It gets the same cards again.

## Pages

Nothing is kept twice: every list is a view of the same databases, and the field Part decides where something shows. Part "Both" shows on Home and in every workspace. An idea without a Part is about how the project is run, and shows on Framework.

| Page | In this order |
| --- | --- |
| Home | Picture tiles for the main pages, with their progress. New shared idea. The way to 1.0, with a bar for the whole project and for each part. The release we are on. Your turn. The board. Folded: every release with its fixes, the mockup, about the project, How the tiles work |
| Part A, Part B | New idea, which fills in this part. The release we are on. Your turn. The part's mockup, if there is one. Its ideas by step. Its board. Folded: its releases, open pull requests and closed ideas |
| Road to 1.0 | The bars, and every release as a card with its picture, phase and progress |
| Board | All cards, with one tab for all parts and one for each part |
| Framework | How the project is run, its own steps, and the ideas without a Part |
| Library | How we work, Research, Decisions and lessons, and the full databases |

- **The bar on top:** one synced block on every page and in both page templates, with links to Home, each part, Board and Road to 1.0. Keep it to five links, because on a phone it wraps.
- **Where to? at the bottom:** one synced block with the tiles, on every page. A tile opens wherever you press it. A link inside a coloured box looks like a button, but only its words react, so don't use one as a button.
- **The tiles:** each tile is a page of the database Places, which sits folded on Home under How the tiles work. Part A, Part B, Road to 1.0, Board and Framework are pages of that database.
- **How an idea becomes a card:** the six steps as a picture, in a folded synced block on Home and in each workspace.
- The original of every synced block is on Home, so one change there reaches all copies.
- **Pictures:** Notion loads them from `docs/notion-pictures` in the repository, at a fixed commit. Names that start with `own-` belong to the project. All others are general.

### The lists
"Own" means that Part is this part or Both.

| Where | List | Database and layout | Filter | Grouping and sorting |
| --- | --- | --- | --- | --- |
| Home, bottom of every page | Tiles | Places, gallery | | By Order |
| Home, Road to 1.0 | Bars | Places, table with Progress and Now | Counts is All parts or a part | By Order |
| Home, workspaces | The release we are on | Milestones | Product is the product. Phase is not Backlog and not Closed | |
| Home | Your turn | Ideas, gallery | Part and Waiting for are not empty | By Waiting for, empty groups hidden |
| Home, Board | Board | Cards, board | Board is not empty | Columns by Status, rows by Board |
| Home | Every release to 1.0 | Milestones, table with each part's progress and Cards done | Product is the product | By Version |
| Road to 1.0 | Every release | Milestones, with Phase, Ideas, Holds and Progress | Product is the product | By Version |
| Workspace | Your turn | Ideas, list | Own. Waiting for is the owner or both people | |
| Workspace | Ideas | Ideas, list | Own. Status is not Released and not Not now | By Step, empty groups hidden |
| Workspace | Board | Cards, board | Own. Board is not empty | Columns by Status, rows by Board |
| Workspace | Releases | Milestones, table with this part's progress, Phase and Cards done | Product is the product | By Version |
| Workspace | Open pull requests | GitHub, list | Own. Kind is Pull request, State is Open. A draft shows once it is ready for review | |
| Workspace | Closed ideas | Ideas, list | Own. Status is Released or Not now | |
| Framework | Ideas about the framework | Ideas, list | Part is empty. Status is not Released and not Not now | By Step, empty groups hidden |
| Milestones | Backlog: builds | Table, read by Ask Claude | Product is the product | By Version |
| Cards | Backlog: open cards | Table, read by Ask Claude | Status is not Done. For milestone is not empty | By Version |
| Milestones | Backlog: framework builds | Table, read by Ask Claude | Product is the framework | By Version |

**Work on the framework:** its milestones have the Product and the Place of the framework. Its cards have "Framework" in the field Milestone, and the boards leave those cards out. Keep one empty framework milestone ready behind the one being built, or an idea about the framework has nowhere to go.

## Databases

The names marked * are used by the GitHub workflow and must match exactly.

### Ideas

| Field | Type | Options |
| --- | --- | --- |
| Name | Title | |
| Part | Select | One option per part, and Both. Empty for an idea about the framework |
| Stage | Select | New, Decide, Building, Ready, Not now. Set by people, buttons and Claude |
| Status | Formula | The stage, plus Check and Released |
| Step | Formula | Which of the six steps it is at. The lists group by this field |
| Waiting for | Formula | Claude, the owner of the part, both people, or empty |
| What to do now | Formula | One sentence with the next step |
| Journey | Formula | Who acts, what to do now, and the six steps with the current one marked |
| Plan | Formula | Its release, and every card with its status |
| Cards to move | Formula | True when a person chose another release and the open cards are still in the old one |
| Idea by | Person | Whose idea it is |
| Claude | Select | Asked, Working, Finished, Again. Empty means not asked. Again means that the button was reset and has to be pressed once more |
| Claude's step | Select, hidden | Reads your idea and the plan, Draws the picture, Picks a build, Puts it in the app, Makes the cards, Fills in the build, Checks the page. Claude sets it while it works and empties it at the end |
| Last change | Last edited time, hidden | Fills itself. Shows when Claude last did something |
| Claude now | Formula, hidden | Whether Claude is starting, working, did not start or stopped |
| Milestone | Relation | Milestones, two-way with its Ideas field |
| Where it fits | Text | The release that Claude suggests, and why |
| Cards | Relation | Cards, two-way with its From idea field |
| Go to | Formula | A link to the workspace of its part |
| Ask Claude, Approve | Button | See [Buttons](#buttons) |

At the top of an idea, show the two buttons, then Journey and Plan, then Milestone, Cards, Part, Stage and Idea by. Hide the other fields.

### Milestones

| Field | Type | Options |
| --- | --- | --- |
| Name | Title | |
| Version | Text | |
| Release date | Date | |
| Product | Select | One option for the product and one for the framework |
| Stage | Select, hidden | Plan, Build, Done. Only the button sets it |
| Closed | Formula | True when it is closed |
| Phase | Formula | Backlog, Planning, Building, Ready to close or Closed |
| Journey | Formula | The phase, what to do now, and the steps Planning, Building and Closing |
| What to do now | Formula | One sentence with the next step |
| Holds | Formula | How much is in it, by size |
| Progress | Formula, shown as a bar | The share of its cards that are Done |
| Part A, Part B | Formula, shown as a bar | The same for each part |
| Cards done | Formula | Such as "1 of 2 cards", with a line for each fix |
| Picture | Files | The picture of the release |
| Places | Relation | The places whose bar counts it, two-way with Milestones in Places. Phase needs this, so fill it in |
| Go to | Formula | A link to Home |
| Ideas | Relation | Ideas, two-way with its Milestone field |
| Cards | Relation | Cards, two-way with its For milestone field |
| Start or close, Make a card | Button | See [Buttons](#buttons) |

Make one milestone for each 0.1 step up to 1.0 at the start. Versions are compared as text, which is right from 0.1 to 1.0, but would put 0.10 before 0.2.

### Places
One page for each tile. The page itself is the workspace.

| Field | Type | Options |
| --- | --- | --- |
| Name, About | Title, Text | |
| Order | Number | |
| Picture | Files | |
| Counts | Select | Whose cards its bar counts: All parts, one option per part, Framework. Empty for no bar |
| Milestones | Relation | The milestones that its bar counts |
| Progress | Formula, shown as a bar | The average of those milestones, so an empty one counts as 0. For the framework, only its lowest open milestone that has cards |
| Now | Formula | The release it is on, and how many cards are to do, doing and done |

To show a number as a bar, open the field's settings in Notion and choose Show as Bar, with the format Percent.

### Cards
The fields are the form, so there is no page template.

| Field | Type | Options |
| --- | --- | --- |
| Name | Title | |
| Status* | Select | To do*, Doing*, Done* |
| For milestone | Relation | Milestones, two-way with its Cards field |
| From idea | Relation | Ideas, two-way with its Cards field |
| Version* | Text | The milestone's version, such as 0.1. For a fix or an enhancement after the release, its own version, such as 0.1.1 |
| Milestone | Select | "Framework" on cards about the framework. Empty on all others |
| Board | Formula | The card's milestone, also in the backlog. Empty once the card is Done and its milestone is closed. The boards show only cards that have a value here |
| What happens now | Formula | One or two sentences at the top of the card |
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
Sets Stage to New. The bar stands at the top and the tiles at the bottom, with this text between them:

```markdown
## 1 · You write the idea

One sentence is enough. Then press Ask Claude at the top.

**What is it?**

**Who is it for?**

**How do we know it worked?**

## 2 · Claude draws it

Claude puts a picture here. It is only something to look at.

### Claude's check

**What I understood:**

**What we already have:**

**Open questions:**

### Where it fits

Claude looks at the size and at everything already planned. An idea can go into any build that is not closed, also a far one.

**Milestone:**

**Why there:**

**What it needs first:**

**Size:** S, M or L

## 3 · You decide

- **Yes:** press Approve at the top. Claude puts the idea in its build and makes the cards.
- **Change it:** write a comment and press Ask Claude.
- **Another build:** pick it under Milestone at the top, then press Approve.
- **No:** set Stage to Not now.

## 4 · Claude plans it

After you press Approve, Claude writes here which build it is in and which cards it made. You then find the cards on the Board, under To do.
```

For an idea about all parts, or about the framework, Claude adds a box for each person under "You decide".

### New milestone
Sets Stage to Plan, Product to the product, and Places to Road to 1.0 and each part. Give it a cover and a Picture. The bar stands at the top and the tiles at the bottom. Between them is one block with four tabs:

| Tab | What it shows | Who fills it in |
| --- | --- | --- |
| 👀 See it | Pictures of the goal and the screens, the status, and the ideas it comes from | Claude, after each Approve |
| 🗂️ Cards | A live board of this release's cards, with Size, Part and Owner | Nobody. It follows the cards |
| 👉 Decide | What people agree on before the release starts. A red box while a card has an open question | People |
| 🏁 Close | The checks, the summary and the short review | People |

- The list in Cards is a view of Cards with the filter For milestone = this page, and its columns are Status. On a page made from the template, Notion changes the filter to the new page by itself.
- A milestone of the framework needs no Decide tab.
- The pictures for an empty release are in `docs/notion-pictures/cover`.

This is the text, without the boxes' colours and the list in Cards. The names in angle brackets are links to those pages.

**See it**

```markdown
<the picture for an empty release>

**Status:** Draft. Nothing is approved yet.
```

**Decide,** in a yellow box:

```markdown
**Your turn:** is there enough in it, and are the pictures and cards right? Then agree and press Start or close at the top. Nobody writes code before that.

- [ ] Person A agrees
- [ ] Person B agrees
- [ ] A Claude copied the agreed plan to docs/milestones in GitHub
```

**Close,** with the first lines in a green box and the short review folded:

```markdown
**When every card is Done:** do these checks, then press Start or close at the top. The next build opens by itself. This publishes nothing on GitHub.

- [ ] Every card is Done or moved to a later build
- [ ] Each part is checked by a person
- [ ] A person publishes the release on GitHub
- [ ] The summary and the short review below are filled in

**New:**

**Not in it:**

**Known problem:**

### Short review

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
| New shared idea | Home | The same, with Part = Both | Open Page added |
| Ask Claude | Each idea | Edit property on This page: Claude and Idea by, with the formulas for Ask Claude | |
| Approve | Each idea | Edit property on This page: Stage and Claude, with the formulas for Approve | |
| Start or close | Each milestone | Edit property on This page: Stage, with its formula | |
| Make a card | Each milestone | Add page to Cards. For milestone = This page, Status = To do | Open Page added |

The formulas are in [notion-formulas.md](notion-formulas.md#buttons).

### Limits
- Start or close starts only the release in Planning, and only when it holds a card. It closes only when every card is Done. At any other moment it changes nothing. Notion still says that the button ran, and the line at the top of the page says what is missing.
- Approve does not check that every card is Done, so press it a second time only at step 6.
- Make a card is for fixes and for work without an idea. It leaves Part and Version empty. Fill them in, or the card shows only on Home and counts for no part.

## Ask Claude

The button sets the idea's Claude field to Asked, and fills in Idea by with the person who pressed it when it is empty. The rest is set up once for each person, so an idea always runs on its owner's Claude, whoever presses the button. Runs count towards that person's normal Claude plan.

**Tested on 2026-12-31 and 2027-01-01, on a computer:** a new idea, finished in 1 to 1.5 minutes. A change after a comment. An approval, which started Claude by itself and made the cards. A small and a large idea, which went to different releases. Cards that moved along when a person chose another release. Taking a rejected idea out of the mockup. An idea without an owner, which the button filled in, with its steps moving on the open page. An approved idea, with and without a mockup, which got its cards and a filled-in release page in less than 2 minutes. Rejecting an approved idea, and approving it again, which brought the same cards back.

**Not tested yet:** the pages on a phone, the second Approve, and a second person's button. The task's own phone notification did not arrive in a test, so use the Notion one below.

Each person needs access to Notion, the Notion connector in their Claude, and these three things:

1. **A scheduled task in their own Claude**, without a schedule and with an API trigger. It looks for ideas where Claude is Asked and Idea by is that person. It sets Claude to Working, does the work for the idea's stage and sets Claude's step as it goes, then sets Finished. It must search for Asked, because the request does not say which idea was pressed. Its instructions are in [ask-claude-task.md](ask-claude-task.md).
2. **A view in Ideas** with the filter Idea by = that person. All tasks also share four views: "Waiting for Claude" in Ideas, with the filter Claude = Asked, and the three backlog views in [The lists](#the-lists).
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
| Building | Adds it to its part's mockup, if there is one. Puts it in the release that the person chose, or else in the suggested one. Makes one to four cards, also for a feature it depends on, and puts each open question in its card. Fills in the release's page. If the person chose another release later, moves its open cards along |
| Not now | Takes its cards that nobody started out of the release and off the board, and its parts out of the release's page. Takes it out of the mockup, if it is there |
| Anything else | Nothing |

**If Claude does not start or stops:** the top of the idea says so, after 4 minutes without a start or 15 minutes without a change, and asks to press Ask Claude again. After a missing start that takes two presses: the first resets it, the second starts Claude. This was tested with the real button. If that doesn't help, open ⚡ in Ideas. When a request was refused, Notion pauses the automation there and shows nothing on the idea. Fix the key, then turn the automation on again.
