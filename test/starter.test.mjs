import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import test from "node:test";

const run = (...args) => spawnSync(process.execPath, ["scripts/mint.mjs", ...args], {
  encoding: "utf8", env: { PATH: "" },
});

for (const [command, options] of [
  ["validate", ["--files", "--groups", "--enable", "--disable"]],
  ["broken-links", ["--files", "--links-to"]],
  ["dev", ["--workspace", "--groups", "--port", "-p"]],
  ["a11y", ["--region"]],
]) {
  test(`${command} help works offline without invoking Mint`, () => {
    const result = run(command, "--help");
    assert.equal(result.status, 0);
    assert.equal(result.stderr, "");
    assert.match(result.stdout, new RegExp("^Usage: .* " + command + " "));
  });

  test(`${command} rejects blank scopes before launching Mint`, () => {
    for (const option of options) {
      for (const values of [[], [""], [" \t"], ["--telemetry=false"], ["="], ["= "]]) {
        const flag = values[0]?.startsWith("=") ? [option + values[0]] : [option, ...values];
        const modes = command === "validate" ? [[], ["--fix"]] : command === "dev" ? [[], ["--setup"]] : [[]];
        for (const mode of modes) {
          const result = run(command, ...mode, ...flag);
          assert.equal(result.status, 2);
          assert.match(result.stderr, new RegExp(option + " requires a nonblank value"));
        }
      }
    }
  });
}

test("a second empty file filter cannot turn a targeted fix into a site-wide edit", () => {
  const result = run("validate", "--fix", "--files", "index.mdx", "--files", "");
  assert.equal(result.status, 2);
  assert.match(result.stderr, /--files requires/);
});

test("the sample server uses HTTPS and keeps placeholder requests offline", { skip: !existsSync("api-reference/openapi.json") }, () => {
  const docs = JSON.parse(readFileSync("docs.json"));
  const api = JSON.parse(readFileSync("api-reference/openapi.json"));
  for (const server of api.servers ?? []) {
    const url = new URL(server.url);
    assert.equal(url.protocol, "https:");
    if (url.hostname === "api.example.com") assert.ok(["simple", "none"].includes(docs.api?.playground?.display));
  }
});

test("the example embed fits its column", { skip: !existsSync("essentials/images.mdx") }, () => {
  const page = readFileSync("essentials/images.mdx", "utf8");
  for (const [frame] of page.matchAll(/<iframe\b[^>]*>/g)) {
    assert.match(frame, /width="100%"/);
    assert.doesNotMatch(frame, /(?:width|height)="\d+"/);
  }
});
