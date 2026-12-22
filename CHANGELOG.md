# Changelog

## Unreleased

- Lock the Mintlify CLI dependency tree and use patched releases of Sharp, js-yaml and semver on developer machines and in CI.

- Reject empty file and workspace filters in the starter commands before Mint can widen a check or edit to the whole site.
- Fit video embeds to mobile screens and keep the sample API in read-only example mode until a working server is configured.

- Document the supported Node.js versions for Mintlify CLI 4.3.204 and check the minimum in CI. Thanks @SebTardif. (#4)
- Improve text contrast, add image descriptions, and check accessibility and links in CI.
- Correct the starter paths for editor rules, snippets, navigation, and API examples.

- Fix the CLI update command and link the API example to this repository’s OpenAPI specification. Thanks @SebTardif. (#3, #5)
- Validate documentation content, navigation, configuration, and OpenAPI in CI.

- Fix the settings guide to use the current `docs.json` schema, including navigation, API, navbar, appearance, and background options. Thanks @SebTardif.
- Fix the images guide’s broken embed reference.
