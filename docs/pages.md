# Edit the Neon Arcade landing

Edit [`data/profile.json`](../data/profile.json) to change the landing page. Use Node.js 24 to run the tests and build. Python 3 is only needed to serve the local preview.

```sh
node --test tests/pages.test.mjs
node scripts/build-pages.mjs
python3 -m http.server 4173 --bind 127.0.0.1 --directory dist
```

Open [the local preview](http://127.0.0.1:4173/). After an edit, run the build again and refresh the browser. The generated HTML, CSS, JavaScript, and favicon go in `dist/`; edit the source files, not the output. The favicon artwork is in [`site/favicon.svg`](../site/favicon.svg).

## What to edit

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

The build validates the JSON before updating the output. If it fails, read the reported field, fix the JSON, and run it again.

## Publish with GitHub Pages

After approving publication, select **GitHub Actions** under **Settings → Pages → Build and deployment → Source** in the target repository. Use the [GitHub Pages workflow](../.github/workflows/pages.yml) on `main`.

A pull request that changes the JSON, generator, or site assets tests and builds the site without publishing. Once the changes land on `main`, the workflow rebuilds and publishes only `dist/`. You can also run **GitHub Pages** manually from the Actions tab on `main`.

For future content updates, edit `data/profile.json` in GitHub and merge the change to `main`. Do not commit generated files; the root `.gitignore` excludes `dist/`. The Actions run links to the live URL after a successful deployment.
