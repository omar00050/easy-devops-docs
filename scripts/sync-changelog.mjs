#!/usr/bin/env node
import { createHash } from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const docsRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const sourcePath = path.resolve(docsRoot, "..", "CHANGELOG.md");
const contentDir = path.join(docsRoot, "content");
const destinationPath = path.join(contentDir, "changelog.md");
const metaPath = path.join(contentDir, "changelog.meta.json");

const DESTINATION_LABEL = "content/changelog.md";
const VERSION_HEADING_RE = /^## \[\d+\.\d+\.\d+(?:[-+][0-9A-Za-z.-]+)?\]/m;
const checkMode = process.argv.includes("--check");

function sha256(bytes) {
  return createHash("sha256").update(bytes).digest("hex");
}

function fail(message) {
  throw new Error(message);
}

async function readIfExists(filePath) {
  try {
    return await readFile(filePath);
  } catch (error) {
    if (error && error.code === "ENOENT") return null;
    throw error;
  }
}

async function readMeta() {
  const bytes = await readIfExists(metaPath);
  if (bytes === null) return null;
  try {
    const parsed = JSON.parse(bytes.toString("utf8"));
    return parsed && typeof parsed === "object" ? parsed : null;
  } catch {
    return null;
  }
}

function assertVersionHeadings(bytes, label) {
  if (!VERSION_HEADING_RE.test(bytes.toString("utf8"))) {
    fail(`${label} contains no version headings (expected at least one "## [x.y.z]" release)`);
  }
}

async function verifySyncedCopy() {
  const destination = await readIfExists(destinationPath);
  if (destination === null || destination.length === 0) {
    fail(
      `${DESTINATION_LABEL} is missing or empty and ../CHANGELOG.md is not available — run npm run sync:changelog`,
    );
  }
  assertVersionHeadings(destination, DESTINATION_LABEL);

  const meta = await readMeta();
  if (meta === null || typeof meta.sha256 !== "string") {
    fail(
      `content/changelog.meta.json is missing or invalid and ../CHANGELOG.md is not available — run npm run sync:changelog`,
    );
  }

  const digest = sha256(destination);
  if (meta.sha256 !== digest) {
    fail(
      `${DESTINATION_LABEL} does not match content/changelog.meta.json (meta sha256 ${meta.sha256}, file sha256 ${digest}) — run npm run sync:changelog`,
    );
  }
  return destination;
}

async function main() {
  const source = await readIfExists(sourcePath);

  if (checkMode) {
    if (source !== null) {
      assertVersionHeadings(source, "../CHANGELOG.md");
      const destination = await readIfExists(destinationPath);
      const meta = await readMeta();
      if (
        destination === null ||
        destination.length === 0 ||
        meta === null ||
        typeof meta.sha256 !== "string"
      ) {
        fail(
          "content/changelog.md is out of date with ../CHANGELOG.md — run npm run sync:changelog",
        );
      }
      const sourceDigest = sha256(source);
      const destinationDigest = sha256(destination);
      if (sourceDigest !== destinationDigest || destinationDigest !== meta.sha256) {
        fail(
          "content/changelog.md is out of date with ../CHANGELOG.md — run npm run sync:changelog",
        );
      }
    } else {
      await verifySyncedCopy();
    }
    console.log("[changelog] ok");
    return;
  }

  if (source !== null) {
    assertVersionHeadings(source, "../CHANGELOG.md");
    const digest = sha256(source);
    await mkdir(contentDir, { recursive: true });
    await writeFile(destinationPath, source);
    const meta = {
      generatedBy: "scripts/sync-changelog.mjs",
      source: "../CHANGELOG.md",
      sha256: digest,
      note: "Synced from the workspace root CHANGELOG.md. Do not edit by hand.",
    };
    await writeFile(metaPath, `${JSON.stringify(meta, null, 2)}\n`, "utf8");
    console.log(
      `[changelog] synced content/changelog.md from ../CHANGELOG.md (sha256 ${digest.slice(0, 12)})`,
    );
    return;
  }

  await verifySyncedCopy();
  console.log("[changelog] source not present; using synced content/changelog.md");
}

main().catch((error) => {
  console.error(`[changelog] ${error instanceof Error ? error.message : String(error)}`);
  process.exitCode = 1;
});
