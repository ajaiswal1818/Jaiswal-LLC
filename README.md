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

Cloudflare Workers serves this portfolio through Static Assets, configured in [wrangler.jsonc](./wrangler.jsonc). No Worker script, backend, or environment variables are required. Use Node.js 22 or later for Wrangler.

Install dependencies, authenticate with your Cloudflare account, and deploy:

```sh
npm install
npx wrangler login
npm run deploy
```

Wrangler runs the build automatically before preview or deployment. The build creates `dist/` containing only public website files and regenerates the root HTML for direct local preview. Generated output and Wrangler state are ignored by Git.

To preview with the Workers runtime, run `npm run dev:worker` and open the local URL printed by Wrangler. Run `npm run deploy:check` to validate deployment without publishing. A successful deployment prints the public `workers.dev` URL.

For automatic deployment from GitHub, commit and push the setup, then connect this repository under Cloudflare **Workers & Pages → Create application → Import a repository**. Use:

| Setting | Value |
| --- | --- |
| Worker name | `jaiswal-llc` |
| Root directory | Repository root (`/`) |
| Build command | Leave blank (Wrangler runs the build) |
| Deploy command | `npm run deploy` |

For a custom domain, open the deployed Worker's **Settings → Domains & Routes → Add → Custom Domain** and enter your domain managed in Cloudflare.

Upload [index.html](./index.html), [styles.css](./styles.css), [site.js](./site.js), [logo.png](./logo.png), [abhishek-jaiswal.jpg](./abhishek-jaiswal.jpg) and the [assets folder](./assets/) to any static host. No backend is required. Contact links open the visitor’s email or phone app. Google Fonts requires internet access; system-font fallbacks are provided.

## Validation

Checked all eight case-study dialogs, all four lab filters, the toolkit expander, internal anchors and local assets. Layouts were checked from 320px through 1440px with no horizontal overflow. The Node CLI is restricted in the authoring environment; the page was assembled from the same build script and tested directly in the browser.
