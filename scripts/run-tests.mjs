/**
 * Bundle the TypeScript unit tests with esbuild and run them with Node's
 * built-in test runner. No extra test framework is needed.
 */
import { build } from "esbuild";
import { spawnSync } from "node:child_process";
import { mkdir, rm } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const outDir = path.join(root, ".tmp-tests");
const outfile = path.join(outDir, "practice.test.mjs");

await mkdir(outDir, { recursive: true });
await build({
  entryPoints: [path.join(root, "tests", "practice.test.ts")],
  bundle: true,
  format: "esm",
  platform: "node",
  outfile,
  alias: { "@": path.join(root, "src") },
  logLevel: "warning",
});

const result = spawnSync(process.execPath, ["--test", outfile], {
  cwd: root,
  stdio: "inherit",
});
await rm(outDir, { recursive: true, force: true });
process.exit(result.status ?? 1);
