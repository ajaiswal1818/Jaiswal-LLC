# Jaiswal LLC portfolio

A responsive static portfolio based on the supplied purple design reference. Content originally gathered from the two source websites is now maintained independently in this project.

## Preview

Open [index.html](./index.html) directly in a browser. No installation or build is required.

For an optional local HTTP server with Node.js 18 or later:

```sh
npm run dev
```

Then visit http://localhost:4173.

## Edit

- [build.mjs](./build.mjs) contains the page composition, experience cards, featured projects and lab entries. `npm run build` regenerates the HTML using only this project's own content files.
- [content/](./content/) holds the complete case-study templates, skills, recognition and consulting capabilities as editable HTML fragments.
- [assets/Abhishek-Jaiswal-CV.pdf](./assets/Abhishek-Jaiswal-CV.pdf) is the standalone résumé. Replace it directly when updating your CV; rebuilding leaves it unchanged.
- [styles.css](./styles.css) controls the design and responsive layouts.
- [site.js](./site.js) handles case-study dialogs, lab filters and navigation states.
- [assets/portrait.png](./assets/portrait.png) is the edited portrait; the original photo is preserved.

All eight original case studies are retained in full, including technical contributions and links. The lab includes the additional side projects, multilingual AI platform and writing. Project visuals are explanatory system illustrations, not product screenshots. The source portfolio’s dated relocation and visa plans are not presented as current facts.

Neither the build nor the running website requires the copied AJ-Portfolio or Designtech-CAD-Services directories. They can be deleted without affecting this portfolio.

## Publish

Cloudflare Workers is configured in [wrangler.jsonc](./wrangler.jsonc). In Workers Builds, use project name `jaiswal-llc`, build command `npm run build`, deploy command `npx wrangler deploy`, and repository root `/`. No environment variables are required. Commit and push the configuration and updated build script before deploying from GitHub.

The build creates `dist/` containing only public website files. Deploy locally with `npm run build` followed by `npx wrangler deploy`. The root HTML is also regenerated for direct local preview. Generated output and Wrangler state are ignored by Git.

Upload [index.html](./index.html), [styles.css](./styles.css), [site.js](./site.js), [logo.png](./logo.png), [abhishek-jaiswal.jpg](./abhishek-jaiswal.jpg) and the [assets folder](./assets/) to any static host. No backend is required. Contact links open the visitor’s email or phone app. Google Fonts requires internet access; system-font fallbacks are provided.

## Validation

Checked all eight case-study dialogs, all four lab filters, the toolkit expander, internal anchors and local assets. Layouts were checked from 320px through 1440px with no horizontal overflow. The Node CLI is restricted in the authoring environment; the page was assembled from the same build script and tested directly in the browser.
