# Changelog

What changed in each version, for developers. People playing see the notes in `version.js` instead.
The newest version is first, and must match `version` in `version.js`. The checks fail if it doesn't.

Use these headings when they apply: Added, Changed, Fixed, Removed, Security, **Saved data** (any change to what is stored, and how it is upgraded).

Versions before 0.10.9 are only in `version.js` and the pull requests.

## [0.10.9] - 2027-01-01

### Changed
- The shared kit is 2.3.1. The game's short messages use the kit's box, and Show me around uses `Kit.walk()`.

### Fixed
- A typed name could show in a feedback picture when the last words on the page were a message with a typed name in it.

### Repository
- Added automatic checks on GitHub, browser tests, `scripts/standards-here.json`, this file and `CLAUDE.md`. Nothing that people download changed.
