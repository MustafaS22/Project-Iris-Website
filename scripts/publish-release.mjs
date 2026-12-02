#!/usr/bin/env node
// Publish an Iris installer from the terminal: attach it to the GitHub download release
// (MustafaS22/Project-Iris, tag iris-downloads) with gh, then record it in D1 with wrangler.
//
//   node scripts/publish-release.mjs --platform macos --file Iris-2.1.18.dmg --version 2.1.18 \
//     --notes "What changed" [--minimum 15.0] [--updater outputs/Iris-2.1.18/updater.json]
//   node scripts/publish-release.mjs --platform windows --file Iris-Windows-1.1-Setup.exe --version 1.1 \
//     --notes "What changed" [--minimum 11.0]
//
// Options: --build/--signature (instead of --updater), --id, --created (ISO date),
// --name (asset file name), --no-current (keep the current download), --dry-run.
// The web release desk at /admin publishes the same way.
import { spawnSync } from "node:child_process";
import { openSync, readSync, closeSync, statSync, readFileSync, writeFileSync, mkdtempSync, copyFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { randomUUID } from "node:crypto";

const REPO = "MustafaS22/Project-Iris", TAG = "iris-downloads", DATABASE = "iris-releases";
const args = {}, argv = process.argv.slice(2);
for (let i = 0; i < argv.length; i++) {
  const name = argv[i].replace(/^--/, "");
  if (["no-current", "dry-run"].includes(name)) args[name] = true;
  else args[name] = argv[++i];
}
const fail = (message) => { console.error("✘ " + message); process.exit(1); };

const platform = args.platform ?? "macos";
if (!["macos", "windows"].includes(platform)) fail("--platform must be macos or windows.");
const file = args.file ?? fail("--file is required.");
const size = statSync(file).size;
const input = String(args.version ?? "").trim();
if (platform === "windows" ? !/^\d{1,2}\.\d{1,2}(\.\d{1,2})?$/.test(input) : !/^[a-zA-Z0-9][a-zA-Z0-9.\-+]{0,39}$/.test(input)) fail("Enter a valid --version.");
const version = platform === "windows" ? "windows-" + input.replace(/^(\d+\.\d+)\.0$/, "$1") : input;
const minimum = String(args.minimum ?? (platform === "windows" ? "11.0" : "15.0"));
if (!/^\d{1,2}\.\d{1,2}(\.\d{1,2})?$/.test(minimum)) fail("Enter a valid --minimum OS version.");
const notes = String(args.notes ?? "").trim();
if (!notes || notes.length > 5000) fail("--notes must contain 1–5,000 characters.");
if (size < 512 || size > 2 * 1024 ** 3) fail("The installer must be between 512 bytes and 2 GB.");

// Same format checks as the web desk: UDIF footer for DMGs, MZ header for EXEs.
const fd = openSync(file, "r"), bytes = Buffer.alloc(platform === "windows" ? 2 : 512);
readSync(fd, bytes, 0, bytes.length, platform === "windows" ? 0 : size - 512); closeSync(fd);
if (platform === "windows" ? bytes.toString("latin1") !== "MZ" : bytes.subarray(0, 4).toString("latin1") !== "koly") fail("This file is not a valid " + (platform === "windows" ? "Windows EXE." : "macOS UDIF DMG."));

let build = args.build, signature = args.signature;
if (args.updater) ({ build, signature } = JSON.parse(readFileSync(args.updater, "utf8")));
if (platform === "windows") build = signature = undefined;
if (!!build !== !!signature) fail("Give both --build and --signature, or neither.");
if (build && (!/^[1-9]\d{0,8}(?:\.\d{1,6}){0,2}$/.test(build) || !/^[A-Za-z0-9+/]{86}==$/.test(signature))) fail("Invalid build number or Sparkle signature.");

const id = args.id ?? randomUUID();
const created = args.created ?? new Date().toISOString();
const current = !args["no-current"];
const name = args.name ?? (platform === "windows" ? `Iris-Windows-${input}-Setup.exe` : `Iris-${version}.dmg`);
const run = (command, ...rest) => {
  const result = spawnSync(command, rest, { stdio: ["ignore", "pipe", "inherit"], encoding: "utf8" });
  if (result.status !== 0) fail(command + " " + rest.slice(0, 2).join(" ") + " failed.");
  return result.stdout;
};
const taken = JSON.parse(run("gh", "release", "view", TAG, "-R", REPO, "--json", "assets")).assets.map((asset) => asset.name);
if (taken.includes(name)) fail(`${name} is already in the ${TAG} release. Pass --name to choose another file name.`);
const key = `https://github.com/${REPO}/releases/download/${TAG}/${encodeURIComponent(name)}`;
const sql = (v) => v == null ? "NULL" : "'" + String(v).replace(/'/g, "''") + "'";
const scope = platform === "windows" ? "LIKE" : "NOT LIKE";
const statements = [
  current && `UPDATE releases SET active=0 WHERE version ${scope} 'windows-%';`,
  `INSERT INTO releases(id,version,key,size,notes,minimum,created,active,build,signature) VALUES(${[id, version, key].map(sql)},${size},${[notes, minimum, created].map(sql)},${current ? 1 : 0},${sql(build)},${sql(signature)});`,
].filter(Boolean).join("\n");

console.log(`${platform} ${version} · ${(size / 1048576).toFixed(1)} MB · ${build ? "signed update " + build : "website download only"}${current ? " · becomes current" : ""}`);
if (args["dry-run"]) { console.log(statements); process.exit(0); }

// gh uploads under the file's own name, so stage a copy named as the asset.
const staged = join(mkdtempSync(join(tmpdir(), "iris-release-")), name);
copyFileSync(file, staged);
run("gh", "release", "upload", TAG, staged, "-R", REPO);
const sqlFile = join(mkdtempSync(join(tmpdir(), "iris-release-")), "release.sql");
writeFileSync(sqlFile, statements);
run("npx", "wrangler", "d1", "execute", DATABASE, "--remote", "--file", sqlFile);
console.log(`✔ Published. Download: /api/download/${id}`);
