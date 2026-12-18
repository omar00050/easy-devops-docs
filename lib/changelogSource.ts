import { readFileSync } from "node:fs";
import path from "node:path";
import { parseChangelog, latestVersion, type ChangelogRelease } from "./changelog";

export interface ChangelogData {
  releases: ChangelogRelease[];
  latest: string;
}

let cached: ChangelogData | null = null;

export function getChangelog(): { releases: ChangelogRelease[]; latest: string } {
  if (cached) return cached;

  const changelogPath = path.join(process.cwd(), "content", "changelog.md");
  let source: string;
  try {
    source = readFileSync(changelogPath, "utf8");
  } catch (error) {
    const reason = error instanceof Error ? error.message : String(error);
    throw new Error(`Could not read the changelog at ${changelogPath}: ${reason}`);
  }

  const releases = parseChangelog(source);
  if (releases.length === 0) {
    throw new Error(`No released versions were found in ${changelogPath}`);
  }

  cached = { releases, latest: latestVersion(releases) };
  return cached;
}

export function getLatestDocsVersion(): string {
  return getChangelog().latest;
}
