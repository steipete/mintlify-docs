import { existsSync } from "node:fs";
import manifest from "../package.json" with { type: "json" };

const version = manifest.devDependencies.mint;
const help = {
  dev: "[--port PORT] [--no-open] [--workspace FILE] [--groups GROUP...]",
  validate: "[--files FILE...] [--fix] [--no-build] [--groups GROUP...] [--enable RULE...] [--disable RULE...]",
  "broken-links": "[--files FILE...] [--links-to PAGE] [--check-anchors] [--check-snippets]",
  a11y: "[--skip-contrast] [--skip-alt-text]",
};
const commands = Object.keys(help);
const [command, ...args] = process.argv.slice(2);
const usage = `Usage: node scripts/mint.mjs <${commands.join("|")}> [options]`;

function fail(message) {
  console.error(message);
  process.exit(2);
}

if (command === "--help" || command === "-h") {
  console.log(usage);
  process.exit(0);
}
if (command === "--version" || command === "-v") {
  console.log(`mint ${version}`);
  process.exit(0);
}
if (!commands.includes(command)) fail(usage);
if (args.length === 1 && ["-h", "--help"].includes(args[0])) {
  console.log(`Usage: node scripts/mint.mjs ${command} ${help[command]}`);
  console.log(`For all options, run node node_modules/mint/index.js ${command} --help`);
  process.exit(0);
}

// Mint treats a missing or empty --files as a site-wide selection, even with --fix.
const scopes = new Set(["--files", "--groups", "--links-to", "--workspace", "--port", "-p", "--region", "--enable", "--disable"]);
for (const [i, arg] of args.entries()) {
  if (!arg.trim()) fail(`${command} requires a nonblank value`);
  const [key] = arg.split("=", 1);
  if (!scopes.has(key)) continue;
  const value = arg === key ? args[i + 1] : arg.slice(key.length + 1);
  if (!value?.trim() || value.startsWith("-")) fail(`${key} requires a nonblank value`);
}

const cli = new URL("../node_modules/mint/index.js", import.meta.url);
if (!existsSync(cli)) fail("Run npm ci --ignore-scripts in the starter directory first.");
await import(cli.href);
