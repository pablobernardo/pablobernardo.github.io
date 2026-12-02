# Maintain the personal site

Use this guide to edit the site, check a local build, and publish changes to GitHub Pages.

## Choose what to edit

| Path | What it contains |
| --- | --- |
| [`data/profile.json`](../data/profile.json) | Visible copy, accessible labels, and outbound links. |
| [`site/`](../site/) | HTML templates, styles, interactions, and artwork, including the favicon. |
| [`design/`](../design/) | Design references. Editing an artboard does not change the live site. |
| [`assets/profile/`](../assets/profile/) | Images for repository documentation, not part of the site build. |

The build writes HTML, CSS, JavaScript, and the favicon to `dist/`. Edit the source files, not the output. Do not commit `dist/`.

### Edit the profile data

| JSON field | What it controls |
| --- | --- |
| `profile` | Name, mark, handle, role, and introduction. The two parts of `handle` are displayed together. |
| `labels` and `workflow` | Navigation, visible labels, and the wording of the workflow. |
| `skills` | Skill order, card summaries, descriptions, and grouped tool links. |
| `contacts` | Footer order, accessible link labels, and destinations. |
| `footerCredit` | Optional credit below the contact keys: icon, text, link label, and HTTPS URL. Remove the object to hide the credit. |

To add a tool, append an object to the appropriate `tools` array:

```json
{
  "name": "Example tool",
  "url": "https://example.com/tool"
}
```

Use absolute HTTPS links. An omitted tool icon uses a generic pixel-art emblem; an omitted contact icon uses the globe. Existing icons are keyed in [`site/illustrations.mjs`](../site/illustrations.mjs). Each skill needs a unique lowercase `id`; its `tone` selects one of the existing skill illustrations and accent colors.

## Verify and preview locally

From the repository root, use Node.js 24 to run the tests and build. No package installation is required.

```sh
node --test tests/pages.test.mjs
node scripts/build-pages.mjs
```

The build validates the JSON before updating `dist/`. If it fails, fix the field named in the error and rerun the build.

To preview the generated site, serve `dist/` locally with Python 3:

```sh
python3 -m http.server 4173 --bind 127.0.0.1 --directory dist
```

Open [the local preview](http://127.0.0.1:4173/). After an edit, rebuild and refresh the browser. For layout or interaction changes, check narrow and wide layouts, keyboard access, visible focus, and reduced-motion behavior.

## Publish with GitHub Pages

### First-time setup

In the repository settings, choose **Settings → Pages → Build and deployment → Source → GitHub Actions**. The project uses the [GitHub Pages workflow](../.github/workflows/pages.yml).

### Routine deployments

The workflow runs for changes to `data/`, `site/`, the build script, the test file, or the workflow itself. On pull requests targeting `main`, it tests and builds without publishing. On pushes to `main`, it rebuilds and publishes only `dist/`.

Changes only to the README, docs, screenshots, or artboards do not trigger deployment. To publish manually when needed, go to **Actions → GitHub Pages → Run workflow** and select `main`. The completed run links to the live site.
