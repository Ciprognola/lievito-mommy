# How GitHub updates Notion

The workflow in `.github/workflows/notion-sync.yml` runs when an issue, pull request or release changes.

| In GitHub | In Notion |
| --- | --- |
| An issue has a Notion link on its "Notion card" line | The card's "GitHub issue" field points to the issue |
| A pull request that says `Closes #12` is opened, as a draft or not | The card for issue 12 moves to Doing |
| That pull request is merged | The card moves to Done |
| That pull request is closed without merging | The card stays where it is |
| Any pull request or release changes | Its entry in the GitHub database is added or updated |

Issues from people outside the project, and pull requests from forks, do not change Notion.

## Setup, once

1. A Notion workspace owner creates an internal connection in the [Notion developer portal](https://app.notion.com/developers/connections), with permission to read, update and insert content.
2. On its "Content access" tab, give it the project's Home page only.
3. Copy the token from its "Configuration" tab into a repository secret named `NOTION_TOKEN`. Never paste it anywhere else.

4. In `.github/workflows/notion-sync.yml`, set the ids of the two Notion databases and the names of the project's parts.

Without the secret, the workflow finishes with a warning and changes nothing.

## Renaming a field

If a field or option it uses is renamed in Notion, change the name in GitHub too. The part field and the names of the parts are settings in `.github/workflows/notion-sync.yml`. The other names are in `.github/scripts/notion-sync.mjs`.

Rename it in Notion just before you open the pull request, when no other pull request is open. The runs of a pull request use the files from that pull request, so they already expect the new name.
