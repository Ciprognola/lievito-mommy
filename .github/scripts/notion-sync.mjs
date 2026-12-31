// Copies issue, pull request and release changes from GitHub to Notion.
// How it behaves and how to set it up: docs/notion-sync.md
import { readFileSync } from 'node:fs';

const API = 'https://api.notion.com/v1';
const {
  NOTION_TOKEN, CARDS_DATA_SOURCE, GITHUB_DATA_SOURCE,
  GITHUB_EVENT_NAME, GITHUB_EVENT_PATH, GITHUB_REPOSITORY,
  ALL_PARTS, PART_FIELD,
} = process.env;

// Branch and tag prefix of each part of the project, with its option name in Notion.
const PARTS = JSON.parse(process.env.PARTS ?? '{}');

// Anyone can open an issue in a public repository, so only issues from people who work on it may change cards.
const TRUSTED = ['OWNER', 'MEMBER', 'COLLABORATOR'];

async function notion(method, path, body) {
  for (let attempt = 1; ; attempt++) {
    const response = await fetch(`${API}${path}`, {
      method,
      headers: {
        Authorization: `Bearer ${NOTION_TOKEN}`,
        'Content-Type': 'application/json',
        'Notion-Version': '2026-03-11',
      },
      body: body && JSON.stringify(body),
    });
    if (response.ok) return response.json();
    if (response.status === 429 && attempt < 4) {
      const seconds = Number(response.headers.get('retry-after')) || 1;
      await new Promise((resolve) => setTimeout(resolve, seconds * 1000));
      continue;
    }
    throw new Error(`Notion ${method} ${path} answered ${response.status}: ${await response.text()}`);
  }
}

const findByUrl = async (dataSource, property, url) =>
  (await notion('POST', `/data_sources/${dataSource}/query`, {
    filter: { property, url: { equals: url } },
  })).results;

const updatePage = (id, properties) => notion('PATCH', `/pages/${id}`, { properties });

const text = (content) => [{ text: { content } }];
const plain = (property) => property.rich_text.map((part) => part.plain_text).join('');

async function saveGitHubEntry(link, properties) {
  const [existing] = await findByUrl(GITHUB_DATA_SOURCE, 'Link', link);
  if (existing) return updatePage(existing.id, properties);
  return notion('POST', '/pages', {
    parent: { type: 'data_source_id', data_source_id: GITHUB_DATA_SOURCE },
    properties: { ...properties, Link: { url: link } },
  });
}

function notionPageId(link) {
  const url = new URL(link);
  const source = url.searchParams.get('p') ?? url.pathname.replaceAll('-', '');
  return source.match(/[0-9a-f]{32}$/i)?.[0];
}

async function syncIssue(issue) {
  if (!TRUSTED.includes(issue.author_association)) {
    return console.log('Skipped: the issue was opened by someone outside the project.');
  }
  const link = issue.body?.match(/\*\*Notion card:\*\*[^\n]*?(https:\/\/[^\s)>\]]+)/)?.[1];
  const id = link && notionPageId(link);
  if (!id) return console.log('The issue has no Notion card link, so no card was updated.');

  const page = await notion('GET', `/pages/${id}`);
  if (page.parent.data_source_id !== CARDS_DATA_SOURCE) {
    throw new Error('The Notion link in this issue does not point to a card on the board.');
  }
  await updatePage(id, { 'GitHub issue': { url: issue.html_url } });
  console.log(`Linked the card to issue #${issue.number}.`);
}

function closedIssueNumbers(body) {
  const numbers = (body ?? '').matchAll(/\b(?:close[sd]?|fix(?:e[sd])?|resolve[sd]?):?\s+#(\d+)/gi);
  return [...new Set([...numbers].map(([, number]) => number))];
}

async function syncPullRequest(pr) {
  if (pr.head.repo?.full_name !== GITHUB_REPOSITORY) {
    return console.log('Skipped: the pull request comes from a fork.');
  }
  const repoUrl = pr.base.repo.html_url;
  const cards = [];
  for (const number of closedIssueNumbers(pr.body)) {
    cards.push(...await findByUrl(CARDS_DATA_SOURCE, 'GitHub issue', `${repoUrl}/issues/${number}`));
  }

  let state = pr.draft ? 'Draft' : 'Open';
  if (pr.state === 'closed') state = pr.merged ? 'Merged' : 'Closed';
  const part = PARTS[pr.head.ref.split('/')[0]] ?? ALL_PARTS;
  const versions = [...new Set(cards.map((card) => plain(card.properties.Version)).filter(Boolean))];

  await saveGitHubEntry(pr.html_url, {
    Name: { title: text(`#${pr.number} ${pr.title}`) },
    Kind: { select: { name: 'Pull request' } },
    State: { select: { name: state } },
    [PART_FIELD]: { select: { name: part } },
    Version: { rich_text: text(versions.join(', ')) },
    Updated: { date: { start: pr.updated_at } },
    Card: { relation: cards.map(({ id }) => ({ id })) },
  });

  // A pull request closed without merging leaves its card where a person put it.
  if (state !== 'Closed') {
    const status = state === 'Merged' ? 'Done' : 'Doing';
    for (const card of cards) await updatePage(card.id, { Status: { select: { name: status } } });
  }
  console.log(`Saved pull request #${pr.number} as ${state}, with ${cards.length} linked card(s).`);
}

async function syncRelease(release) {
  const prefix = Object.keys(PARTS).find((key) => release.tag_name.startsWith(`${key}-v`));
  // The number at the end of tags such as v0.1.0, android-v0.1.1 and framework-v1.0.
  const version = release.tag_name.replace(/^(?:.*-)?v(?=\d)/, '');
  await saveGitHubEntry(release.html_url, {
    Name: { title: text(release.name || release.tag_name) },
    Kind: { select: { name: 'Release' } },
    State: { select: { name: 'Released' } },
    [PART_FIELD]: { select: { name: PARTS[prefix] ?? ALL_PARTS } },
    Version: { rich_text: text(version) },
    Updated: { date: { start: release.published_at } },
  });
  console.log(`Saved release ${release.tag_name}.`);
}

if (!NOTION_TOKEN) {
  console.log('::warning::Notion was not updated, because the NOTION_TOKEN secret is not available to this run.');
} else {
  const event = JSON.parse(readFileSync(GITHUB_EVENT_PATH, 'utf8'));
  if (GITHUB_EVENT_NAME === 'issues') await syncIssue(event.issue);
  if (GITHUB_EVENT_NAME === 'pull_request') await syncPullRequest(event.pull_request);
  if (GITHUB_EVENT_NAME === 'release') await syncRelease(event.release);
}
