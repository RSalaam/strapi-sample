# strapi-sample

A sample documentation site built with [Strapi](https://strapi.io) as a headless CMS and [Astro Starlight](https://starlight.astro.build) as the frontend, created as a technical writing portfolio piece.

## What this demonstrates

- Structured content modeling in a headless CMS (articles, authors, categories)
- A build pipeline that pulls published content from Strapi's REST API and generates static documentation pages
- A clean, searchable documentation site built with Starlight

## Project structure

- `fetch-content.mjs` — pulls published articles from Strapi and generates Starlight-compatible markdown pages
- `src/content/docs/` — generated documentation pages
- `astro.config.mjs` — site configuration and sidebar navigation

## Running locally

This site pulls content from a local Strapi instance. To regenerate the docs from Strapi:

\`\`\`bash
node fetch-content.mjs
npm run dev
\`\`\`

## Live site

TBD