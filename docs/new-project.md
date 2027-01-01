# Start a new project

This guide sets up another project with the same working framework. A person does the steps marked **Person**. A Claude can do the rest when a person asks for it.

**Tested on 2026-12-31 and 2027-01-01:** copying the Notion pages, and setting up the files with three invented parts. Renaming a part and emptying a copy were tested with an earlier structure. **Not tested yet:** a second real repository, a third workspace in Notion, and the guide from start to finish. Write down everything that goes wrong, so the guide can be corrected.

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
   - `docs/new-project.md`, `docs/notion-setup.md`, `docs/notion-formulas.md`, `docs/ask-claude-task.md`, `docs/join-a-project.md` and `docs/notion-sync.md`
3. Write a new `PROJECT.md` with the headings Project, People, Parts, Approval and Splitting work. Use the one here as an example.
4. Write a new `README.md`, and make one folder for each part, plus `shared/` if the parts share anything.
5. **Person:** merge the first pull request, which holds all of this.

## 2. Set up Notion
There are two ways. Use the copy, which took less than a minute in our test. If too much of it is broken, build the pages from [notion-setup.md](notion-setup.md).

### Copy the pages
Do these in this order.

1. **Copy.** Duplicate the old project's Home page and rename the copy. A Claude connected to Notion can do this, or a person can choose Duplicate in the page's menu. Wait until the copy is filled. For some seconds, parts of it look missing.
2. **Pause the automations.** Open ⚡ in the copied Ideas database, and pause both automations before anyone presses a button. They arrive switched on. Approve and Ask Claude would start the old project's Claude. Keep them paused until step 10.
3. **Rename the parts.** In Notion itself, rename the options of the Part field in Ideas, Cards and GitHub. Use exactly the same names in all three, or Make a card leaves Part empty without a warning. Don't let a Claude rename them through the connector, because the pages then lose their Part. For another part, add an option in all three.
4. **Correct the formulas.** They keep the old names and addresses, and show no error. See [Formulas](notion-formulas.md).

   | Formula | What to replace | What goes wrong otherwise |
   | --- | --- | --- |
   | Waiting for, in Ideas | The parts and the people | It names the wrong person |
   | Go to, in Ideas and Milestones | The parts and the addresses | It opens the old project or Home |
   | The progress of each part, in Milestones | The part | Its bar stays empty |
   | Progress, in Places | The parts. Also rename the options of Counts | The bar of the tile is wrong |
   | Step, in Cards, if you use it | The step names | Cards show under the old steps |

5. **Check the copy before you delete anything.** Deleting a row that belongs to the old project would delete the old project's work.

   | Check | Good when | Our test |
   | --- | --- | --- |
   | Open each database from the copied Home | Its path at the top shows the new Home | Worked |
   | Look at the lists on Home and in each workspace | They show the new project's databases | Worked on Home and in one workspace |
   | Follow the links in the bar | They open the new project's pages | Worked |
   | Look at the tiles and their bars | They open the new project's pages, and the numbers still show as bars | Worked |
   | Press New shared idea, and New idea in each workspace | The page lands in the new Ideas, with its Part filled in | Worked with an earlier structure |
   | Press Approve on an idea at step 3 | Only the copy moves on | Worked with an earlier structure |
   | Press Start or close on the release in Planning, once it has a card | Only the copy moves on. It closes when every card is Done, and the next release opens | Worked |
   | Press Make a card on a milestone | The card lands in the new Cards, with its milestone | Worked with an earlier structure |
   | Follow Go to on an idea and on a milestone | It opens the new project's page | Worked after step 4 |

6. **Replace what still names the old project:**
   - The names, headings and pictures of the workspace pages. They are pages of the database Places. For another part, duplicate a workspace there, and change the filters of its lists, its Counts and the Part in its New idea button.
   - The people in the Owner field, in the lists that show who is waited for, and in the view of Ideas that is named after a person.
   - The facts, the repository link and the mockup on Home and How we work, and the descriptions of the databases.
   - What Home and the New idea template call the product, such as "the app". The instructions of the Ask Claude task use the same words, so change both together.
   - The pictures. Notion loads them from `docs/notion-pictures` in the old repository. The general ones can stay there while that repository is public. Draw new ones for those whose name starts with `own-`, and put them where Notion can open them. It can't open files in a private repository.
   - Pages that belong only to the old project, such as its research.
7. **Empty the copied databases,** and move old pages to the trash. Keep both page templates and the empty milestones. If a milestone holds a plan page, keep and rename it, because deleting it would delete that page too.
8. Repair what failed, using [notion-setup.md](notion-setup.md). A person repairs the buttons in Notion.
9. Connect GitHub, as in part 3 below.
10. [Set up Ask Claude](notion-setup.md#ask-claude) with a new task and key for each person, and delete the copied Ask Claude automation. In the task, use the addresses of the new Cards database and of the new views "Waiting for Claude", "Backlog: builds", "Backlog: framework builds" and "Backlog: open cards". Then switch the notification automation on.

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

1. In the workspace of a part, press New idea and write one sentence. Press Ask Claude. Claude draws it, gives it a size and suggests a release.
2. **Person:** look at the picture, then press Approve. Claude puts the idea in its release and makes its cards.
3. **Person:** open the release that is in Planning. Look at its pictures and cards, answer the open questions, and agree in the tab Decide. Have a Claude copy the prototype and the plan to GitHub. Then press Start or close.
4. A Claude opens a GitHub issue with the card's link on its "Notion card" line, and then a pull request that says `Closes #` and the issue number. The card should move to Doing.
5. **Person:** approve and merge. The card should move to Done, and the idea to step 6. Try the result, then press Approve on the idea.
6. **Person:** publish the release on GitHub. It should appear in the GitHub database.
7. Fill in the tab Close on the milestone's page. **Person:** press Start or close. The next release should open for planning by itself.

The project is ready when every step worked without a repair. Correct this guide where it did not.

## For a bigger project
- **Parts that need each other:** make a card for the shared work first, and fill in Needs first on every card that waits for it.
- **Different kinds of users:** a milestone's prototype can be more than one file. Make one for each kind of user, and show the steps that person takes from start to finish.
- **Planning by quarter:** give each milestone a release date, and group the milestones by quarter in a view. Show the prototype or the result to the people who use it before the release.
