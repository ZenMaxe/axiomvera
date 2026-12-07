# Axiomvera website

Optional Astro/TypeScript presentation layer. The framework requires none of these dependencies. Requires Node 22.12+ (CI uses Node 24).

```sh
cd website
npm ci
npm run check
npm test
npm run build
npm run verify
npm run test:discovery
npm run dev
```

Open the printed local server URL with `/axiomvera/`. Builder: `/axiomvera/create-academy/`. `npm run preview` serves the production output locally. The builder uses browser-only inputs, opt-in local storage and local export; it sends no data and has no access to an AI tool, Git or remote infrastructure.

Run browser checks separately after building:

```sh
npx playwright install chromium
npm run test:browser
```

For an already installed Chromium engine, set `PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH` to its executable. Tests exercise desktop dark and mobile light themes against the static preview, with no external service. For a fresh-mentor continuation test, run `node scripts/session-fixture.mjs`, then point an independent mentor at just the printed disposable checkout and its resume prompt.

## Content boundaries

The package catalog and generated landing pages discover public package directories from `../packages/`, excluding `_template` and hidden directories. Each manifest is validated before rendering; content comes from its README and package-local artwork. The curated documentation list in `src/lib/content.ts` references canonical repository documents. No build step reads `../academy/`. Only artwork explicitly declared in a package manifest is published; its file path and static SVG vocabulary are checked. The website renders safe Markdown and rewrites links to the site or canonical repository docs. The builder exports the [configuration shape](../templates/ACADEMY_CONFIG.md), not authoritative academy state.

## Publish only after authorization

1. Complete [release and licensing review](../RELEASE.md) and obtain explicit public release approval.
2. In the approved GitHub repository, choose **Settings → Pages → Build and deployment → GitHub Actions**. The Astro site is configured for `https://zenmaxe.github.io/axiomvera/`; adjust `astro.config.mjs` and repository links for any different owner or slug.
3. Run **Validate and deploy website** manually on `main` and enable its `deploy` input. Pull requests validate only; other branches cannot deploy from this workflow. Require a reviewer on the `github-pages` environment where supported; restrict deployments to `main`. If unavailable, keep deployment manual and restricted to maintainers.
4. Check the deployed base URL, package and Builder routes, metadata, network privacy, and custom 404. See the [publication runbook](../RELEASE.md#owner-only-publication-runbook). Upload the [repository social preview](../assets/branding/social-preview.png) separately if desired.

For alpha, keep dev/preview on loopback and use only reviewed package artwork. Deploy only the static `dist` output, not Astro, an image optimizer, or a development server. See the [dated dependency review](../docs/validation/ALPHA-DEPENDENCIES.md) for known tooling advisories and applicability limits.
