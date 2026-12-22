# Mintlify Starter Kit

This repository pairs MDX guides with a sample OpenAPI reference. Start with
[Quickstart](quickstart.mdx) or edit the navigation and theme in [docs.json](docs.json).

## Preview

Use **Node.js 24** to match CI. Mintlify CLI 4.3.204 requires Node.js 22.20 or later and excludes Node.js 25.
Run these commands from the directory containing `docs.json`. The lockfile includes patched versions of Sharp, js-yaml and semver for the preview and validation tools.

```sh
node --version
npm ci --ignore-scripts
node scripts/mint.mjs dev
```

Open the URL printed by the CLI, normally `http://localhost:3000`. See
[Development](development.mdx) for custom ports and troubleshooting.

## Check changes

Run the same checks as [the Docs workflow](.github/workflows/docs.yml). Skip the install line if you already installed dependencies for the preview.

```sh
npm ci --ignore-scripts
node --test test/starter.test.mjs
node scripts/mint.mjs validate --telemetry=false
node scripts/mint.mjs broken-links --check-anchors --check-snippets --telemetry=false
node scripts/mint.mjs a11y --telemetry=false
```

Use the starter command for [scoped checks](development.mdx#validating-links). It rejects blank filters before Mint can apply fixes to the whole site.

## Publishing

When the repository is connected through the [Mintlify GitHub app](https://dashboard.mintlify.com/settings/organization/github-app),
pushes to the configured deployment branch publish the site automatically.
