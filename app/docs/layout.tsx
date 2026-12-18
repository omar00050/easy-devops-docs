import DocsShell from "@/components/DocsShell";
import { getLatestDocsVersion } from "@/lib/changelogSource";

export default function DocsLayout({ children }: { children: React.ReactNode }) {
  const latestVersion = getLatestDocsVersion();
  return <DocsShell latestVersion={latestVersion}>{children}</DocsShell>;
}
