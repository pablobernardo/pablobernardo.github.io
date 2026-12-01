# Neon Arcade Pages

Local build verified. Publication at [the root URL](https://pablobernardo.github.io/) is pending.

## Specs

- S1 — Deploy [05 — Neon Arcade](../../design/profile-pages/05-neon-arcade.html) as the personal site: a short introduction, expandable skills, and contact links. Publish only the generated `dist/`.
- S2 — Keep site copy and destinations in [`data/profile.json`](../../data/profile.json) so content updates require no template changes.

## Tasks

- T1 · S1–S2 · Done locally · Generate and test the static site.
- T2 · S1 · Done locally · Prepare the [GitHub Pages workflow](../../.github/workflows/pages.yml).
- T3 · S1 · Pending · Publish the site and verify the first deployment at the root URL.

## Log

- L1 · Both generator tests and the local build passed. Only the HTML, CSS, JavaScript, and favicon are present in `dist/`.
