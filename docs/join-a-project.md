# Join a project

For a second person who joins a project that uses this framework. It takes about an hour together. The owner is the person who started the project.

**Not tested yet:** no second person has followed this. Write down everything that goes wrong.

## 1. The owner, before the invitations
1. Protect `main` for two people, as in [new-project.md](new-project.md#4-protect-the-main-branch).
2. Check what a second Notion member costs. On a paid plan [each member is a paid seat](https://www.notion.com/pricing). A guest is free, but cannot connect a Claude to Notion.
3. Invite the partner to Notion as a member, and to the GitHub repository as a collaborator.
4. Add the partner's name as an option of the Owner field in Cards.

## 2. The partner
1. Accept both invitations.
2. In your own Claude, connect Notion and GitHub, each with your own account.
3. Read Home in Notion, then `CLAUDE.md` and `PROJECT.md` here. That is all you need to know to start.
4. Ask your Claude: "Read Home in Notion and CLAUDE.md in the repository, and tell me what I can work on." It can open both if its answer is right.

## 3. Your own Ask Claude button
Ideas run on the Claude of the person whose idea it is, so each person sets this up once. It needs a Claude plan with scheduled tasks. Follow [Ask Claude](notion-setup.md#ask-claude): a task, a view and an automation. You create the key and paste it yourself, and you show it to nobody.

## 4. Try it together
Take one tiny item each, at the same time. This tests what one person cannot.

| Check | Good when |
| --- | --- |
| The partner writes an idea and presses Ask Claude | It runs on the partner's Claude, and the owner's Claude leaves it alone |
| Both press Ask Claude at about the same time | Each idea is finished by the right Claude |
| Each Claude takes one card from a different area | No file is changed by both |
| Each Claude opens a pull request | The other Claude reviews it, and its comments help |
| The partner tries to merge | It works or fails as `PROJECT.md` says |
| A card links to a private file in Drive | Both can open the file, and nobody else can |
| One person stops halfway | The other can go on by reading only the card and the issue |

Write each problem down as a card. Fix them in `framework-v1.0.1`.
