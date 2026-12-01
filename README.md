# Neon Arcade

Neon Arcade is Pablo Bernardo’s personal site: a short introduction, an interactive skills section, and contact links. This repository builds the site for [`pablobernardo.github.io`](https://pablobernardo.github.io/).

## Edit and preview

Edit [`data/profile.json`](data/profile.json) to update copy and links. With Node.js 24 and Python 3, run:

```sh
node --test tests/pages.test.mjs
node scripts/build-pages.mjs
python3 -m http.server 4173 --bind 127.0.0.1 --directory dist
```

Open [the local preview](http://127.0.0.1:4173/). No package installation is required. GitHub Actions regenerates and publishes only `dist/`; do not commit generated files.

## Project references

- [Editing and publishing guide](docs/pages.md)
- [Neon Arcade artboard](design/profile-pages/05-neon-arcade.html)
- [Changelog](CHANGELOG.md)
- [Task records](odd/README.md)

## Built with Gentle AI

Neon Arcade is being built with [Gentle AI](https://github.com/Gentleman-Programming/gentle-ai#built-with-gentle-ai).

<a href="https://github.com/Gentleman-Programming/gentle-ai">
  <img width="220" src="https://raw.githubusercontent.com/Gentleman-Programming/gentle-ai/main/docs/assets/brand/built-with-gentle-ai.png" alt="Built with Gentle-AI" />
</a>
