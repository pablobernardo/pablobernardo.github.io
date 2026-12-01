# Repository instructions

These instructions apply to Pablo Bernardo’s personal site repository. The GitHub profile README is maintained separately; do not change that repository as part of this site's work.

## Changes

- Edit [`data/profile.json`](data/profile.json) for visible copy, accessible labels, and outbound links. Use [`site/`](site/) for markup, presentation, and behavior.
- Keep the static build dependency-free. Use relative URLs for local assets and avoid automatic requests to third parties.
- Preserve keyboard access, visible focus, and reduced-motion support. Check narrow and wide layouts in a browser when changing layout or interactions.
- Treat [`design/`](design/) as design references. Publish only the generated `dist/` directory and never commit it.

## Verification and records

- Run `node --test tests/pages.test.mjs` and `node scripts/build-pages.mjs` before proposing a site change for delivery. See the [editing guide](docs/pages.md).
- Record user-visible changes under **Unreleased** in [CHANGELOG.md](CHANGELOG.md). Follow [`odd/tasks/AGENTS.md`](odd/tasks/AGENTS.md) for task records.
- Do not commit, push, change GitHub settings, or publish without explicit authorization.
