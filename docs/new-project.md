# Start a new project

This guide sets up another project with the same working framework. A person does the steps marked **Person**. A Claude can do the rest when a person asks for it.

**Tested on 2026-12-31:** copying the Notion pages in an older structure, and setting up the files with three invented parts. **Not tested yet:** a second real repository, and the guide from start to finish. Write down everything that goes wrong, so the guide can be corrected.

## Before you start
- A Notion workspace on the Plus plan or higher. Everyone who connects a Claude must be a member, because guests cannot.
- A GitHub account for each person.
- Two answers: what the project's parts are, and who approves pull requests. There can be any number of parts, such as an app, a website and a device. Write down which part needs which.

## 1. Create the repository
1. **Person:** create an empty repository with a README. Make it public if you use GitHub's free plan, because branch rules on private repositories need a paid one. Anyone can read a public repository. Choose private if the product holds personal data or must stay secret, and see [Private repositories](#private-repositories).
2. Copy these files from this repository, without changing them. A Claude puts them in a first pull request:
   - `CLAUDE.md`
   - `.github/`
   - `docs/milestones/TEMPLATE.md`
   - `docs/new-project.md`, `docs/notion-setup.md`, `docs/ask-claude-task.md`, `docs/join-a-project.md` and `docs/notion-sync.md`
3. Write a new `PROJECT.md` with the headings Project, People, Parts, Approval and Splitting work. Use the one here as an example.
4. Write a new `README.md`, and make one folder for each part, plus `shared/` if the parts share anything.
5. **Person:** merge the first pull request, which holds all of this.

## 2. Set up Notion
There are two ways. Use the copy, which took less than a minute in our test. If too much of it is broken, build the pages from [notion-setup.md](notion-setup.md).

### Copy the pages
1. Duplicate the old project's Home page and rename the copy. A Claude connected to Notion can do this, or a person can choose Duplicate in the page's menu. Wait until the copy is filled. For some seconds, parts of it look missing.
2. **Do this first:** open ⚡ in the copied Ideas database, and pause every automation there. The copied Ask Claude automation arrives switched on, and could start the old project's Claude. Never use that one again. [Make a new one](notion-setup.md#ask-claude) with a new task and key, then delete the copied one. You can switch the notification automation back on.
3. Put the new addresses in the two [Go to formulas](notion-setup.md#formulas). In the copy they still open the old project.
4. **Check what the copy points to before you delete anything.** Deleting a row that belongs to the old project would delete the old project's work.

   | Check | Good when | Our test |
   | --- | --- | --- |
   | Open each database from the copied Home | Its path at the top shows the new Home | Worked |
   | Press New idea, New milestone and New decision | The new page lands in the new project's database | Worked |
   | Press Make a card on an idea and on a milestone | The card lands in the new Cards, linked to that idea or milestone | Worked |
   | Press Approve on an idea and Next step on a milestone | Only the copy moves on | Next step worked. Approve is not tested in a copy yet |
   | Look at each list or board inside a page | It shows the new project's database | Worked |
   | Open the Milestone field of an idea | It offers the new project's milestones | Worked |
   | Follow Go to on an idea and on a milestone | It opens the new project's page | Failed until step 3 was done |
   | Follow every link in the bar with the path | It opens the new project's pages | Not tested |
   | Change a word in the bar on the new Home | The bar changes on the new pages, and not in the old project | Not tested for the bar. The line with the current step, which is shared in the same way, stayed separate |

5. Repair what failed, using [notion-setup.md](notion-setup.md). A person repairs the buttons in Notion.
6. Only then, empty the copied databases, and move the test pages to the trash. Leave the idea and milestone templates in place. Keep the milestone that holds the plan page (Road to 1.0) and rename it, because deleting it would delete the plan page too.
7. Replace what still names the old project:
   - The facts, the repository link and the prototype on Home.
   - The workspace pages: make one for each part, and set the Part filter in its lists and the Part in its New idea button.
   - The names of people and parts in the formulas of Ideas and Milestones.
   - The repository link on How we work, and in the description of the GitHub database.
   - The pictures and icons that show the old product.
   - What Home and the New idea template call the product, such as "the app". The instructions of the Ask Claude task use the same words, so change both together.
   - The step names in the description of the Cards database, and on the plan page.
   - The options of the Part and Owner fields, and the view of Ideas that is named after a person.
   - Pages that belong only to the old project, such as its research and the pages about its parts.

## 3. Connect GitHub to Notion
1. **Person:** follow the setup in [notion-sync.md](notion-sync.md). Make a new connection for this project, give it only the new Home page, and save its token as a repository secret. Never reuse or paste a token.
2. In `.github/workflows/notion-sync.yml`, change the settings block:

   | Setting | Value |
   | --- | --- |
   | `PARTS` | Each part's branch prefix, with its option name in Notion |
   | `ALL_PARTS` | The option for work that touches every part |
   | `PART_FIELD` | The name of the part field in both Notion databases |
   | `CARDS_DATA_SOURCE` | The id of the new Cards database |
   | `GITHUB_DATA_SOURCE` | The id of the new GitHub database |

   To find an id, open the database's settings in Notion, choose Manage data sources, and press Copy data source ID.

## 4. Protect the main branch
**Person:** in the repository's settings, open Rules, then Rulesets, and add a branch ruleset for the default branch. Turn on Restrict deletions, Block force pushes and Require a pull request before merging. Then set the approvals:

| Who approves | Setting |
| --- | --- |
| One person approves everything | 0 required approvals, because people cannot approve their own pull requests. Once a second person joins, add a second ruleset with only Restrict updates, and let only the repository admin bypass it. In one ruleset, the bypass would also skip the pull request rule. |
| Both people approve | 1 required approval, so each approves the other's |

### Private repositories
The ruleset above works on a private repository only with a paid plan. Choose before you start:

| Choice | What protects `main` | Cost |
| --- | --- | --- |
| GitHub Free | Only the rule in `CLAUDE.md`. GitHub does not enforce it | None |
| GitHub Pro for the repository's owner | [Rulesets](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/about-rulesets) | One paid account |
| GitHub Team, with an organization | Rulesets. The repository belongs to the organization | [Per person](https://github.com/pricing) |

On a private repository, the update to Notion also uses the computing time that GitHub includes each month. On a public one it is free.

## 5. Invite the other person
**Person:** invite them to Notion as a member and to the repository as a collaborator. Then follow [join-a-project.md](join-a-project.md) together.

## 6. Make a place for private files
[CLAUDE.md](../CLAUDE.md#where-things-go) says what goes in GitHub, Notion and Google Drive. One person tested the link from Notion on 2026-12-29. What a second person sees is not tested yet.

1. **Person:** the project owner makes one Drive folder for the project and shares it with the other person by name. Keep general access on Restricted, never "Anyone with the link".
2. **Person:** decide which Google account your Claude uses. [Claude's Drive connector](https://claude.com/docs/connectors/google/drive) can reach every file that account can open, not only the project's folder. A separate Google account for projects keeps your other files out of reach.
3. **Person:** connect Google Drive in your own Claude with that account. Share the project's folder with it if needed.
4. **Person:** to link files from cards, press + in the Cards database and choose Google Drive File, then sign in with the project's Google account. This works on the Plus plan. The card shows the file's name, and a click opens it in Drive. Google's sign-in page says which files Notion may access, so read it before you agree. We don't know yet if that is every file in the account.
5. Put one harmless test file in the folder and link it from a card. It should open for both people, and ask anyone else for access. Assume that everyone who can open the card sees the file's name.
6. A Claude connected to Notion sees only the file's name and size there. To read the file, it needs its own person's Drive connector.

## 7. Check it with one tiny card
Take one small, real item through the whole path. The field What to do now, on every idea and milestone, says what comes next.

1. In the workspace of a part, press New idea and write it in your own words. Press Ask Claude, and Claude checks it, adds a picture of the design and suggests where it fits. **Person:** press Approve. Claude goes on by itself and links the idea to its milestone.
2. Open that milestone. Agree its prototype, then its plan, and press Next step after each.
3. On the idea, press Make a card. Check its Part and fill in Version, then open a GitHub issue with the card's link on its "Notion card" line.
4. Open a pull request that says `Closes #` and the issue number. The card should move to Doing.
5. **Person:** approve and merge. The card should move to Done, and the idea to Check. Try the result, then press Approve on the idea.
6. **Person:** publish the release. It should appear in the GitHub database.
7. Fill in the review on the milestone's page. Add a decision for anything to change.

The project is ready when every step worked without a repair. Correct this guide where it did not.

## For a bigger project
- **Parts that need each other:** make a card for the shared work first, and fill in Needs first on every card that waits for it.
- **Different kinds of users:** a milestone's prototype can be more than one file. Make one for each kind of user, and show the steps that person takes from start to finish.
- **Planning by quarter:** give each milestone a release date, and group the milestones by quarter in a view. Show the prototype or the result to the people who use it before the release.
