# Mintlify Starter Kit

This repository pairs MDX guides with a sample OpenAPI reference. Start with
[Quickstart](quickstart.mdx) or edit the navigation and theme in [docs.json](docs.json).

## Preview

Use **Node.js 24** to match CI. Mintlify CLI 4.3.204 requires Node.js 22.20 or later and excludes Node.js 25.
Run these commands from the directory containing `docs.json`.

```sh
node --version
npx --yes --package mint@4.3.204 mint dev
```

Open the URL printed by the CLI, normally `http://localhost:3000`. See
[Development](development.mdx) for custom ports and troubleshooting.

## Check changes

Run the same checks as [the Docs workflow](.github/workflows/docs.yml).

```sh
npx --yes --package mint@4.3.204 mint validate --telemetry=false
npx --yes --package mint@4.3.204 mint broken-links --telemetry=false
npx --yes --package mint@4.3.204 mint a11y --telemetry=false
```

## Publishing

When the repository is connected through the [Mintlify GitHub app](https://dashboard.mintlify.com/settings/organization/github-app),
pushes to the configured deployment branch publish the site automatically.
