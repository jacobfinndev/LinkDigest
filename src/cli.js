#!/usr/bin/env node

const { join } = require('path');
const { ensureStore, addLink, listLinks, searchLinks } = require('./store');
const { exportAsJSON } = require('./export');

const [, , cmd, ...rest] = process.argv;

function printHelp() {
  console.log(`LinkDigest CLI

Usage:
  linkdigest export [out.json]

Usage:
  linkdigest add <url> [--tags=a,b] [--note="..."]
  linkdigest list
  linkdigest search <query>

Examples:
  linkdigest add https://example.com --tags=js,ref --note="Great article"
  linkdigest search example
`);
}

async function main() {
  ensureStore();
  if (!cmd || cmd === 'help' || cmd === '-h' || cmd === '--help') {
    printHelp();
    return;
  }

  if (cmd === 'add') {
    const url = rest[0];
    if (!url) {
      console.error('Missing URL for add');
      process.exit(1);
    }
    const tagsArg = rest.find(x => x.startsWith('--tags='));
    const noteArg = rest.find(x => x.startsWith('--note='));
    const tags = tagsArg ? tagsArg.replace('--tags=', '').split(',').filter(Boolean) : [];
    const note = noteArg ? noteArg.replace('--note=', '') : '';
    const entry = addLink({ url, tags, note });
    console.log('Added:', entry.id, entry.url);
    return;
  }

  if (cmd === 'list') {
    const items = listLinks();
    for (const it of items) {
      console.log(`- [${it.id}] ${it.url}  # ${it.tags.join(', ')}${it.note ? ' :: ' + it.note : ''}`);
    }
    return;
  }

  if (cmd === 'search') {
    const q = rest.join(' ').trim();
    if (!q) {
      console.error('Missing search query');
      process.exit(1);
    }
    const results = searchLinks(q);
    for (const it of results) {
      console.log(`- [${it.id}] ${it.url}  # ${it.tags.join(', ')}${it.note ? ' :: ' + it.note : ''}`);
    }
    return;
  }

  printHelp();
}

main().catch(err => {
  console.error(err);
  process.exit(1);
});


if (cmd === 'export') {
  const to = rest[0] || 'links-export.json';
  exportAsJSON(listLinks(), to);
  console.log('Exported to', to);
  return;
}
