# LinkDigest

LinkDigest is a solo-built utility that helps you keep a tidy, searchable digest of useful links. It offers a tiny CLI for adding links with tags and notes, and produces a lightweight JSON store that can be queried and exported. Future iterations may add a simple web view.

This repository intentionally evolves in small, hobby-sized steps to mimic a real personal project workflow.

## Goals
- Minimal dependencies
- Plain JSON storage
- Small, frequent improvements

## Quick glance
- CLI entry: `bin/linkdigest`
- Library code: `src/`
- Data store: `data/links.json`

No runtime or build is required to read the code.


## Roadmap
- Tag suggestions
- Web viewer
- Import from bookmarks

Requires Node.js (for the CLI helper).